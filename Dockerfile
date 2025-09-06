# Stage 1: build
FROM node:20-alpine AS builder

# Install dependencies required for building
RUN apk add --no-cache python3 make g++ git

WORKDIR /app

# Copy package manifests first for better caching
COPY package.json pnpm-lock.yaml .

# Install pnpm
RUN npm install -g pnpm

# Install dependencies
RUN pnpm fetch
RUN pnpm install --frozen-lockfile --offline || pnpm install --frozen-lockfile

# Copy source
COPY . .

# Build the Next.js app (produces .next/standalone when output: 'standalone')
RUN pnpm build

# Stage 2: runtime
FROM node:20-alpine AS runner

WORKDIR /app

# Install a minimal set of runtime deps
RUN apk add --no-cache ca-certificates

# Copy standalone output and package.json
COPY --from=builder /app/.next/standalone .
COPY --from=builder /app/.next/static ./.next/static

# Expose port
EXPOSE 3000

# Use non-root user for better security
RUN addgroup -S appgroup && adduser -S appuser -G appgroup
USER appuser

# Start the server
CMD ["node", "server.js"]
