---
schema_version: "2.0.0"
id: "tech:gitnexus"
record_revision: 2
kind: "developer_tool"
name: "GitNexus"
aliases: ["Akon Labs GitNexus"]
summary: "Local CLI/MCP knowledge-graph engine that indexes a codebase with Tree-sitter, resolves imports and call chains, and answers impact, context, and blast-radius queries for agents."
primary_category: "developer-tools"
subcategory: "ides-editors"
tags: ["cli-first", "local-first", "coding-agent", "mcp", "git", "y-combinator"]
maintainer:
  name: "Akon Labs"
  type: "company"
  url: "https://www.akonlabs.com"
links:
  official_site: "https://www.akonlabs.com"
  documentation: https://gitnexus.vercel.app
  repository: "https://github.com/abhigyanpatwari/GitNexus"
  changelog: null
  pricing: "https://www.akonlabs.com/pricing"
  security_advisories: null
license:
  spdx: "LicenseRef-PolyForm-Noncommercial-1.0.0"
  status: "verified"
  evidence_ids: ["ev-002"]
pricing:
  model: "freemium"
  summary: "OSS engine free for individual developers; Enterprise managed SaaS is $29/seat and self-hosted Enterprise is custom, per official pricing."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "GitNexus OSS"
      price_usd_month: 0
      summary: "$0 forever for individual developers; local indexing, 7 MCP tools, hybrid search, 100% local."
    - name: "Enterprise"
      price_usd_month: 29
      summary: "$29/seat for managed SaaS with PR review blast radius, multi-repo graph, and auto-reindexing on every commit."
    - name: "Self-Hosted Enterprise"
      price_usd_month: null
      summary: "Custom pricing for air-gapped deployment inside your network with SSO and priority support."
platforms: ["linux", "macos", "windows", "browser", "cloud"]
languages: ["TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Open-source engine runs locally via npx; Akon Labs also sells managed/self-hosted Enterprise and a private-beta Nexus Agent."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: 1.6.12
  lts: null
  tracked_majors:
  - major: "1"
    status: "current"
    released_at: null
fit:
  use_when:
    - statement: "Your coding agent greps file-by-file through a large repo and misses callers, callees, and cross-repo impact."
      evidence_ids: ["ev-001"]
    - statement: "You need deterministic blast-radius analysis of a diff or symbol before editing, with code staying on your machine."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You need commercial use of the OSS engine beyond PolyForm Noncommercial terms; buy Enterprise instead."
      evidence_ids: ["ev-002"]
    - statement: "Your repo is tiny or prose-only, where grep/embedding search over files is enough."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "Precomputed resolved graph answers in few tokens, traded against indexing time/storage and a noncommercial OSS licence."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:graphify"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both build a code knowledge graph for agents over MCP; GitNexus resolves compiler-grade call chains and blast radius locally, Graphify adds shared memory/wiki/PR review."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:claude-code"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "GitNexus setup detects Claude Code and registers its MCP tools and hooks for coding-agent workflows."
    status: "conditional"
    evidence_ids: ["ev-004"]
  - target_id: "tech:cursor"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "GitNexus setup detects Cursor and configures MCP integration so coding agents can query its code graph."
    status: "conditional"
    evidence_ids: ["ev-004"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["workspace_filesystem", "local_index_store"]
  trust_notes: "OSS indexing is 100% local with no code leaving the machine; Enterprise self-hosted is air-gapped. Review MCP tool exposure before wiring repo graphs into agents."
evidence:
  - id: "ev-001"
    claim: "Official Akon Labs site describes GitNexus building a resolved knowledge graph (imports, call chains, Leiden clusters, blast radius) from a repo with npx gitnexus analyze and 7 MCP tools."
    source_url: "https://www.akonlabs.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing lists GitNexus OSS at $0 forever for individuals, Enterprise managed SaaS at $29/seat, Self-Hosted custom, and states GitNexus OSS is PolyForm Noncommercial 1.0.0."
    source_url: "https://www.akonlabs.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "YC directory lists Akon Labs (akonlabs.com, GitNexus) as a Summer 2026 company."
    source_url: "https://www.ycombinator.com/companies/akon-labs"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Official abhigyanpatwari/GitNexus repository documents GitNexus code-graph indexing and MCP integration for coding agents."
    source_url: "https://github.com/abhigyanpatwari/GitNexus"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official abhigyanpatwari/GitNexus release v1.6.12 confirms GitNexus version 1.6.12."
    source_url: "https://github.com/abhigyanpatwari/GitNexus/releases/tag/v1.6.12"
    source_tier: "tier1_official_primary"
    version_scope: "1.6.12"
    observed_at: "2026-12-15"
unknowns:
  - "Exact language coverage moved between pages (13 vs 18+); check the GitHub README for the current list before relying on a specific language."
spec:
  interface: "cli"
  install_methods: ["npx", "npm"]
  primary_workflows: ["index repo graph", "query/context/impact via MCP", "detect_changes blast radius", "multi-repo graph queries"]
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# GitNexus

## Overview
GitNexus turns a codebase into a resolved knowledge graph agents can query instead of grepping file after file. It parses with Tree-sitter, resolves imports, call chains, field and return types, clusters symbols (Leiden) into modules/flows, and precomputes the graph once for reuse. Agents reach it over MCP (query, context, impact, detect_changes, rename, cypher, and more) from Claude Code, Cursor, Codex, Windsurf, OpenCode, and other MCP clients.

## When to use
- Agents miss dependencies or break call chains because they only see files, not the system.
- You want blast-radius-by-depth analysis of a change or git diff before committing, locally and deterministically.

## When to avoid
- Commercial/production use of the OSS build under PolyForm Noncommercial terms — take Enterprise or self-hosted Enterprise.
- Small repos where grep is already exact and fast.

## Installation and setup
Index a repo locally with one command, then wire agents over MCP with `npx gitnexus setup`:

```bash
npx gitnexus analyze
npx gitnexus setup
```

## Configuration and usage
Ask the graph what a change touches; `detect_changes` maps a git diff to affected execution flows before you commit:

```bash
# Via MCP tools in your coding agent: query / context / impact / detect_changes
# Multi-repo: group repos into one unified graph for cross-repo impact.
```

## Limitations and trade-offs
- Resolution quality tracks parser support per language; exotic/dynamic code may resolve incompletely.
- Index freshness depends on re-indexing (hosted Enterprise auto-reindexes on every commit).

## Security and trust
- OSS runs 100% local: indexing, storage, and queries stay on your machine; no code telemetry is claimed.
- Self-hosted Enterprise is air-gapped with SSO; SOC 2 Type II is listed as in progress — verify before regulated use.

## Version notes
- Recorded as `unversioned` with `latest_stable: null`: npm package releases were not pinned here; OSS licence is PolyForm Noncommercial 1.0.0.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Resolved code graph, blast radius, 7 MCP tools, npx analyze | akonlabs.com | 2026-12-12 |
| `ev-002` | OSS $0, Enterprise $29/seat, PolyForm Noncommercial 1.0.0 | akonlabs.com/pricing | 2026-12-12 |
| `ev-003` | YC Summer 2026 company page (Akon Labs) | ycombinator.com/companies/akon-labs | 2026-12-12 |

**Unknowns:** Exact current language list differs between site pages; check GitHub README.
