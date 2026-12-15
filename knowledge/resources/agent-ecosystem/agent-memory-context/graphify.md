---
schema_version: "2.0.0"
id: "tech:graphify"
record_revision: 2
kind: "developer_tool"
name: "Graphify"
aliases: ["Graphify Labs"]
summary: "Apache-2.0 local CLI plus hosted MCP that builds one shared code graph across repos, docs, memory, and wikis so agents answer from paths instead of grepping."
primary_category: "agent-ecosystem"
subcategory: "agent-memory-context"
tags: ["open-source", "cli-first", "local-first", "coding-agent", "mcp", "code-review", "y-combinator"]
maintainer:
  name: "Graphify Labs"
  type: "company"
  url: "https://graphify.com"
links:
  official_site: "https://graphify.com"
  documentation: "https://docs.graphify.com"
  repository: "https://github.com/Graphify-Labs/graphify"
  changelog: null
  pricing: "https://graphify.com/pricing"
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Free $0 for one developer (3 repos, 25k nodes); Pro $15/month billed monthly; Teams $29/seat/month launch price; Enterprise custom self-hosted."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "$0 for one developer: 3 repositories, 25,000-node context, 15 PR reviews/month, 1 wiki; no card required."
    - name: "Pro"
      price_usd_month: 15
      summary: "$15/month billed monthly ($10/month billed yearly) for one developer: unlimited repos/context, 400 PR reviews/day."
    - name: "Teams"
      price_usd_month: 29
      summary: "$29 per seat/month launch price billed monthly (min 2 seats; $40 after first 100 teams); shared context and 700 PR reviews/day."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom for self-hosting in your cloud with SSO (OIDC), audit log, GitHub Enterprise Server, and custom DPA."
platforms: ["linux", "macos", "windows", "cloud", "browser"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Open-source engine parses locally with no telemetry; hosted product adds shared Memory, cross-repo graph freshness on push, wikis, and PR review. SOC 2 Type II audit in progress."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: 0.9.130
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - statement: "Agents re-read whole repos per question and you want source-linked answers as paths through a persistent typed code graph."
      evidence_ids: ["ev-001"]
    - statement: "You want the open-source CLI locally (about 40 languages, no uploads) and optionally hosted shared context/PR review per team."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You only need per-change PR review comments without a persistent cross-repo graph/memory."
      evidence_ids: ["ev-001"]
    - statement: "You cannot connect repos to the hosted service and the local engine alone does not cover your stack."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "One graph for agents and developers with formal verification on supported changes, traded against index upkeep and hosted-plan limits."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:gitnexus"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both build a code knowledge graph for agents over MCP; Graphify adds shared Memory, wikis, and PR review, GitNexus focuses on resolved call chains and blast radius."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:graphiti"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Graphify builds a code graph over repositories while Graphiti builds a temporal knowledge graph for agent memory."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:cody"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Graphify provides a shared code graph across repositories while Cody provides AI assistance grounded in codebase context."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "mixed"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["workspace_filesystem", "github_connection", "oauth2_sign_in"]
  trust_notes: "Local CLI sends no telemetry and can run offline; hosted Graphify reads only repositories you connect and is not used for training per vendor claims — verify SOC 2 scope before regulated code."
evidence:
  - id: "ev-001"
    claim: "Official Graphify site describes one shared code graph across repos with source-linked answers, PR review, Memory, and wikis; the CLI is Apache-2.0, on-device, about 40 languages, no telemetry."
    source_url: "https://graphify.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing lists Free $0 (3 repos, 25k nodes), Pro $15/month billed monthly, Teams $29/seat/month launch price, and Enterprise custom self-hosted."
    source_url: "https://graphify.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "YC directory lists Graphify Labs (graphify.com) as a Summer 2026 company."
    source_url: "https://www.ycombinator.com/companies/graphify-labs"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Official Graphify-Labs/graphify release v0.9.130 confirms latest stable version 0.9.130."
    source_url: "https://github.com/Graphify-Labs/graphify/releases/tag/v0.9.130"
    source_tier: "tier1_official_primary"
    version_scope: "0.9.130"
    observed_at: "2026-12-15"
unknowns:
  - "Formal-verification coverage by language/workflow and hosted retention details were not pinned here."
spec:
  interface: "cli"
  install_methods: ["uv tool install", "pip", "hosted MCP (OAuth)"]
  primary_workflows: ["build/query code graph", "cross-repo context via MCP", "PR review with blast radius", "repo wikis and shared memory"]
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Graphify

## Overview
Graphify gives coding agents and developers one shared context of the codebase: a persistent typed graph across every repository — code, docs, wikis, and contracts — kept current on push (hosted) or by git hook (CLI). Answers are paths through the graph you can open to file and line, instead of RAG chunks or grep guesses. The open-source engine parses about 40 languages on your machine with no telemetry; the hosted product adds shared Memory, wikis per repo, PR review against the graph, and formal verification for supported behavior changes.

## When to use
- Twenty or more assistants/agents keep re-learning the same codebase; one graph serves them all over MCP.
- You want PR reviews and impact answers that follow edges across repos, with evidence tied to source.

## When to avoid
- You only need a lightweight local index for one small repo with no shared/team context.
- Your workflow needs verification coverage for languages/behaviors Graphify does not yet support formally.

## Installation and setup
Install the local engine with uv (Python 3.11.5+; uv fetches one if needed), or connect agents to the hosted MCP at api.graphify.com/mcp via OAuth:

```bash
uv tool install graphifyy
# Hosted: sign in at https://graphify.com/signup, connect GitHub and add repositories.
```

## Configuration and usage
Query the graph from your assistant instead of the repo; hosted Graphify rebuilds on every push to the default branch and agents keep using the last graph until the new one is ready:

```bash
# MCP: Claude Code, Cursor, Codex, VS Code, Copilot and 14+ more assistants
# Local CLI: graphify prs  (triage CI/review/merge-conflict risk per PR)
```

## Limitations and trade-offs
- Free hosted context caps at 3 repositories and 25,000 nodes; past that, answers come from an older graph until you upgrade.
- Verification guarantees depend on workflow/language coverage — check docs for supported cases.

## Security and trust
- The Apache-2.0 CLI parses on-device, sends no telemetry, and can run fully offline; serve the graph over stdio/HTTP on your own infra if needed.
- Hosted plans read only connected repos; SOC 2 Type II audit is listed as in progress on the official site.

## Version notes
- Recorded as `unversioned` with `latest_stable: null`: the hosted product rolls continuously; the CLI is Apache-2.0 open source on GitHub.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Shared cross-repo graph, Memory/wiki/PR review, Apache-2.0 local CLI | graphify.com | 2026-12-12 |
| `ev-002` | Free $0, Pro $15/mo, Teams $29/seat launch, Enterprise custom | graphify.com/pricing | 2026-12-12 |
| `ev-003` | YC Summer 2026 company page | ycombinator.com/companies/graphify-labs | 2026-12-12 |

**Unknowns:** Formal-verification coverage by language and hosted retention details were not pinned here.
