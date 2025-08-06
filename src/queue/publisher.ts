import amqplib from "amqplib";
import { ENV } from "../config/env.js";

let channel: amqplib.Channel | null = null;

export const publishMessage = async (message: {
  bucket: string;
  originalPath: string;
  formats: string[];
}) => {
  if (!channel) {
    const conn = await amqplib.connect(ENV.RABBITMQ_URL);
    channel = await conn.createChannel();
    await channel.assertQueue(ENV.RABBITMQ_QUEUE, { durable: true });
  }

  channel.sendToQueue(
    ENV.RABBITMQ_QUEUE,
    Buffer.from(JSON.stringify(message)),
    {
      persistent: true,
    }
  );
};
