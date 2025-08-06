import sharp from "sharp";
import { minioService } from "./minioService.js";
import { storageService } from "./storageService.js";

interface ProcessParams {
  bucket: string;
  originalPath: string;
  formats: string[];
}

export const imageProcessor = {
  processAndUpload: async ({
    bucket,
    originalPath,
    formats,
  }: ProcessParams) => {
    const buffer = await minioService.getObject(bucket, originalPath);
    const results: { format: string; path: string }[] = [];

    for (const format of formats) {
      let converted: Buffer;
      const image = sharp(buffer);

      if (format === "webp") {
        converted = await image.webp({ quality: 80 }).toBuffer();
      } else if (format === "avif") {
        converted = await image.avif({ quality: 50 }).toBuffer();
      } else {
        continue;
      }

      const path = await storageService.saveOptimized(
        bucket,
        originalPath,
        format,
        converted
      );
      results.push({ format, path });
    }

    return results;
  },
};
