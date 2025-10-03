FROM node:20-slim

WORKDIR /app

COPY package*.json ./
COPY package-lock.json ./
COPY nx.json ./
COPY tsconfig*.json ./


COPY apps/backend/user-service/ ./apps/backend/user-service/

RUN npm install

RUN npx nx build user-service

EXPOSE 3000

CMD ["node", "apps/backend/user-service/dist/apps/backend/user-service/src/main.js"]
