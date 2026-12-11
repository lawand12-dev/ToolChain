---
schema_version: "2.0.0"
id: "resource:mcp-specification"
record_revision: 1
kind: "engineering_resource"
name: "Model Context Protocol (MCP) Specification"
aliases: ["mcp-spec", "modelcontextprotocol"]
summary: "Open JSON-RPC protocol specification defining how AI host applications connect to external tools, resources, resource templates, and prompts."
primary_category: "engineering-resources"
subcategory: "open-standards-specs"
tags: ["open-source", "open-standard", "mcp", "documentation"]
maintainer:
  name: "Model Context Protocol Maintainers"
  type: "community"
  url: "https://modelcontextprotocol.io"
external_ids:
  context7_id: "/modelcontextprotocol/modelcontextprotocol"
  github_repo: "modelcontextprotocol/modelcontextprotocol"
links:
  official_site: "https://modelcontextprotocol.io"
  documentation: "https://modelcontextprotocol.io/specification/2026-07-28"
  repository: "https://github.com/modelcontextprotocol/modelcontextprotocol"
  changelog: "https://modelcontextprotocol.io/specification/2026-07-28/changelog"
  security_advisories: "https://github.com/modelcontextprotocol/modelcontextprotocol/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Open specification and MIT-licensed schema/docs."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["cross-platform"]
languages: ["JSON", "TypeScript", "Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Date-versioned protocol revisions (2025-11-25, 2026-07-28)."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "date_based"
  latest_stable: "2026-07-28"
  lts: null
  tracked_majors:
    - major: "2026-07-28"
      status: "current"
      released_at: "2026-07-28"
      eol_at: null
      snapshot_path: null
      migration_url: "https://modelcontextprotocol.io/specification/2026-07-28/changelog"
    - major: "2025-11-25"
      status: "supported"
      released_at: "2025-11-25"
      eol_at: null
      snapshot_path: null
      migration_url: "https://modelcontextprotocol.io/specification/2026-07-28/changelog"
fit:
  use_when:
    - statement: "You are building a model-independent tool or knowledge server that must work across Claude Code, Codex, Cursor, OpenCode, and VS Code."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You only need a simple private REST endpoint consumed by deterministic application code rather than AI host clients."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Standardizes client-server integration across coding agents while requiring disciplined tool-count limits to prevent prompt bloat."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "mcp:upstash-context7"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Reference production MCP server supporting stdio and streamable-http."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "mcp:github-mcp-server"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "The GitHub MCP Server implements the Model Context Protocol specification for its tools."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "mcp:microsoft-playwright"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "Playwright MCP implements the Model Context Protocol specification over stdio transport."
    status: "verified"
    evidence_ids:
      - "ev-002"
security:
  execution_model: "static_reference"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Servers must enforce explicit readOnlyHint annotations, authorization checks, and untrusted-content isolation."
evidence:
  - id: "ev-001"
    claim: "GitHub release 2026-07-28 marks the stable 2026-07-28 revision of the Model Context Protocol."
    source_url: "https://github.com/modelcontextprotocol/modelcontextprotocol/releases/tag/2026-07-28"
    source_tier: "tier1_official_primary"
    version_scope: "2026-07-28"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "MCP specification defines JSON-RPC tools, outputSchema/structuredContent, resources, URI templates, and readOnlyHint annotations."
    source_url: "https://modelcontextprotocol.io/specification/2026-07-28"
    source_tier: "tier1_official_primary"
    version_scope: "2026-07-28"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official changelog or releases page for Model Context Protocol (MCP) Specification lists versioned releases and changes."
    source_url: "https://modelcontextprotocol.io/specification/2026-07-28/changelog"
    source_tier: "tier1_official_primary"
    version_scope: "2026-07-28"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official site for Model Context Protocol (MCP) Specification describes the product, its features, and intended use."
    source_url: "https://modelcontextprotocol.io"
    source_tier: "tier1_official_primary"
    version_scope: "2026-07-28"
    observed_at: "2026-12-11"
unknowns:
  - "Client adoption lag for newest 2026-07-28 features varies across IDE hosts."
spec:
  resource_subtype: "open_standard"
  format: "JSON-RPC 2.0 / JSON Schema 2020-12"
  intended_audience: "AI tool authors, coding agent host maintainers, platform engineers"
  included_stack_ids: ["mcp:upstash-context7", "mcp:microsoft-playwright"]
  spec_version: "2026-07-28"
  standard_body: "Model Context Protocol Open Governance"
  last_major_update: "2026-07-28"
---

# Model Context Protocol (MCP) Specification

## Overview
The Model Context Protocol (MCP) is an open JSON-RPC 2.0 protocol specification defining a standard boundary between AI host applications and external servers exposing typed tools, URI-addressable resources, and reusable prompts.

## When to use
- Exposing structured engineering knowledge, database queries, or developer tools once so any compatible coding agent can consume them.

## When to avoid
- Internal microservice-to-microservice calls with no LLM/agent consumer.

## Installation and setup
```bash
npm install @modelcontextprotocol/sdk zod
```

## Configuration and usage
Declare `readOnlyHint: true` on read-only tools, emit typed `structuredContent` alongside a JSON text block, and use `ResourceTemplate` for dynamic URI lookups.

## Limitations and trade-offs
- Exposing dozens of verbose tool schemas inflates every agent turn's system prompt; keep servers focused on 3-8 compact tools.

## Security and trust
- Treat tool outputs containing external web or repository text as untrusted data; validate OAuth/bearer tokens on remote `streamable-http` endpoints.

## Version notes
- `2026-07-28` is the current stable protocol revision (building on `2025-11-25`).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Stable `2026-07-28` release | GitHub release | 2026-12-01 |
| `ev-002` | Tools, resources, annotations spec | modelcontextprotocol.io | 2026-12-01 |
| `ev-003` | Releases and changelog | Official changelog | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Exact host client feature-flag rollout schedules across third-party IDEs.
