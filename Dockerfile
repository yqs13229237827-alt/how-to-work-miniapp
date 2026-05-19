FROM node:20-bookworm-slim

WORKDIR /app

RUN apt-get update \
  && apt-get install -y --no-install-recommends python3 make g++ \
  && rm -rf /var/lib/apt/lists/*

COPY package.json package-lock.json ./

# Keep dev dependencies because the cloud entry uses tsx to run the API server.
RUN npm ci --include=dev

COPY api ./api
COPY shared ./shared

RUN mkdir -p data

ENV NODE_ENV=production
ENV PORT=80

EXPOSE 80

CMD ["npm", "run", "start:cloud"]
