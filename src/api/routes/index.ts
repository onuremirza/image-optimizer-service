import { FastifyInstance } from "fastify";
import healthRoute from "./health.js";
import optimizeRoute from "./optimize.js";
import uploadRoute from "./upload.js";

export const registerRoutes = (app: FastifyInstance) => {
  app.register(healthRoute, { prefix: "/healthz" });
  app.register(optimizeRoute, { prefix: "/optimize" });
  app.register(uploadRoute, { prefix: "/upload" });
};
