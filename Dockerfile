# ─────────────────────────────
# Stage 1  BUILD
# ─────────────────────────────
FROM node:20.19.0-slim AS builder
WORKDIR /app

# 1. root manifests for cache
COPY package.json yarn.lock ./

# 2. workspace manifests
COPY backend/package.json ./backend/
COPY frontend/package.json ./frontend/

# 3. install all deps (dev + prod)
RUN corepack enable \
 && yarn install --frozen-lockfile

# 4. copy the rest
COPY . .

# 5. **build the backend from its own folder**
RUN yarn --cwd backend run build          

# ─────────────────────────────
# Stage 2  RUNTIME
# ─────────────────────────────
FROM node:20.19.0-slim
ENV NODE_ENV=production
WORKDIR /app

# 1. root manifests
COPY package.json yarn.lock ./

# 2. backend manifest
COPY backend/package.json ./backend/

# 3. prod-only install
RUN corepack enable \
 && yarn install --production --frozen-lockfile

# 4. copy compiled backend code
COPY --from=builder /app/backend/dist ./backend/dist

# 5. expose port
EXPOSE 3000

# 6. start backend
CMD ["yarn", "workspace", "notenino-backend", "start"]
