---
schema_version: "2.0.0"
id: "tech:autogpt"
record_revision: 1
kind: "developer_tool"
name: "AutoGPT"
aliases: ["Auto-GPT", "agpt"]
summary: "Agent platform and open-source project for building/deploying AI experts and workflows, plus the classic autonomous AutoGPT agent."
primary_category: "agent-ecosystem"
subcategory: "agent-frameworks"
tags: ["self-hosted", "agent-framework", "workflows", "api-first"]
maintainer:
  name: "Significant Gravitas"
  type: "company"
  url: "https://agpt.co"
external_ids:
  github_repo: "Significant-Gravitas/AutoGPT"
links:
  official_site: "https://agpt.co"
  documentation: "https://agpt.co/docs"
  repository: "https://github.com/Significant-Gravitas/AutoGPT"
  changelog: "https://github.com/Significant-Gravitas/AutoGPT/releases"
  pricing: "https://agpt.co/pricing"
  security_advisories: "https://github.com/Significant-Gravitas/AutoGPT/security"
license:
  spdx: MIT AND PolyForm-Shield-1.0.0
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Hosted platform: Pro $50/month after 7-day free trial and Max $320/month per official homepage; self-hosting via Docker is free with your own infra/model costs."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Pro"
      price_usd_month: 50
      summary: "$50/month after 7 days free (card required); annual Pro shown as $510/year on official homepage."
    - name: "Max"
      price_usd_month: 320
      summary: "$320/month billed monthly per official homepage; 8.5x Pro usage claimed there."
