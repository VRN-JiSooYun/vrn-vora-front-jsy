import z from "zod";

import { AMQPChannelError } from "rabbitmq-client";

import { eq } from "drizzle-orm";

import { rabbitLogger } from "../../logger";
import { rabbit, rabbitPub } from "../../rabbitmq/client";
import { db } from "../../database/postgres";
import { fmoJobsTable } from "../../database/schema";

// #region FMO Job Queues and Publishers/Consumers
const RequestQ = "fmo-job-request";
const ResultQ = "fmo-job-result";
const ResultDLQ = "fmo-job-result-dlq";

await rabbit.queueDeclare({ queue: RequestQ, durable: true });
await rabbit.queueDeclare({
  queue: ResultQ,
  durable: true,
  arguments: {
    "x-dead-letter-exchange": "amq.direct",
    "x-dead-letter-routing-key": ResultDLQ,
  },
});
await rabbit.queueDeclare({ queue: ResultDLQ, durable: true });
// #endregion

// #region Request Queue
const FMOJobRequestQEnvelope = {
  // skip exchange to use default direct exchange (amq.direct)
  routingKey: RequestQ,
  durable: true,
} as const;

// TODO: type the body
async function pubFMOJobRequestQ(body: any) {
  return await rabbitPub.send(FMOJobRequestQEnvelope, body);
}
// #endregion

// #region Request Queue
const FMOJobResultDLQEnvelope = {
  // skip exchange to use default direct exchange (amq.direct)
  routingKey: ResultDLQ,
  durable: true,
} as const;

async function pubFMOJobResultDLQ(body: any) {
  return await rabbitPub.send(FMOJobResultDLQEnvelope, body);
}
// #endregion

// #region Result Consumer
const fmoJobResultQConsumer = rabbit.createConsumer(
  {
    consumerTag: "vora-consumer-fmo-job-result",
    queue: ResultQ,
    queueOptions: {
      durable: true,
      arguments: {
        "x-dead-letter-exchange": "amq.direct",
        "x-dead-letter-routing-key": ResultDLQ,
      },
    },
    concurrency: 1,
    qos: { prefetchCount: 1 },
  },
  async (msg) => {
    // #region Validate Message
    const msgStr = Buffer.isBuffer(msg.body) ? msg.body.toString() : msg.body;
    const scheme = z
      .string()
      .transform((val, ctx) => {
        try {
          return JSON.parse(val);
        } catch (e) {
          ctx.addIssue({
            code: "invalid_type",
            expected: "object",
            message: "Invalid JSON format",
          });
          return z.NEVER;
        }
      })
      .pipe(
        z.union([
          z.object({
            id: z.uuid(),
            status: z.literal("running"),
          }),
          z.object({
            id: z.uuid(),
            status: z.enum(["failed", "completed"]),
            result: z.any(),
          }),
        ]),
      );

    const parsed = z.safeParse(scheme, msgStr);

    if (!parsed.success) {
      rabbitLogger.error(
        "FMOJobResultConsumer: failed to parse message. Data: {*}",
        JSON.parse(parsed.error.message),
      );
      await pubFMOJobResultDLQ(msg.body);
      rabbitLogger.error("FMOJobResultConsumer: message sent to DLQ");
      return;
    }
    //#endregion

    //#region Process Message
    const data = parsed.data;
    switch (data.status) {
      case "running":
        await db
          .update(fmoJobsTable)
          .set({ status: "running" })
          .where(eq(fmoJobsTable.id, data.id));
        break;

      case "failed":
      case "completed":
        await db
          .update(fmoJobsTable)
          .set({ status: data.status, result: data.result })
          .where(eq(fmoJobsTable.id, data.id));

        break;
      default:
        break;
    }
    //#endregion
  },
);

fmoJobResultQConsumer.on("ready", () => {
  rabbitLogger.info("FMOJobResult Consumer is ready");
});

fmoJobResultQConsumer.on("error", (err) => {
  if (err instanceof AMQPChannelError) {
    rabbitLogger.error("FMOJobResult Consumer channel error: {*}", {
      code: err.code,
      name: err.name,
      message: err.message,
    });
  } else {
    rabbitLogger.error("FMOJobResult Consumer error:", err);
  }
});
// #endregion

export { fmoJobResultQConsumer, pubFMOJobRequestQ };
