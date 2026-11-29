FROM dhi.io/node:24-alpine3.24-sfw-dev AS builder

WORKDIR /app/

COPY package.json package-lock.json ./

RUN npm ci

COPY . .

RUN npm run build

FROM dhi.io/node:24-alpine3.24-sfw-dev AS production-dependencies

WORKDIR /app/

COPY package.json package-lock.json ./

RUN npm ci --omit=dev

FROM dhi.io/node:24-alpine3.24

WORKDIR /app/

COPY --from=production-dependencies /app/node_modules/  ./node_modules/

COPY --from=builder /app/dist /app/seed-db.js ./

COPY data/ ./data/

ENV PORT="3000"

EXPOSE $PORT

ENTRYPOINT [ "node" ]

CMD [ "server.js"]