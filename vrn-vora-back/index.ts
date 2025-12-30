import { routes } from "./routes";
import { fetch } from "./fetch";
import { websocket } from "./websocket";
import { logger } from "./logger";

logger.info("envvar applied");
logger.info(import.meta.env);

Bun.serve({
  port: 20261,
  routes,
  fetch,
  websocket,
});

logger.info("Server started on port 20261");

process.on("SIGINT", () => {
  logger.info("SIGINT received. Shutting down server...");
  process.exit();
});
