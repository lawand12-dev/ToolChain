# ToolChain MCP HTTP server (self-hosted)
FROM node:22-alpine AS build
WORKDIR /app
COPY . .
RUN npm ci --ignore-scripts \
  && npm run build:packages \
  && npm run build:catalog \
  && npm run build --workspace=@toolchain-run/mcp-server

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production \
    CATALOG_API_HOST=0.0.0.0 \
    PORT=8787
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/package.json ./package.json
COPY --from=build /app/apps/mcp-server ./apps/mcp-server
COPY --from=build /app/packages ./packages
COPY --from=build /app/generated ./generated
COPY --from=build /app/apps/catalog-web/public ./apps/catalog-web/public
USER node
EXPOSE 8787
CMD ["node", "apps/mcp-server/dist/serve.js"]
