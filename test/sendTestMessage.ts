import { config } from "dotenv";
import amqplib from "amqplib";

config();

const run = async () => {
  const RABBITMQ_URL =
    process.env.RABBITMQ_URL || "amqp://user:pass@localhost:5672";
  const QUEUE_NAME = process.env.RABBITMQ_QUEUE || "image.optimize.queue";

  const connection = await amqplib.connect(RABBITMQ_URL);
  const channel = await connection.createChannel();

  await channel.assertQueue(QUEUE_NAME, { durable: true });

  const message = {
    bucket: process.env.MINIO_DEFAULT_BUCKET || "images",
    originalPath: "/Banner/Acetonitrile.jpg",
    formats: ["webp", "avif"],
  };

  channel.sendToQueue(QUEUE_NAME, Buffer.from(JSON.stringify(message)), {
    persistent: true,
  });

  console.log("✅ Test message sent to queue");

  setTimeout(async () => {
    await channel.close();
    await connection.close();
  }, 500);
};

run().catch((err) => {
  console.error("❌ Failed to send test message:", err);
  process.exit(1);
});
