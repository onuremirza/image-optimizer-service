import { FastifyPluginAsync } from "fastify";
import { minioService } from "../../services/minioService.js";
import { imageProcessor } from "../../services/imageProcessor.js";

const optimizeRoute: FastifyPluginAsync = async (app) => {
  app.post("/", async (req, reply) => {
    const { bucket, prefix, formats } = (await req.body) as {
      bucket?: string;
      prefix?: string;
      formats?: string[];
    };

    if (!bucket || !prefix || !formats?.length) {
      return reply.status(400).send({ error: "Missing parameters" });
    }

    try {
      const objects = await minioService.listObjects(bucket, prefix);
      const images = objects.filter((o) => /\.(jpe?g|png)$/i.test(o));

      const results = [];

      for (const imagePath of images) {
        const result = await imageProcessor.processAndUpload({
          bucket,
          originalPath: imagePath,
          formats,
        });
        results.push(result);
      }

      return { optimized: results };
    } catch (error) {
      return reply
        .status(500)
        .send({ error: "Optimization failed", detail: error });
    }
  });
};

export default optimizeRoute;
