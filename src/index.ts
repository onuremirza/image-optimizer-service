import { config } from "dotenv";
import { createServer } from "./api/server.js";
import { startConsumer } from "./queue/consumer.js";
import { logger } from "./utils/logger.js";

config();

const start = async () => {
  try {
    const port = parseInt(process.env.PORT || "3000", 10);

    const app = await createServer();
    await app.listen({ port, host: "0.0.0.0" });

    logger.info(`✅ HTTP API started on http://localhost:${port}`);
  } catch (error) {
    logger.error(
      "❌ API startup failed: " +
        (error instanceof Error ? error.message : String(error))
    );
    process.exit(1);
  }

  try {
    await startConsumer();
    logger.info("✅ RabbitMQ consumer started");
  } catch (error) {
    logger.warn("⚠️ RabbitMQ not connected. Queue consumer disabled.");
  }
};

start();
