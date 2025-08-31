FROM node:20-alpine

WORKDIR /usr/src/app

# Installer pnpm via corepack
RUN apk add --no-cache bash python3 make g++ openssl curl \
  && corepack enable \
  && corepack prepare pnpm@9.12.3 --activate

# Copier seulement manifests
COPY package.json pnpm-lock.yaml* ./

# Installer deps
RUN pnpm install --frozen-lockfile

# Copier le reste du projet (mais pas node_modules → .dockerignore le protège)
COPY . .

EXPOSE 3333