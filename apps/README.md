# apps/

Deployable surfaces. Each app owns its own entrypoint and depends on the shared `packages/` libraries.
None of these should be empty scaffolding — add a directory only with its first working slice.

- `catalog-web/` — React browser UI + localhost API / static server.
- `mcp-server/` — MCP lifecycle and tool registration (stdio), read-only.
- `catalog-cli/` — launch browser, update data, validate records, check project decisions.
