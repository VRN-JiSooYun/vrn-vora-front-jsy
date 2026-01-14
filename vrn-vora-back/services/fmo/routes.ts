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

routes.get("/", async (c) => {
  const jobs = await db.select().from(fmoJobsTable);
  return c.json(jobs);
});

routes.post(
  "/",
  validator("form", (value, c) => {
    const scheme = z.object({
      creator: z.string().min(1),
      request: z
        .string()
        .transform((val) => JSON.parse(val))
        .pipe(
          z.object({
            // TODO
            model: z.string().min(1),
          }),
        ),
    });

    const parsed = scheme.safeParse(value);

    return handleValidateResult(parsed, c);
  }),
  async (c) => {
    const parsed = c.req.valid("form");
    const { creator, request } = parsed;

    const id = randomUUIDv7();

    await db.transaction(async (tx) => {
      await tx.insert(fmoJobsTable).values({
        id,
        creator,
        request,
        status: "pending",
      });

      await pubFMOJobRequestQ({
        id,
        request,
      });
    });

    return c.json({ status: "Job Created", id }, 201);
  },
);

export { routes };
