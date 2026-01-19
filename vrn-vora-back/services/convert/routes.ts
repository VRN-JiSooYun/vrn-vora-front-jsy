import { Hono } from "hono";
import { validator } from "hono/validator";

import z from "zod";

import { OpenBabel } from "./OpenBabel";
import { Maxit } from "./Maxit";
import { handleValidateResult } from "../../utils/validate";

const routes = new Hono();

routes.post(
  "/",
  validator("form", (value, c) => {
    const scheme = z.object({
      inputType: z.literal(["cif"]),
      inputFile: z.instanceof(File),
      outputType: z.literal(["pdb", "sdf"]),
    });

    const parsed = scheme.safeParse(value);

    return handleValidateResult(parsed, c);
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

export { routes };
