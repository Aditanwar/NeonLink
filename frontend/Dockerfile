# Stage 1: Build the Next.js app
FROM node:20-alpine AS builder
WORKDIR /app

# Disable telemetry for privacy and speed
ENV NEXT_TELEMETRY_DISABLED 1

# Install dependencies
COPY package*.json ./
RUN npm ci

# Copy codebase and compile Next.js production build
COPY . .
RUN npm run build

# Stage 2: Production runner environment
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

# Copy compiled bundles and dependencies
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/node_modules ./node_modules

EXPOSE 3000

# Start production server
CMD ["npm", "start"]
