FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev

COPY src ./src

ARG APP_VERSION=dev
ENV APP_VERSION=$APP_VERSION \
    PORT=3000 \
    NODE_ENV=production

EXPOSE 3000
USER node
CMD ["node", "src/server.js"]
