FROM node:24.22.3-alpine AS base

RUN apk add --no-cache bash ca-certificates git openssh-client-default python3 \
  && corepack enable \
  && corepack prepare pnpm@11.28.5 --activate \
  && mkdir -p /var/lib/dsh /workspace \
  && chown -R node:node /var/lib/dsh /workspace

FROM base AS build

RUN apk add --no-cache build-base

WORKDIR /workspace
COPY . .

RUN pnpm install --frozen-lockfile \
  && DSH_GATE_CONCURRENCY=1 pnpm run build:artifacts --profile official --stage-dsh-docs \
  && pnpm exec tsx native/system/scripts/build.ts \
  && pnpm --filter @deepseek-ai/dsh deploy --prod /deploy

FROM base AS runtime

WORKDIR /workspace
ENV HOME=/var/lib/dsh \
    DSH_HOME=/var/lib/dsh \
    NODE_ENV=production

COPY --from=build --chown=node:node /deploy /opt/dsh
COPY --chown=node:node deploy/templates/uouowork-web.patch.yml /opt/dsh/deploy/templates/uouowork-web.patch.yml
COPY --chown=node:node deploy/docker/entrypoint.mjs /opt/dsh/deploy/docker/entrypoint.mjs
RUN ln -s /opt/dsh/lib/bin.js /usr/local/bin/dsh

USER node
EXPOSE 3080
ENTRYPOINT ["node", "/opt/dsh/deploy/docker/entrypoint.mjs"]
