# apps/mcp-server

Read-only MCP server over local stdio. Exposes `search_resources`, `get_resource`, and
`compare_resources` so a coding agent can query the same catalog without hosted infrastructure.

MCP lifecycle and tool registration only — no business logic lives here. Search, filtering, and
ranking live in `packages/catalog-core`.

Makes no outbound calls during a user query and never executes cataloged code.
