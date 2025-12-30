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
    {
      category: ["logtape", "meta"],
      lowestLevel: "info",
      sinks: [],
    },
    {
      category: ["server"],
      lowestLevel: "debug",
      sinks: ["console"],
    },
  ],
});

export const logger = getLogger(["server"]);
export const apiLogger = getLogger(["server", "api"]);
