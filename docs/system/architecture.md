# System Architecture — Index

**Status:** Accepted; see `docs/adr/`. Implemented local-first core; remaining items tracked in `docs/system/operations/validation-and-scope.md`.  
**Research snapshot:** 2026-11-30  
**Research evidence:** [topic-based research index](../research/engineering-intelligence-research.md)

This directory separates the implementation design by system responsibility. The connected coding agent owns task interpretation, repository understanding, reasoning, final decisions, and implementation. This infrastructure owns discovery, evidence, verification, structured retrieval, and freshness.

## System design files

- [Frontend design authority](../../DESIGN.md)
- [Overview and product boundary](overview.md)
- [Technology stack decisions](technology-stack.md)
- [Repository and module structure](repository-structure.md)
- [Knowledge schema and example records](catalog/data-model.md)
- [Markdown record authoring template](catalog/record-authoring.md)
- [Resource kinds and serving flow](catalog/resource-serving.md)
- [Search, compatibility, and ranking](catalog/search-and-compatibility.md)
- [Discovery, ingestion, review, and freshness](ingestion/discovery-and-freshness.md)
- [MCP tool contracts and security controls](interfaces/mcp-interface.md)
- [Agent Skills, clients, CLI, and website](interfaces/agent-integration.md)
- [Trust and governance](operations/trust-and-governance.md)
- [Validation plan, build scope, and open decisions](operations/validation-and-scope.md)

## Product interfaces

The local browser UI, local MCP server, and CLI share a deterministic TypeScript query core and a generated SQLite/FTS5 snapshot. Markdown profiles with validated YAML frontmatter are the editable source; normalized JSON and SQLite downloads, the local UI, and public static pages are generated from them. Local project decisions stay on the user's machine; no hosted service, account, or server database is required.
