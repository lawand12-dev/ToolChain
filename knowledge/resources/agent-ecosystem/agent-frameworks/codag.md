---
schema_version: "2.0.0"
id: "tech:codag"
record_revision: 1
kind: "developer_tool"
name: "Codag"
aliases: []
summary: "Local tool that cuts coding-agent costs by reducing large tool results (logs, tests, search) before the agent reads them, keeping exact bytes retrievable on your machine."
primary_category: "agent-ecosystem"
subcategory: "agent-frameworks"
tags: ["cli-first", "local-first", "coding-agent", "mcp", "context-compression", "y-combinator"]
maintainer:
  name: "Codag Inc."
  type: "company"
  url: "https://codag.ai"
links:
  official_site: "https://codag.ai"
  documentation: "https://codag.ai/docs.html"
  repository: null
  changelog: null
  pricing: "https://codag.ai/pricing.html"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Priced per credit at $0.05/credit (log compaction ~100 MB/credit, ~$0.50/GB) after 10 free credits; Team is $499/month plus usage."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Pay as you go"
      price_usd_month: 0
      summary: "$0 to start with 10 free credits (~1 GB), then $0.05 per credit; packs ~1 GB/$0.50, ~10 GB/$5, ~50 GB/$25."
    - name: "Team"
      price_usd_month: 499
      summary: "$499/month plus usage for 12,500 credits/month (~1.25 TB), overage at standard $0.50/GB, per-member attribution, 24h SLA."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom annual contract with SSO/SAML, VPC peering, client version pinning, and custom SLAs."
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "One-command local setup attaches Claude Code/Codex via a per-user local service; model traffic goes through a local proxy straight to your provider."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-12"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "Coding agents burn tokens reading huge test logs, search results, and file trees that mostly pass through unread value."
      evidence_ids: ["ev-001", "ev-002"]
    - statement: "You use Claude Code or Codex and want reduction measured in credits with exact omitted bytes retrievable locally on demand."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "Your agents only produce small tool outputs, or outputs are mostly source/diffs/config that Codag passes through unchanged anyway."
      evidence_ids: ["ev-001"]
    - statement: "You cannot run a local per-user service/proxy in your agent environment."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "Large token savings for cents of credits, traded against a local proxy in the agent loop and per-tool credit burn rates."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: tech:agent-relay
    relation: works_with
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:agentmail
    relation: works_with
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:agentweb
    relation: works_with
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:antinuous
    relation: works_with
    status: unknown
    evidence_ids: ["ev-007"]
security:
  execution_model: "mixed"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["workspace_filesystem", "agent_hooks", "outbound_network"]
  trust_notes: "Eligible output is processed transiently and not retained; omitted bytes stay encrypted on your machine (7 days, 1 GiB cap) and billing uses contentless metrics only."
evidence:
  - id: "ev-001"
    claim: "Official Codag site describes one-command setup attaching Claude Code/Codex, reducing large eligible tool results locally with exact retrieval, and failing open to original output."
    source_url: "https://codag.ai"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing lists credits at $0.05 each (~100 MB per credit for log compaction), 10 free starter credits, Team at $499/month plus usage, and Enterprise custom."
    source_url: "https://codag.ai/pricing.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "YC directory lists Codag (codag.ai) as a Summer 2026 company."
    source_url: "https://www.ycombinator.com/companies/codag"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: relationship works_with tech:agent-relay for tech:codag: co-members of collection yc-agent-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-startups).'
    source_url: https://toolchain.run/collections#yc-agent-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:agentmail for tech:codag: co-members of collection yc-agent-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-startups).'
    source_url: https://toolchain.run/collections#yc-agent-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:agentweb for tech:codag: co-members of collection yc-agent-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-startups).'
    source_url: https://toolchain.run/collections#yc-agent-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:antinuous for tech:codag: co-members of collection yc-agent-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-startups).'
    source_url: https://toolchain.run/collections#yc-agent-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: registry draft applied to tech:codag: license.spdx (source: https://codag.ai/pricing.html).'
    source_url: https://codag.ai/pricing.html
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact install package name/channels and the open-source components linked from codag.ai/open-source.html were not pinned here."
spec:
  interface: "cli"
  install_methods: ["one-command setup (codag setup)"]
  primary_workflows: ["reduce large tool results for agents", "retrieve exact omitted bytes locally", "codag savings/status reporting"]
  config_files: ["CODAG_API_KEY environment variable for CI"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# Codag

## Overview
Codag cuts the tool-output tax coding agents pay: large eligible results — test/build/lint output, logs, search results, file listings, document reads, handoffs — are classified and reduced to the failures and signal lines before the agent reads them, while source code, diffs, config, and exact structured data pass through unchanged. Omitted bytes stay encrypted on your machine and are retrievable word-for-word by line range, JSON path, or group.

## When to use
- Sessions where a handful of huge tool calls dominate input-token spend.
- Claude Code/Codex setups where you can attach a local service once and keep the same agent, model, prompts, and provider account.

## When to avoid
- Workloads with small outputs, where reduction never triggers.
- Environments where a local proxy/service cannot be installed (check the Team/inference-pipeline requirements for CLI, API, and MCP surfaces).

## Installation and setup
Run one setup command; it signs you in via browser (or `CODAG_API_KEY` for CI), verifies the workspace, installs a per-user local service, attaches detected agents, and rolls back on failure:

```bash
codag setup
codag status
codag savings
codag disable   # reversible rollback
```

## Configuration and usage
Use your agents normally afterward; model traffic goes through a local proxy directly to your provider, and Codag fails open — on timeouts, unknown types, or exhausted credits your agent gets the original output byte-for-byte:

```bash
claude   # run the test suite; output arrives reduced, exact lines retrievable locally
```

## Limitations and trade-offs
- Credit burn is per-tool: log compaction is ~100 MB/credit while inference-heavy context reduction runs a frontier model at ~100 KB/credit (~$500/GB).
- Reduction quality depends on classifying outputs correctly; unknown results pass through untouched rather than risking corruption.

## Security and trust
- Provider traffic stays on your machine via the local proxy; eligible output is processed transiently and not retained in Codag's cloud.
- Billing metrics are counts, sizes, and decisions — never prompts, commands, paths, filenames, or output content.

## Version notes
- Recorded as `unversioned` with `latest_stable: null`: the local service and hosted inference pipeline roll continuously.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Local reduction of large tool results, exact retrieval, fail-open | codag.ai | 2026-12-12 |
| `ev-002` | $0.05/credit, 10 free credits, Team $499/mo plus usage | codag.ai/pricing.html | 2026-12-12 |
| `ev-003` | YC Summer 2026 company page | ycombinator.com/companies/codag | 2026-12-12 |

**Unknowns:** Install package details and open-source component licences were not pinned here.
