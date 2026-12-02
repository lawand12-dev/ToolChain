# Deploying ToolChain on Vercel

ToolChain deploys to Vercel as a configured monorepo serving the static React catalog (`apps/catalog-web/dist`), CORS-enabled machine exports (`/catalog.json`, `/llms.txt`, `/downloads/latest/catalog.sqlite`, `/indexes/*`, `/schemas/*`, `/server.json`), and the stateless Streamable HTTP MCP endpoint (`/api/mcp`).

## How `vercel.json` is wired

- **Build command**: `npm run build`
  1. Compiles all 5 workspace packages (`scripts/build-packages.mjs`).
  2. Validates and compiles all canonical Markdown records into `generated/catalog.json`, `generated/indexes/*`, `generated/catalog.sqlite`, `CATALOG.md`, and `site-data/*`.
  3. Copies static exports into `apps/catalog-web/public/` (`scripts/build-web-public.mjs`).
  4. Builds the React SPA with Vite (`apps/catalog-web/dist`), plus the stdio MCP and CLI bundles.
- **Output directory**: `apps/catalog-web/dist`
- **Install command**: `npm ci --include=dev` installs the exact workspace lockfile, including the compilers and build tools needed by the root build script.
- **Node.js**: Vercel and CI build on Node.js `26.x`; the repository requires `>=22.12.0` in `package.json` engines so contributors on current LTS releases can build locally.
- **Serverless function bundling**:
  `apps/mcp-server` bundles `apps/mcp-server/src/http.ts` into a self-contained native ESM bundle (`api/_mcp-bundle.mjs`, ~28 KB) re-exported by `api/mcp.mjs`, so Vercel Functions never fail resolving monorepo TypeScript workspace packages. `functions["api/mcp.mjs"].includeFiles` packages `generated/catalog.json`, `generated/indexes/**`, and `knowledge/redirects.json` into the Lambda bundle.
- **Security & caching headers**:
  `vercel.json` sets HSTS, strict Content-Security-Policy (SHA-256 script hash, no `unsafe-inline` scripts), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, and `Permissions-Policy`, plus 1-year immutable caching on `/assets/*` and CDN SWR caching on `/indexes/*`, `/resources-data/*`, and `/brand/*`.
- **SPA & discovery rewrites**:
  - `/api/mcp` routes directly to the `api/mcp.mjs` serverless function (the pre-bundled `api/_mcp-bundle.mjs`).
  - `/.well-known/mcp/server-card.json` is a real generated file in `apps/catalog-web/public/`, so no rewrite is needed.
  - Every other path rewrites to `/index.html` for client-side React Router navigation. Vercel resolves existing files before rewrites, so static exports (`/llms.txt`, `/catalog.json`, `/indexes/*`, `/badges/*`, `/downloads/*`, `/assets/*`) are still served directly.
  - Do **not** reintroduce negative-lookahead rewrites: Vercel's router does not evaluate them reliably, and they previously caused `/compare` and `/choices` to return the platform 404. `npm run check:config` enforces the contract in CI.

## Step-by-step deployment

1. Import `lawand12-dev/ToolChain` into Vercel and select Node.js `26.x` in the project settings.
2. Keep the Root Directory set to `.` (repository root). Vercel picks up `vercel.json` automatically.
3. No environment variables or secrets are required. ToolChain is 100% read-only and static/stateless.
4. Attach your custom domain (`toolchain.run`) in Vercel Project Settings -> Domains.

## Post-deploy verification checklist

Run these smoke checks against your deployed URL (replace `https://toolchain.run` with your Vercel preview URL during staging):

```bash
# 1. Verify Streamable HTTP MCP discovery metadata
curl -sS https://toolchain.run/api/mcp | jq .

# 2. Verify JSON-RPC tools/list over Streamable HTTP MCP
curl -sS -X POST https://toolchain.run/api/mcp \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}' | jq .

# 3. Verify static machine exports and CORS headers
curl -sSI https://toolchain.run/llms.txt
curl -sSI https://toolchain.run/server.json
curl -sSI https://toolchain.run/.well-known/mcp/server-card.json
curl -sSI https://toolchain.run/downloads/latest/catalog.sqlite
```

All endpoints should return HTTP `200` with `Access-Control-Allow-Origin: *`.

### Full route verification

After deploying, check every user-facing route (including `/compare` and `/choices`) and every machine export in one command:

```bash
node scripts/verify-web-routes.mjs --base https://toolchain.run
```

This same check runs against a local build in CI and against production on a daily schedule.
