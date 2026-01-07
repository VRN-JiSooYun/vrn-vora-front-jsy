import { Hono } from "hono";
import { cors } from "hono/cors";

import { honoLogger, logger } from "./logger";

import { convertRoutes } from "./routes/api/convert";

logger.info("envvar applied");
logger.info(import.meta.env);

// https://hono.dev/
const app = new Hono().basePath("/api");
app.use(honoLogger());
app.use(cors());

// https://hono.dev/docs/api/routing#grouping
app.route("/convert", convertRoutes);

app.get("/health", async (c) =>
  c.json({ status: "ok", time: new Date().toISOString() }),
);

// https://hono.dev/docs/getting-started/bun#change-port-number
export default {
  port: 20261,
  fetch: app.fetch,
};

logger.info("Server started on port 20261");

process.on("SIGINT", () => {
  logger.info("SIGINT received. Shutting down server...");
  process.exit();
});
