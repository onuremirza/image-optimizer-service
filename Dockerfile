FROM node:20

WORKDIR /app

# Gerekli dosyaları kopyala
COPY package*.json tsconfig.json ./
RUN npm install

# Kaynak kodları kopyala
COPY src ./src

# Build
RUN npm run build

# Prod environment
ENV NODE_ENV=production

# Start
CMD ["node", "dist/index.js"]
