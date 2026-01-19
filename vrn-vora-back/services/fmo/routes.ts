import { randomUUIDv7 } from "bun";

import { Hono } from "hono";
import { validator } from "hono/validator";

import z from "zod";

import { eq } from "drizzle-orm";

import { db } from "../../database/postgres";
import { fmoJobsTable } from "../../database/schema";

import { pubFMOJobRequestQ } from "./rabbit";
import { handleValidateResult } from "../../utils/validate";

const routes = new Hono();

routes.get(
  "/:id",
  validator("param", (value, c) => {
    const scheme = z.object({
      id: z.uuid(),
    });

    const parsed = scheme.safeParse(value);

    return handleValidateResult(parsed, c);
  }),
  async (c) => {
    const { id } = c.req.valid("param");

    const jobs = await db
      .select()
      .from(fmoJobsTable)
      .where(eq(fmoJobsTable.id, id));

    if (jobs.length === 1) {
      return c.json(jobs.at(0)!);
    } else {
      return c.json({ error: "FMO Job Not Found" }, 404);
    }
  },
);

// For debugging: get all FMO jobs
// routes.get("/", async (c) => {
//   const jobs = await db.select().from(fmoJobsTable);
//   return c.json(jobs);
// });

routes.post(
  "/",
  validator("form", (value, c) => {
    const scheme = z.union([
      z.object({
        user_id: z.string().min(1),
        name: z.string().min(1),
        tp: z.literal("FMO_PDB"),
        pdb_file: z.file(),
        method: z.enum(["MP2", "DFTB"]),
        truncation: z
          .string()
          .transform((val) => parseFloat(val))
          .pipe(z.number()),
        water: z
          .string()
          .transform((val) => parseFloat(val))
          .pipe(z.number()),
        priority: z.string().min(1), // "USER"
      }),
      z.object({
        user_id: z.string().min(1),
        name: z.string().min(1),
        tp: z.literal("FMO_SDF"),
        pdb_file: z.file(),
        sdf_file: z.file(),
        method: z.enum(["MP2", "DFTB"]),
        truncation: z
          .string()
          .transform((val) => parseFloat(val))
          .pipe(z.number()),
        water: z
          .string()
          .transform((val) => parseFloat(val))
          .pipe(z.number()),
        priority: z.string().min(1), // "USER"
      }),
    ]);

    const parsed = scheme.safeParse(value);

    return handleValidateResult(parsed, c);
  }),
  async (c) => {
    const form = c.req.valid("form");
    // const { creator, request } = parsed;

    const id = randomUUIDv7();

    // TODO bun make folder and save files

    const dir = `/var/lib/vora/fmo/${id}`;
    const pdbPath = `${dir}/input.pdb`;
    const sdfPath = `${dir}/input.sdf`;

    // for debugging
    await Bun.write(dir + `/${form.tp}`, "", { createPath: true });

    await Bun.write(pdbPath, form.pdb_file, {
      createPath: true,
    });

    if (form.tp === "FMO_SDF") {
      await Bun.write(sdfPath, form.sdf_file, {
        createPath: true,
      });
    }

    await db.transaction(async (tx) => {
      await tx.insert(fmoJobsTable).values({
        id,
        title: form.name,
        creator: form.user_id,
        status: "pending",
        request: {
          pdb_file: pdbPath,
          sdf_file: form.tp === "FMO_SDF" ? sdfPath : null,
          tp: form.tp,
          truncation: form.truncation,
          water: form.water,
          priority: form.priority,
        },
      });

      const message = {
        id,
        pdb_str: await form.pdb_file.text(),
        sdf_str: form.tp === "FMO_SDF" ? await form.sdf_file.text() : undefined,
        name: form.name,
        tp: form.tp,
        method: form.method,
        truncation: form.truncation,
        water: form.water,
        priority: form.priority,
        user_id: form.user_id,
      };

      await pubFMOJobRequestQ(message);
    });

    db.select().from(fmoJobsTable).where(eq(fmoJobsTable.id, id));

    return c.json({ status: "Job Created", id }, 201);
  },
);

export { routes };
