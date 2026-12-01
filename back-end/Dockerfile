FROM node:20-bookworm-slim

# Prisma needs OpenSSL at runtime
RUN apt-get update -y \
    && apt-get install -y --no-install-recommends openssl ca-certificates \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Install dependencies first so this layer is cached until package files change
COPY package*.json ./
RUN npm ci

# Copy the rest of the source (see .dockerignore) and generate the Prisma client
COPY . .
RUN npx prisma generate

ENV NODE_ENV=production
ENV APP_PORT=3000
EXPOSE 3000

# On every (re)deploy: apply pending migrations -> seed (idempotent) -> start the API
CMD ["sh", "-c", "npx prisma migrate deploy && npx ts-node util/seed.ts && npx ts-node app.ts"]