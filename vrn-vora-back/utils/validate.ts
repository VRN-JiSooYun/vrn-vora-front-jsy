import type { Context } from "hono";
import z from "zod";

export function handleValidateResult<T>(
  parsed: z.ZodSafeParseResult<T>,
  c: Context,
) {
  if (!parsed.success) {
    return c.json(
      { error: "Bad Request", details: JSON.parse(parsed.error.message) },
      400,
    );
  }

  return parsed.data;
}
