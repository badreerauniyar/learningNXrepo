FROM node:20-slim

WORKDIR /app

COPY package*.json ./
COPY package-lock.json ./
COPY nx.json ./
COPY tsconfig*.json ./


COPY apps/backend/product-service/ ./apps/backend/product-service/

RUN npm install

RUN npx nx build product-service

EXPOSE 3001

CMD ["node", "apps/backend/product-service/dist/apps/backend/product-service/src/main.js"]
