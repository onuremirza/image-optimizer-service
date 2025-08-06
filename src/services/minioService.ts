import { Client } from "minio";
import { ENV } from "../config/env.js";
import { Readable } from "stream";

const minioClient = new Client({
  endPoint: ENV.MINIO_ENDPOINT,
  port: ENV.MINIO_PORT,
  useSSL: ENV.MINIO_USE_SSL,
  accessKey: ENV.MINIO_ACCESS_KEY,
  secretKey: ENV.MINIO_SECRET_KEY,
});

const bucketExists = async (bucket: string) => {
  const exists = await minioClient.bucketExists(bucket);
  if (!exists) await minioClient.makeBucket(bucket);
};

export const minioService = {
  uploadObject: async (
    bucket: string,
    objectName: string,
    stream: Readable,
    size?: number,
    contentType?: string
  ) => {
    await bucketExists(bucket);
    await minioClient.putObject(bucket, objectName, stream, size, {
      "Content-Type": contentType || "application/octet-stream",
    });
  },

  uploadObjectStream: async (
    bucket: string,
    objectName: string,
    stream: Readable,
    size?: number,
    contentType?: string
  ) => {
    await bucketExists(bucket);
    await minioClient.putObject(bucket, objectName, stream, size, {
      "Content-Type": contentType || "application/octet-stream",
    });
  },

  getObject: async (bucket: string, objectName: string): Promise<Buffer> => {
    const stream = await minioClient.getObject(bucket, objectName);
    const chunks: Uint8Array[] = [];
    for await (const chunk of stream) chunks.push(chunk);
    return Buffer.concat(chunks);
  },

  getObjectStream: async (
    bucket: string,
    objectName: string
  ): Promise<Readable> => {
    return minioClient.getObject(bucket, objectName);
  },

  listObjects: async (bucket: string, prefix: string): Promise<string[]> => {
    const objects: string[] = [];
    const stream = minioClient.listObjectsV2(bucket, prefix, true);
    for await (const obj of stream) {
      if (obj.name) objects.push(obj.name);
    }
    return objects;
  },
};
