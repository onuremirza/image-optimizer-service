import { config } from "dotenv";

config();

const required = (key: string): string => {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
};

export const ENV = {
  PORT: parseInt(process.env.PORT || "3000", 10),

  RABBITMQ_URL: required("RABBITMQ_URL"),
  RABBITMQ_QUEUE: required("RABBITMQ_QUEUE"),

  MINIO_ENDPOINT: required("MINIO_ENDPOINT"),
  MINIO_PORT: parseInt(required("MINIO_PORT")),
  MINIO_ACCESS_KEY: required("MINIO_ACCESS_KEY"),
  MINIO_SECRET_KEY: required("MINIO_SECRET_KEY"),
  MINIO_USE_SSL: process.env.MINIO_USE_SSL === "true",
  MINIO_DEFAULT_BUCKET: required("MINIO_DEFAULT_BUCKET"),
};
