---
schema_version: 2.0.0
id: tech:trae
record_revision: 2
kind: developer_tool
name: Trae
aliases:
- TRAE
- Trae AI IDE
summary: ByteDance's AI IDE with agent-assisted coding, autocomplete, and cloud tasks (TraeWork), offered freemium as desktop apps plus a web entry point.
primary_category: developer-tools
subcategory: ai-coding-agents
tags:
- coding-agent
- editor
- desktop
- free-tier
maintainer:
  name: ByteDance
  type: company
  url: https://www.byteplus.com/product/trae
external_ids: {}
links:
  official_site: https://www.trae.ai
  documentation: https://www.trae.ai/docs
  repository: null
  changelog: null
  pricing: https://www.trae.ai/pricing
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids:
  - ev-001
pricing:
  model: freemium
  summary: Free tier plus Pro/Pro+/Ultra monthly plans (auto-renew; yearly billing advertised as saving 17% on the pricing page).
  status: verified
  evidence_ids:
  - ev-002
  tiers:
  - name: Free
    price_usd_month: 0
    summary: Auto mode only, limited usage, limited autocomplete (5,000 autocompletions/month per comparison table).
  - name: Pro
    price_usd_month: 20
    summary: $20/month auto-renewing; $20 usage/month, auto + all models, unlimited autocomplete, up to 10 concurrent cloud tasks.
  - name: Pro+
    price_usd_month: 60
    summary: $60/month auto-renewing; everything in Pro with $60 usage/month and up to 15 concurrent cloud tasks.
  - name: Ultra
    price_usd_month: 200
    summary: $200/month auto-renewing; everything in Pro+ with $200 usage/month, model early access, up to 20 concurrent cloud tasks.
platforms:
- linux
- macos
- windows
languages: []
software_status:
  state: active
  replaced_by: null
  note: Proprietary AI IDE sold freemium with usage-based paid tiers; rolling desktop releases.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: rolling
  latest_stable: 3.4.21
  lts: null
  tracked_majors: [{major: "3", status: "current", released_at: null}]
fit:
  use_when:
  - statement: You want a GUI AI IDE with agent coding, autocomplete, and optional concurrent cloud tasks on a freemium plan.
    evidence_ids:
    - ev-002
    - ev-003
  - statement: You want desktop builds for macOS/Windows/Linux from one vendor.
    evidence_ids:
    - ev-003
  avoid_when:
  - statement: You need an OSI-licensed editor or documented offline/self-hosted operation.
    evidence_ids:
    - ev-002
  - statement: Your policy forbids vendor-routed inference or code upload to a hosted AI IDE.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Broad model/cloud-task offering on freemium tiers, traded against proprietary terms, usage metering, and thin publicly fetchable docs during verification.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:cursor
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both are proprietary AI-first GUI IDEs with agent and autocomplete features; Trae adds usage-based cloud-task tiers.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: "tech:windsurf"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both are proprietary AI-first IDEs with agent and autocomplete features; Trae adds usage-based cloud-task tiers."
  status: "conditional"
  evidence_ids: ["ev-001"]
- target_id: "tech:github-copilot"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both provide AI coding assistance in the editor; Trae is a standalone AI IDE while Muse operates as an assistant inside existing editors."
  status: "conditional"
  evidence_ids: ["ev-001"]
security:
  execution_model: mixed
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - workspace_filesystem
  - shell_execution
  - trae_account
  - outbound_https
  trust_notes: Desktop agent tools run locally with user privileges and cloud tasks run vendor-side; review project rules/configs in cloned repos and scope cloud tasks to needed repos.
evidence:
- id: ev-001
  claim: Official Trae homepage presents TRAE with a download option and a TRAE Web entry point (work.trae.ai).
  source_url: https://www.trae.ai
  source_tier: tier1_official_primary
  version_scope: rolling
  observed_at: '2026-12-12'
- id: ev-002
  claim: Official pricing page lists Free $0, Pro $20, Pro+ $60, Ultra $200 per month (auto-renewing) with usage amounts, autocomplete limits, and concurrent cloud tasks per tier.
  source_url: https://www.trae.ai/pricing
  source_tier: tier1_official_primary
  version_scope: rolling
  observed_at: '2026-12-12'
- id: ev-003
  claim: Official download page offers TRAE desktop builds for macOS 12+, Windows 10/11, and Linux (.deb/.rpm), plus a mobile entry.
  source_url: https://www.trae.ai/download
  source_tier: tier1_official_primary
  version_scope: rolling
  observed_at: '2026-12-12'
unknowns:
- Maintainer/ownership (ByteDance) is not stated on the fetched trae.ai pages; the pricing page links BytePlus for enterprise, recorded here as the maintainer URL.
- Official docs pages (docs.trae.ai) returned no fetchable content during verification, so setup/workflow details beyond pricing/download pages are not pinned.
- Exact version numbering was not pinned; recorded as rolling.
spec:
  interface: gui
  install_methods:
  - installer
  primary_workflows:
  - agentic_coding
  - ai_code_editing
  - tab_autocomplete
  - cloud_tasks
  config_files: []
  ci_integration: null
  offline_capable: false
  lsp_or_ide_support: true
---

# Trae

## Overview
Trae is a proprietary AI IDE (desktop builds for macOS, Windows, and Linux, plus web/mobile entries) combining agent-assisted coding, autocomplete, and cloud tasks (TraeWork). It is sold freemium: a limited-usage Free tier and usage-based Pro/Pro+/Ultra plans. This record covers the Trae product/IDE; the separate `tech:trae-rules` record covers Trae rules files.

## When to use
- You want a GUI AI IDE with agents, autocomplete, and optional concurrent cloud tasks.
- You prefer one freemium IDE across macOS/Windows/Linux desktop builds.

## When to avoid
- OSI-licensed, offline-only, or self-hosted editor requirements.
- Policies forbidding vendor-routed inference or sending code context to a hosted AI service.

## Installation and setup
Download the build for your platform from https://www.trae.ai/download (macOS 12+, Windows 10/11, Linux .deb/.rpm), install it, and sign in to start on the Free tier.

```bash
# Linux (.deb/.rpm builds are offered on the official download page; follow its installer instructions)
```

## Configuration and usage
Open a workspace in the IDE, use agent/autocomplete features within monthly usage allowances, and optionally dispatch cloud tasks (concurrency limits vary by plan: 2 on Free up to 20 on Ultra). Upgrade from the pricing page when usage or cloud-task limits bind.

## Limitations and trade-offs
- Usage-metered paid tiers (auto-renewing monthly prices with yearly-billing discounts); model access differs by tier (Auto only on Free).
- Official documentation pages returned no fetchable content during verification, so deeper configuration/workflow claims are deliberately not pinned here.
- Proprietary rolling desktop releases; no pinned semver recorded.

## Security and trust
- Local IDE agent tools run with your user privileges; cloud tasks execute vendor-side with the repo access you grant.
- Review imported project rules/configs, keep credentials in secret storage, and scope cloud tasks narrowly.

## Version notes
Recorded as `rolling` with no pinned `latest_stable`: Trae ships continuous desktop updates and no version train was pinnable from fetched official pages.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official homepage with download and Trae Web entry | trae.ai | 2026-12-12 |
| `ev-002` | Free/Pro $20/Pro+ $60/Ultra $200 tiers and limits | trae.ai/pricing | 2026-12-12 |
| `ev-003` | Desktop builds for macOS/Windows/Linux | trae.ai/download | 2026-12-12 |

**Unknowns:** ByteDance ownership not stated on fetched pages (BytePlus linked for enterprise); docs.trae.ai not fetchable during verification; version unpinned.
