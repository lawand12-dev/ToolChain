# Self-hosting ToolChain

ToolChain is a read-only MCP server. Self-hosting needs no database service, no accounts, and no API keys.

## Docker (HTTP MCP)

```bash
docker compose up --build
```

The endpoint listens on `http://127.0.0.1:8787`:

- `POST /` handles JSON-RPC (`initialize`, `tools/list`, `tools/call`).
- `GET /` returns `405`; this stateless server does not open an SSE stream.
- `OPTIONS /` returns `204`.

Point a client at it:

```json
{
  "mcpServers": {
    "toolchain": { "url": "http://127.0.0.1:8787" }
  }
}
```

OpenCode clients use `mcp.servers.toolchain` with `type: "remote"`.

## Plain Node

```bash
npm ci
npm run build:packages
npm run build:catalog
npm run build --workspace=@toolchain-run/mcp-server
CATALOG_API_HOST=0.0.0.0 PORT=8787 node apps/mcp-server/dist/serve.js
```

Requires Node.js 22.13+.

## stdio instead

Offline clients can run the stdio server directly over the bundled SQLite snapshot:

```bash
node apps/mcp-server/dist/index.js
```

The CLI reads the same snapshot: `catalog search postgres`.

## Updating the snapshot

```bash
catalog update
```

Downloads the latest SQLite snapshot into the XDG cache (or `CATALOG_DB`) and verifies its SHA-256 before replacing the file.

## Notes

- The server never executes cataloged code, never writes to the catalog, and needs no secrets.
- The generated SQLite snapshot contains the whole catalog; mounting a newer one and restarting is enough to update.
- The static web UI is a separate deployment and is not required for MCP use.
