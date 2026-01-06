import { Hono } from "hono";
import { cors } from "hono/cors";

import { honoLogger, logger } from "./logger";

import { apiConvertPost } from "./routes/api/convert";

logger.info("envvar applied");
logger.info(import.meta.env);

const app = new Hono();

app.use(honoLogger());
app.use(cors());

app.get("/api/health", async (c) =>
  c.json({ status: "ok", time: new Date().toISOString() }),
);

app.post("/api/convert", async (c) => {
  return await apiConvertPost(c.req.raw);
});

logger.info("Server started on port 20261");

process.on("SIGINT", () => {
  logger.info("SIGINT received. Shutting down server...");
  process.exit();
});

export default {
  port: 20261,
  fetch: app.fetch,
};
