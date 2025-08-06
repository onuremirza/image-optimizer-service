import Fastify from "fastify";
import multipart from "@fastify/multipart";
import { registerRoutes } from "./routes/index.js";

export const createServer = async () => {
  const app = Fastify({ logger: false });

  await app.register(multipart);
  registerRoutes(app);

  return app;
};
