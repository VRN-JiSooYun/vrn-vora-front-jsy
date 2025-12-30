import { apiConvertPost } from "./api/convert";
import { method } from "./utils";

export const routes = {
  "/api/convert": method({
    POST: apiConvertPost,
  }),
  "/api/health": method({
    GET: (_) => Response.json({ status: "ok", time: new Date().toISOString() }),
  }),
} as const;
