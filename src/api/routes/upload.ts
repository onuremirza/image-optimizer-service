import { FastifyPluginAsync } from "fastify";
import { imageProcessor } from "../../services/imageProcessor.js";
import { minioService } from "../../services/minioService.js";

import { FastifyRequest } from "fastify";
import { MultipartFile } from "@fastify/multipart";

const uploadRoute: FastifyPluginAsync = async (app) => {
  app.post("/", async (req: FastifyRequest, reply) => {
    const file = (await (req as any).file()) as MultipartFile;

    if (!file || !file.filename || !file.file) {
      return reply.status(400).send({ error: "Invalid file" });
    }

    const buffer = await file.toBuffer();
    const bucket = process.env.MINIO_DEFAULT_BUCKET!;
    const originalPath = `uploads/${file.filename}`;

    await minioService.uploadObject(bucket, originalPath, buffer);

    const formats = ["webp", "avif"];
    const results = await imageProcessor.processAndUpload({
      bucket,
      originalPath,
      formats,
    });

    return { status: "ok", optimized: results };
  });
};

export default uploadRoute;
