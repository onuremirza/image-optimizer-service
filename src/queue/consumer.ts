import amqplib from "amqplib";
import { imageProcessor } from "../services/imageProcessor.js";
import { logger } from "../utils/logger.js";
import { ENV } from "../config/env.js";

export const startConsumer = async () => {
  const conn = await amqplib.connect(ENV.RABBITMQ_URL);
  const channel = await conn.createChannel();

  await channel.assertQueue(ENV.RABBITMQ_QUEUE, { durable: true });

  channel.consume(ENV.RABBITMQ_QUEUE, async (msg) => {
    if (!msg) return;

    try {
      const payload = JSON.parse(msg.content.toString()) as {
        bucket: string;
        originalPath: string;
        formats: string[];
      };

      await imageProcessor.processAndUpload(payload);

      channel.ack(msg);
    } catch (error) {
      logger.error("Queue message failed: " + error);
      channel.nack(msg, false, false); // discard message
    }
  });

  logger.info(`🟢 Consuming queue "${ENV.RABBITMQ_QUEUE}"`);
};
