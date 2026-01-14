import { configure, getConsoleSink, getLogger } from "@logtape/logtape";
import { getPrettyFormatter } from "@logtape/pretty";

import { format } from "date-fns/format";

await configure({
  sinks: {
    console: getConsoleSink({
      formatter: getPrettyFormatter({
        timestamp: (ts) => format(ts, "yyyy-MM-dd'T'HH:mm:ss.SSXXX"),
        align: false,
      }),
    }),
  },
  loggers: [
    // Meta logger for Logtape internals
    {
      category: ["logtape", "meta"],
      lowestLevel: "info",
      sinks: [],
    },
    // Hono framework logger
    { category: ["hono"], sinks: ["console"], lowestLevel: "info" },
    // My own application loggers
    {
      category: ["server"],
      sinks: ["console"],
      lowestLevel: "debug",
    },
  ],
});

export { honoLogger } from "@logtape/hono";

export const logger = getLogger(["server"]);
export const apiLogger = getLogger(["server", "api"]);
export const rabbitLogger = getLogger(["server", "rabbitmq"]);
