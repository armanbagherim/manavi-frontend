ARG NODE_VERSION=22

FROM docker.arvancloud.ir/node:${NODE_VERSION}-alpine AS base
WORKDIR /app


FROM base AS deps
COPY package.json package-lock.json ./

RUN set -e \
    && ALPINE_VERSION="$(cut -d. -f1,2 /etc/alpine-release)" \
    && installed=0 \
    && for ALPINE_MIRROR in "https://dl-cdn.alpinelinux.org/alpine" "http://mirror-linux.runflare.com/alpine"; do \
         printf '%s\n' \
           "${ALPINE_MIRROR}/v${ALPINE_VERSION}/main" \
           "${ALPINE_MIRROR}/v${ALPINE_VERSION}/community" \
           > /etc/apk/repositories; \
         for i in 1 2 3 4 5; do \
           echo "apk install attempt $i from ${ALPINE_MIRROR}"; \
           apk update && apk add --no-cache libc6-compat python3 make g++ && installed=1 && break; \
           echo "apk install failed, retrying in $((i * 5))s..."; \
           sleep $((i * 5)); \
         done; \
         [ "$installed" -eq 1 ] && break; \
       done \
    && [ "$installed" -eq 1 ]

RUN npm config set fetch-retries 5 \
 && npm config set registry https://mirror-npm.runflare.com \
 && npm config set replace-registry-host always \
 && npm config set fetch-retry-factor 2 \
 && npm config set fetch-retry-mintimeout 10000 \
 && npm config set fetch-retry-maxtimeout 60000

ENV PYTHON=/usr/bin/python3

RUN set -e \
    && unset NPM_CONFIG_OMIT npm_config_omit HTTP_PROXY HTTPS_PROXY ALL_PROXY http_proxy https_proxy all_proxy \
    && installed=0 \
    && for REGISTRY in "https://mirror-npm.runflare.com" "https://registry.npmjs.org"; do \
         for i in 1 2 3; do \
           echo "npm ci attempt $i from ${REGISTRY}"; \
           npm ci --legacy-peer-deps --registry="${REGISTRY}" && installed=1 && break; \
           echo "npm ci failed, retrying in $((i * 5))s..."; \
           sleep $((i * 5)); \
         done; \
         [ "$installed" -eq 1 ] && break; \
       done \
    && [ "$installed" -eq 1 ]

FROM deps AS builder
WORKDIR /app
ARG NEXT_PUBLIC_API_V1
ENV NEXT_PUBLIC_API_V1=${NEXT_PUBLIC_API_V1}
COPY . .
RUN set -e \
    && built=0 \
    && for i in 1 2 3 4 5; do \
         echo "npm run build attempt $i"; \
         npm run build && built=1 && break; \
         echo "npm run build failed, retrying in $((i * 5))s..."; \
         sleep $((i * 5)); \
       done \
    && [ "$built" -eq 1 ] \
    && npm prune --omit=dev --legacy-peer-deps

FROM docker.arvancloud.ir/node:${NODE_VERSION}-alpine AS runner
WORKDIR /app

RUN addgroup -g 1001 -S nodejs
RUN adduser -S nextjs -u 1001

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/next.config.mjs ./

USER nextjs

EXPOSE 3000

CMD ["npm", "run", "start"]
