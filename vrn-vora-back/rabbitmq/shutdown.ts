import { rabbit, rabbitPub } from "./client";
import { fmoJobResultQConsumer } from "../services/fmo/rabbit";

export async function shutdownRabbit() {
  // close consumers
  await fmoJobResultQConsumer.close();

  // close publisher
  await rabbitPub.close();

  // close connection
  await rabbit.close();
}
