import { Connection } from "rabbitmq-client";
import { rabbitLogger } from "../logger";

// https://cody-greene.github.io/node-rabbitmq-client/latest/index.html

const url = process.env.RABBITMQ_URL!;

// Connection
const rabbit = new Connection({
  url,
  connectionName: "vrn-vora-back",
  retryHigh: 3_000,
});

rabbit.on("error", (err) => {
  rabbitLogger.error("RabbitMQ connection error", err);
});
rabbit.on("connection", () => {
  rabbitLogger.info("RabbitMQ connection established");
});

// Publisher
const rabbitPub = rabbit.createPublisher({
  // https://www.rabbitmq.com/docs/confirms#publisher-confirms
  confirm: true,
  maxAttempts: 3,
});

export { rabbit, rabbitPub };
