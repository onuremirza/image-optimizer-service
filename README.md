# 🖼️ Image Optimizer Service

A production-ready image optimization microservice using Fastify, MinIO, RabbitMQ, and Sharp.

## ✅ Features

- Optimize images to `.webp` and `.avif`
- Queue-based processing (RabbitMQ)
- MinIO for storage
- REST API for triggering optimizations
- Dockerized & scalable

---

## 📂 Directory Structure

```
.
├── src/
│   ├── api/
│   │   ├── routes/
│   │   └── server.ts
│   ├── queue/
│   │   └── consumer.ts
│   ├── services/
│   │   ├── minioService.ts
│   │   └── imageProcessor.ts
│   ├── utils/
│   │   ├── logger.ts
│   │   └── env.ts
│   └── index.ts
├── test/
│   └── sendTestMessage.ts
├── .env
├── .gitignore
├── Dockerfile
├── docker-compose.yml
├── tsconfig.json
└── README.md
```

---

## 🚀 Getting Started

### 🐳 Docker

```bash
docker-compose up --build
```

- API: http://localhost:3000/healthz
- MinIO: http://localhost:9001 (admin/password)
- RabbitMQ: http://localhost:15672 (user/pass)

---

## 🔌 REST API

### `POST /optimize`

Optimize all images under a given prefix:

```json
{
  "bucket": "uploads",
  "prefix": "uploads/",
  "formats": ["webp", "avif"]
}
```

---

## 📥 Queue Message Format

Queue: `image.optimize.queue`

```json
{
  "bucket": "uploads",
  "originalPath": "uploads/sample.jpg",
  "formats": ["webp", "avif"]
}
```

Send test message:

```bash
npx tsx test/sendTestMessage.ts
```

---

## ⚙️ Environment Variables

```env
PORT=3000

RABBITMQ_URL=amqp://user:pass@rabbitmq:5672
RABBITMQ_QUEUE=image.optimize.queue

MINIO_ENDPOINT=minio
MINIO_PORT=9000
MINIO_ACCESS_KEY=admin
MINIO_SECRET_KEY=password
MINIO_USE_SSL=false
MINIO_DEFAULT_BUCKET=uploads
```

---

## ❤️ Health Check

```
GET /healthz → { "status": "ok", "uptime": ... }
```

---

## 📄 License

MIT
