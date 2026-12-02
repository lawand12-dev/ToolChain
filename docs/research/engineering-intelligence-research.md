# Engineering Knowledge Infrastructure Research

**Research snapshot:** 2026-11-30  
**Research environment:** Context.dev was used for live search, source extraction, and structured research answers; important technical claims were checked against official documentation and repositories.  
**Evidence labels:** Fact means directly supported by a cited source; inference means synthesis; recommendation means a proposed decision; unknown means not established in this research.

## Executive summary

The proposal is a model-independent, source-backed knowledge catalog and retrieval service for existing coding agents. The connected agent owns task interpretation, repository understanding, reasoning, final decisions, and implementation. The service discovers, verifies, structures, maintains, and returns compact evidence about relevant engineering resources. It is not an agent or an installer.

The recommended prototype is a reviewed TypeScript/JavaScript catalog, JSON Schema validation, generated SQLite/FTS5 snapshot, deterministic search, and a read-only local stdio MCP server. It should be evaluated against the same coding agent without the catalog before claiming user benefit. Detailed build decisions are in [the system architecture specification](../system/architecture.md).

## Research by topic

- [Product definition and user validation](product/product-definition-and-validation.md)
- [Ecosystem discovery and competitor analysis](ecosystem/discovery-and-competitors.md)
- [Knowledge taxonomy, schema, and retrieval](knowledge/schema-and-retrieval.md)
- [Freshness, ingestion sources, and Context.dev](operations/freshness-and-contextdev.md)
- [Security, trust, and open-source governance](governance/security-and-open-source.md)
- [Technology stack, MVP, and implementation order](architecture/stack-mvp-and-roadmap.md)
- [Product boundary and complete product shape](architecture/product-shape.md)
- [Updates and coding-agent integration](operations/updates-and-agent-integration.md)
- [Prototype evaluation, risks, and final decisions](evaluation/risks-and-decisions.md)
- [Evidence and source ledger](references/source-ledger.md)

## System design

The research is separated from the implementation specification. The system spec contains the proposed data contract, MCP tool schemas and behavior, system/data-flow diagrams, module boundaries, trust model, and smallest credible prototype: [docs/system/architecture.md](../system/architecture.md).

The earlier product blueprint remains at [docs/plans/archive/pre-coding-product-blueprint.md](../plans/archive/pre-coding-product-blueprint.md).
