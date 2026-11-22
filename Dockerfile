# oven/bun:1.4.4-slim
FROM oven/bun@sha256:1846adf22496bd711036aae8be147e57bdebbaea2e5264e3e0b5af1db187d9a4 AS builder

WORKDIR /app

# install app dependencies
COPY package.json .
COPY bun.lock .

RUN bun install --frozen-lockfile

# copy source code
COPY . .

RUN bun check && bun astro telemetry disable && bun run build

# caddy:2.10.0-alpine
FROM caddy@sha256:ae4458638da8e1a91aafffb231c5f8778e964bca650c8a8cb23a7e8ac557aa3c

COPY Caddyfile /etc/caddy/Caddyfile

COPY --from=builder /app/dist /usr/share/caddy

EXPOSE 80