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
    const results: { format: string; path: string }[] = [];

    for (const format of formats) {
      const sourceStream = await minioService.getObjectStream(
        bucket,
        originalPath
      );

      let transformer: sharp.Sharp;
      if (format === "webp") {
        transformer = sharp().webp({ quality: 80 });
      } else if (format === "avif") {
        transformer = sharp().avif({ quality: 50 });
      } else {
        continue;
      }

      const outputStream = sourceStream.pipe(transformer);
      const path = await storageService.saveOptimized(
        bucket,
        originalPath,
        format,
        outputStream
      );
      results.push({ format, path });
    }

    return results;
  },
};
