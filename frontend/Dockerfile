# frontend/Dockerfile
FROM node:20 AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
COPY .env.sample .env.local
RUN npm run build

