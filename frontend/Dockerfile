FROM node:22-alpine AS builder

ARG VITE_API_PATH=""

ENV VITE_API_PATH=$VITE_API_PATH

WORKDIR /app/

COPY package.json package-lock.json ./

# The --ignore-scripts flag skips the "prepare" script block
RUN npm ci --legacy-peer-deps --ignore-scripts

COPY . .

RUN npm run build

# Stage 2
# This nginx image which is a docker hardened image, uses port 8080 as default and the process runs as non-root user

FROM dhi.io/nginx:1.30-alpine3.24

COPY --from=builder /app/dist /usr/share/nginx/html/

COPY nginx/default.conf /etc/nginx/conf.d/

EXPOSE 8080
