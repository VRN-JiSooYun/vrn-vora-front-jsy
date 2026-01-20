import { Hono } from "hono";
import { cors } from "hono/cors";
import { trimTrailingSlash } from "hono/trailing-slash";

import { honoLogger, logger } from "./logger";

import { routes as convertRoutes } from "./services/convert/routes";
import { routes as fmoRoutes } from "./services/fmo/routes";
import { shutdownRabbit } from "./rabbitmq/shutdown";

logger.info("envvar applied");
logger.info(import.meta.env);

// https://hono.dev/
const app = new Hono().basePath("/api");
app.use(honoLogger());
app.use(cors());
app.use(trimTrailingSlash());

// https://hono.dev/docs/api/routing#grouping
app.route("/convert", convertRoutes);
app.route("/fmo", fmoRoutes);

app.get("/health", async (c) =>
  c.json({ status: "ok", time: new Date().toISOString() }),
);

// https://hono.dev/docs/getting-started/bun#change-port-number
export default {
  port: 20261,
  fetch: app.fetch,
};

logger.info("Server started on port 20261");

async function shutdown(signal: string) {
  logger.info(`${signal} received. Shutting down server...`);

  try {
    // add other shutdown tasks here
    await shutdownRabbit();
  } finally {
    process.exit();
  }
}
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
