FROM node:20-bookworm-slim

WORKDIR /app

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