platforms: ["linux", "macos", "windows", "browser", "cloud"]
languages: ["Python", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted Experts platform (Otto) plus open-source repo with classic agent and platform code under different licenses."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-12"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 0.12.3
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2023-04-12"
fit:
  use_when:
    - statement: "You want hosted AI Experts (specialists with skills/workflows/routines) briefed in plain English, or the visual workflow builder."
      evidence_ids: ["ev-002"]
    - statement: "You want to self-host AutoGPT free with one Docker command, supplying your own infrastructure and model access."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a single clean SPDX license for the whole repo; the platform folder is Polyform Shield while the rest/core is MIT."
      evidence_ids: ["ev-001"]
    - statement: "You plan to offer a competing product built on the Polyform Shield platform code; its noncompete clause restricts that."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "Hosted Experts or free self-hosting, traded against dual licensing (MIT core/classic vs Polyform Shield platform) and beta platform releases."
      evidence_ids: ["ev-001", "ev-003"]
relationships:
  - target_id: "tech:babyagi"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are early autonomous-agent projects; AutoGPT now also ships a hosted Experts/platform product, BabyAGI is a minimal task-list agent."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "mixed"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["connected_app_accounts", "model_provider_api_keys", "outbound_https"]
  trust_notes: "Experts act on connected accounts and spend controlled by per-Expert budgets: grant least-privilege app access, set spending thresholds, and review scheduled routine output before it acts externally."
evidence:
  - id: "ev-001"
    claim: "Repository LICENSE splits licensing: autogpt_platform/ is Polyform Shield 1.0.0 (with noncompete), everything outside it (classic agent, Forge, benchmark, GUI) is MIT, so no single SPDX is recorded."
    source_url: "https://github.com/Significant-Gravitas/AutoGPT/blob/master/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "master"
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official homepage describes AutoGPT Experts coordinated by Otto, Pro at $50/mo after 7 days free, Max $320/mo, and states you can self-host AutoGPT free with a single Docker command."
    source_url: "https://agpt.co"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "GitHub releases/latest resolves to autogpt-platform-beta-v0.12.3, a platform beta tag rather than a clean stable semver for the whole repo, so latest_stable is null."
    source_url: "https://github.com/Significant-Gravitas/AutoGPT/releases/latest"
    source_tier: "tier1_official_primary"
    version_scope: "platform-beta-v0.12.3"
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:autogpt: versions.tracked_majors (source: https://github.com/Significant-Gravitas/AutoGPT/releases).'
    source_url: https://github.com/Significant-Gravitas/AutoGPT/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:autogpt: license.spdx (source: https://raw.githubusercontent.com/Significant-Gravitas/AutoGPT/HEAD/LICENSE).'
    source_url: https://raw.githubusercontent.com/Significant-Gravitas/AutoGPT/HEAD/LICENSE
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:autogpt: versions.latest_stable (source: https://github.com/Significant-Gravitas/AutoGPT/releases/latest).'
    source_url: https://github.com/Significant-Gravitas/AutoGPT/releases/latest
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "No single SPDX identifier is recorded: MIT covers non-platform code while autogpt_platform/ is Polyform Shield 1.0.0 with a noncompete clause."
  - "Latest_stable is null: releases/latest is a platform beta tag (v0.12.3 beta series), not a clean repo-wide stable semver."
spec:
  interface: "browser"
  install_methods: ["hosted cloud (platform.agpt.co)", "docker (self-hosted)", "source per repository docs"]
  primary_workflows: ["hosted AI Experts and routines", "visual workflow builder", "self-hosted agent platform", "classic autonomous agent"]
  config_files: []
  ci_integration: null
  offline_capable: null
  lsp_or_ide_support: null
---

# AutoGPT

## Overview
AutoGPT is both an open-source project (classic autonomous agent, Forge, benchmark/GUI, and the newer platform code) and a hosted product at agpt.co where AI Experts (specialists with instructions, skills, workflows, and connected apps) are coordinated by Otto, the generalist assistant. The repo carries dual licensing: MIT outside `autogpt_platform/` and Polyform Shield 1.0.0 inside it.

## When to use
- You want hosted AI Experts (specialists with skills/workflows/routines) briefed in plain English, or the visual workflow builder.
- You want to self-host AutoGPT free with one Docker command, supplying your own infrastructure and model access.

## When to avoid
- You need a single clean SPDX license for the whole repo; the platform folder is Polyform Shield while the rest/core is MIT.
- You plan to offer a competing product built on the Polyform Shield platform code; its noncompete clause restricts that.

## Installation and setup
Hosted: create an account at platform.agpt.co (7-day Pro trial, card required). Self-hosted: follow the repository/docs Docker setup for the platform or classic agent and supply your own model/provider credentials:

```bash
# hosted signup and self-hosted Docker both start from official pages:
# https://platform.agpt.co/signup  |  https://github.com/Significant-Gravitas/AutoGPT
```

## Configuration and usage
Pick or create an Expert, brief it in plain English, connect only the apps it needs, and set a spending-approval threshold; optionally activate routines/schedules and review activity. In the visual builder, compose workflows from blocks and run them under the same app/budget controls.

## Limitations and trade-offs
- Hosted Experts or free self-hosting, traded against dual licensing (MIT core/classic vs Polyform Shield platform) and beta platform releases.
- Classic-agent history (2023 hype cycle) is not the same product surface as today's hosted Experts platform; check which part you are adopting.

## Security and trust
- Experts act on connected accounts and spend controlled by per-Expert budgets: grant least-privilege app access, set spending thresholds, and review scheduled routine output before it acts externally.
- Polyform Shield's noncompete and patent-defense terms apply to platform code; review before redistributing or building a competing hosted service on it.

## Version notes
- Recorded with `latest_stable: null`: GitHub releases/latest resolves to `autogpt-platform-beta-v0.12.3`, a beta tag for the platform series rather than a clean repo-wide stable semver. Pin an explicit tag/commit for self-hosting.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Dual MIT + Polyform Shield licensing; no single SPDX | github.com/Significant-Gravitas/AutoGPT LICENSE | 2026-12-12 |
| `ev-002` | Experts/Otto hosted product; Pro $50/mo, Max $320/mo; free self-host via Docker | agpt.co | 2026-12-12 |
| `ev-003` | Latest release is platform beta v0.12.3; latest_stable null | github.com/Significant-Gravitas/AutoGPT/releases/latest | 2026-12-12 |

**Unknowns:** No single SPDX (dual MIT/Polyform Shield); no clean repo-wide latest stable (beta platform tags); credit-wallet workflow pricing beyond plan fees was not pinned beyond the homepage summary.
