import { minioService } from "./minioService.js";

export const storageService = {
  saveOptimized: async (
    bucket: string,
    originalPath: string,
    format: string,
    buffer: Buffer
  ) => {
    const pathParts = originalPath.split("/");
    const filename = pathParts.pop()!;
    const targetPath = `optimized/${pathParts.join("/")}/${filename}.${format}`;
    await minioService.uploadObject(bucket, targetPath, buffer);
    return targetPath;
  },
};
