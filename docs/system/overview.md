# Overview

## 1. Product boundary

This is a model-independent knowledge service. The connected coding agent interprets the developer's task, understands the repository, chooses what information to request, reasons over the response, makes the final technology decision, and performs any implementation. This system discovers, verifies, structures, indexes, and serves engineering knowledge. It does not inspect project files, infer the user's intent, select a winning architecture, install or execute third-party tools, or act as a coding agent.

The query may include an agent-authored task phrase and explicit constraints (for example, `language=TypeScript`, `hosting=static`, `license=MIT-compatible`). The service applies deterministic filters and ranking and returns concise evidence, compatibility facts, trade-offs, unknowns, and source links. It must preserve unknowns as unknowns.

## 2. Downloadable product

The first useful version consists of:

1. A reviewed catalog of engineering resources, one Markdown profile per resource, with coverage clearly stated.
2. A JSON Schema contract for YAML frontmatter and CI validation.
3. A build step that parses profiles into normalized JSON and a portable SQLite database with FTS5 and typed relationship tables.
4. A TypeScript query library with deterministic filters/ranking.
5. A local browser UI for searching, browsing, comparing, and inspecting sources.
6. A read-only MCP server over local stdio, so an agent can query the same catalog without hosted infrastructure.
7. A CLI to update the catalog and inspect project decisions stored locally.
8. A public static site and versioned JSON/SQLite downloads generated from the same records.
9. A compact, optional Agent Skill that teaches an agent when to query and how to use evidence; the MCP remains usable without it.
10. A frozen task/query set and human relevance labels to compare agent runs with and without the catalog.

The local UI is served from a small process bound to `127.0.0.1`; it reads the local SQLite snapshot through the shared query core. The public site is a static build of the same React interface and catalog data. Neither path requires accounts or a server database. No hosted API, vector DB, graph DB, repository analyzer, query-time crawler, third-party installer, or LLM is part of the product.

## 3. Architecture

```mermaid
flowchart LR
  subgraph Sources[External source systems]
    Official[Official documentation]
    GitHub[GitHub REST / release metadata]
    Registries[npm / PyPI / OCI / MCP Registry / skill indexes]
    Advisories[OSV / vendor advisories]
    Context[Context.dev research and change discovery]
  end
  Sources --> Adapters[Source adapters and scheduled discovery]
  Adapters --> Staging[Untrusted candidate observations]
  Staging --> Validate[Identity, schema, URL, and evidence checks]
  Validate --> Review[Human review for editorial and compatibility claims]
  Review --> Records[Versioned Markdown profiles with YAML frontmatter in Git]
  Records --> Build[Validate and generate JSON plus SQLite FTS5 index]
  Build --> Release[Versioned JSON and SQLite snapshots]
  Release --> Core[TypeScript search / profile / comparison core]
  Core --> MCP[Read-only MCP stdio adapter]
  Core --> LocalAPI[Local API bound to 127.0.0.1]
  Records --> Static[Static public catalog site]
  LocalAPI --> Browser[Local browser UI]
  Agent[Existing coding agent] <-->|focused task + explicit constraints / compact results| MCP
```

The connected agent is the only component that interprets the user's project request. In particular, do not add a repository scanner as an implicit input path. This choice keeps project data local to the user's agent workflow and maintains the stated division of responsibility.

### Runtime request flow

1. Agent calls `search_resources` with a short query and optional structured filters.
2. MCP validates input and applies hard filters before ranking.
3. Search returns at most five compact summaries by default, each with stable ID, why it matched, fit/constraint signals, evidence IDs, freshness, and official links.
4. Agent may call `get_resource` for one full profile or `compare_resources` for at most five known candidates.
5. The agent decides what to do. Our server makes no outbound calls during this user query and never executes cataloged code.
