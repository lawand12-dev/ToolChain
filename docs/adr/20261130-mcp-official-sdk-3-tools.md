# ADR 20261130: official MCP SDK + 3 read-only tools + structured output

## Status

Accepted. Implemented.

## Context

Hand-rolled NDJSON JSON-RPC; `@modelcontextprotocol/sdk ^1.0.0` declared unused; docs said **SDK v2**; protocol `2024-11-05` vs research `2026-07-28`; docs said **4 read-only tools**; no `structuredContent`/`outputSchema`/`isError`; tool logic in `handler`; read `catalog.json`; not `npx`. **Reality: `@modelcontextprotocol/sdk` latest = 1.32.2; no v2.**

## Decision

Official **`@modelcontextprotocol/sdk` v1.32.2**, `McpServer`, `StdioServerTransport`; stdout=MCP, stderr=diagnostics. **3 read-only tools** `search_resources`, `get_resource`, `compare_resources`; `inputSchema`(Zod); `structuredContent` + `outputSchema`-style; `isError`; `readOnlyHint`; `limit<=20`; `compare 2-5`; `match_reasons`. **Read generated `catalog.sqlite`.** Bundled `npx`-ready. Real stdio smoke test. (Official SDK v2 not adopted—none published.)

## Consequences

No hand-rolled JSON-RPC; docs corrected; stdio smoke verified.
