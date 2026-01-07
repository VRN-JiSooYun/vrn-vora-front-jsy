import { $ } from "bun";

import { Hono } from "hono";
import { validator } from "hono/validator";

import z from "zod";

const convert = new Hono();

convert.post(
  "/",
  validator("form", (value, c) => {
    const scheme = z.object({
      inputType: z.literal(["cif"]),
      inputFile: z.instanceof(File),
      outputType: z.literal(["pdb", "sdf"]),
    });

    const parsed = scheme.safeParse(value);

    if (!parsed.success) {
      return c.json(
        { error: "Bad Request", details: JSON.parse(parsed.error.message) },
        400,
      );
    }

    return parsed.data;
  }),
  async (c) => {
    const parsed = c.req.valid("form");
    const { inputType, inputFile, outputType } = parsed;

    switch (`${inputType}2${outputType}`) {
      case "cif2pdb":
        return Maxit.cif2pdb(inputFile).then((result) => new Response(result));
      case "cif2sdf":
        return OpenBabel.cif2sdf(inputFile).then(
          (result) => new Response(result),
        );

      default:
        return new Response("Not Implemented Conversion", { status: 501 });
    }
  },
);

const OpenBabel = {
  cif2pdb: async (cif: File): Promise<File> => {
    const input = await cif.text();
    const result = await $`echo ${input} | obabel -icif -opdb`.text();
    const file = new File([result], "output.cif", { type: "chemical/x-pdb" });

    return file;
  },
  cif2sdf: async (cif: File): Promise<File> => {
    const input = await cif.text();
    const result = await $`echo ${input} | obabel -icif -osdf -x3`.text();
    const file = new File([result], "output.sdf", {
      type: "chemical/x-mdl-sdfile",
    });

    return file;
  },
} as const;

/**
 * Usage: maxit -input inputfile -output outputfile -o num [ -log logfile ]
 *   [-o  1: Translate PDB format file to CIF format file]
 *   [-o  2: Translate CIF format file to PDB format file]
 *   [-o  8: Translate CIF format file to mmCIF format file]
 */
const Maxit = {
  cif2pdb: async (cif: File): Promise<File> => {
    const uuid = crypto.randomUUID();

    const tmpInputFileName = "maxit_input_" + uuid + ".cif";
    const tmpInputFileRoute = "/tmp/" + tmpInputFileName;

    const tmpOutputFileName = "maxit_output_" + uuid + ".pdb";
    const tmpOutputFileRoute = "/tmp/" + tmpOutputFileName;

    const tmpLogFileName = "maxit_log_" + uuid + ".log";
    const tmpLogFileRoute = "/tmp/" + tmpLogFileName;

    try {
      await Bun.write(tmpInputFileRoute, cif);
      await $`maxit -input ${tmpInputFileRoute} -output ${tmpOutputFileRoute} -o 2 -log ${tmpLogFileRoute}`;

      const output = await Bun.file(tmpOutputFileRoute).arrayBuffer();

      return new File([output], "output.pdb", {
        type: "chemical/x-pdb",
      });
    } finally {
      await Promise.all(
        [tmpInputFileRoute, tmpOutputFileRoute, tmpLogFileRoute].map(
          (path: string) =>
            Bun.file(path)
              .delete()
              .catch((e) => {
                console.error(`Failed to delete tmp file (${path}):`, e);
              }),
        ),
      );
    }
  },
} as const;

export { convert as convertRoutes };
