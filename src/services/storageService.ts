import { Readable } from "stream";
import { minioService } from "./minioService.js";

export const storageService = {
  saveOptimized: async (
    bucket: string,
    originalPath: string,
    format: string,
    stream: Readable,
    size?: number,
    contentType?: string
  ) => {
    const pathParts = originalPath.split("/");
    const filename = pathParts.pop()!;
    const targetPath = `optimized/${pathParts.join("/")}/${filename}.${format}`;

    await minioService.uploadObject(
      bucket,
      targetPath,
      stream,
      size,
      contentType
    );

    return targetPath;
  },
};
