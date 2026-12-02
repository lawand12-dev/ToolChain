# Runbook: Deploy Vercel

## Purpose

Deploy and verify the ToolChain web UI and static/MCP exports on Vercel (`toolchain.run`).

## Preconditions

- `main` is green in CI.
- Local build passes.
- Read [`../guides/vercel-deployment.md`](../guides/vercel-deployment.md) for environment/project details.

## Checklist

1. **Pre-deploy verification**

   ```bash
   npm run check:config
   npm run build
   npm run verify:routes -- --base http://127.0.0.1:4173 --skip-api
   ```

2. **Deploy**
   - Deploy from `main` via the normal Vercel project flow.
   - Confirm build command/output match `vercel.json` expectations.

3. **Post-deploy smoke checks**
   - `https://toolchain.run/`
   - `https://toolchain.run/browse`
   - `https://toolchain.run/compare`
   - `https://toolchain.run/prepare`
   - `https://toolchain.run/api/mcp`
   - `https://toolchain.run/server.json`
   - `https://toolchain.run/.well-known/mcp/server-card.json`
   - `https://toolchain.run/llms.txt`
   - `https://toolchain.run/downloads/latest/catalog.sqlite`

4. **Rollback trigger**
   - If critical routes fail, MCP handshake fails, or catalog exports are stale/broken, follow [`rollback.md`](rollback.md).
