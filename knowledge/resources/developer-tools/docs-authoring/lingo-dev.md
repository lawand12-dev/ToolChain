---
schema_version: "2.0.0"
id: "tech:lingo-dev"
record_revision: 3
kind: "cloud_service"
name: "Lingo.dev"
aliases: ["lingo.dev"]
summary: "Localization engineering platform that runs configurable translation engines (LLM models, glossary, rules, brand voice) via CLI, API, MCP, and GitHub App, with pay-as-you-go token pricing."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["managed-saas", "api-first", "cli-first", "llm", "y-combinator"]
maintainer:
  name: "Lingo.dev (lingodotdev)"
  type: "company"
  url: "https://lingo.dev"
external_ids:
  github_repo: "lingodotdev/lingo.dev"
links:
  official_site: "https://lingo.dev"
  documentation: "https://lingo.dev/en/docs"
  repository: "https://github.com/lingodotdev/lingo.dev"
  changelog: null
  pricing: "https://lingo.dev/en/pricing"
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-002"]
pricing:
  model: "usage_based"
  summary: "Pay-as-you-go: Sandbox $0 + usage, Production $99/mo + usage; infrastructure $2/M output tokens, LLM cost pass-through, quality checks $0.01/run."
  status: "verified"
  evidence_ids: ["ev-003"]
  tiers:
    - name: "Sandbox"
      price_usd_month: 0
      summary: "$0 + usage for tinkering/evaluation; 100K output tokens/day limit, credits with auto-reload."
    - name: "Production"
      price_usd_month: 99
      summary: "$99/mo + usage for production/multi-tenant use; 5M output tokens/day limit, base fee excludes recurring usage credits."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom annual contract; human review pools, RBAC/SSO/audit logs, SOC 2 Type II report, 99.99% uptime SLA."
platforms: ["cloud", "linux", "macos", "windows", "browser"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted platform is proprietary; the open-source CLI/tools repo lingodotdev/lingo.dev is Apache-2.0."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "You need localization engines with configured models, glossaries, rules, and brand voice applied consistently across products and content types."
      evidence_ids: ["ev-001", "ev-003"]
    - statement: "You want translations driven from your repo/CI via CLI, GitHub App, API, or MCP, with quality checks and scoring."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "You need a purely self-hosted translation pipeline with no hosted platform, or only occasional one-off string translation."
      evidence_ids: ["ev-003"]
  tradeoffs:
    - statement: "Engine consistency and quality tooling, traded against per-token infrastructure fees on top of pass-through LLM costs."
      evidence_ids: ["ev-003"]
relationships:
  - target_id: "tech:react-i18next"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Lingo.dev runs configurable translation engines via CLI, API, MCP and GitHub App, while react-i18next provides React bindings for i18next translations."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:i18next"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Lingo.dev produces localized resources that i18next applications consume for runtime translations."
    status: "verified"
    evidence_ids: ["ev-001"]
  - target_id: "tech:github-actions"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Lingo.dev integrations run through a GitHub App and CLI in repository workflows."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_key", "source_content", "outbound_https"]
  trust_notes: "Source content is sent to the hosted API and configured LLM providers; Enterprise adds RBAC, SSO, audit logs, SOC 2 Type II, and EU/US data residency."
evidence:
  - id: "ev-001"
    claim: "Official GitHub README describes localization engines (models, glossary, rules, brand voice, AI reviewers) reachable via CLI, API, MCP, and GitHub App."
    source_url: "https://github.com/lingodotdev/lingo.dev"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "GitHub repo lingodotdev/lingo.dev carries LICENSE.md under Apache-2.0 for its open-source localization tools."
    source_url: "https://github.com/lingodotdev/lingo.dev/blob/main/LICENSE.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official pricing page lists Sandbox $0 + usage, Production $99/mo + usage, Enterprise custom; $2/M output tokens infrastructure, LLM pass-through."
    source_url: "https://lingo.dev/en/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Official Y Combinator directory page lists Lingo.dev in the Fall 2024 batch."
    source_url: "https://www.ycombinator.com/companies/lingo-dev"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
unknowns:
  - "Hosted platform license terms beyond the Apache-2.0 tools were not pinned here."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST API", "CLI", "MCP"]
  auth_methods: ["api_key"]
  regions_summary: "EU / US data residency on Enterprise"
  compliance_certifications: ["SOC 2 Type II (Enterprise)"]
  sla_uptime: "99.99% (Enterprise)"
  free_tier_limits: "Sandbox $0 + usage, 100K output tokens/day"
  data_portability: "Content stays in your repo via CLI/GitHub App; engine configuration is platform-hosted"
---

# Lingo.dev

## Overview
Lingo.dev is a localization engineering platform. A localization engine is a stateful translation API you configure once — LLM models per language pair, glossary, rules, brand voice, AI reviewers — and Lingo.dev runs it consistently across products and content types. The `lingodotdev/lingo.dev` repository provides the open-source CLI/tools (Apache-2.0); the hosted platform is proprietary and priced pay-as-you-go.

## When to use
- You need localization engines with configured models, glossaries, rules, and brand voice applied consistently across products and content types.
- You want translations driven from your repo/CI via CLI, GitHub App, API, or MCP, with quality checks and scoring.

## When to avoid
- You need a purely self-hosted translation pipeline with no hosted platform, or only occasional one-off string translation.

## Installation and setup
Install the open-source CLI and link your repo to an engine:

```bash
npm install -g @lingo.dev/cli
lingo init && lingo link
lingo push
```

## Configuration and usage
Call an engine directly with your API key, or push/pull files (18 formats: JSON, YAML, Markdown, MDX, PO, XLIFF, ARB, Android/Xcode strings, and more) from the CLI or CI with Node.js 22+:

```bash
export LINGO_API_KEY=...  # engine API: POST https://api.lingo.dev/process/localize
```

## Limitations and trade-offs
- Engine consistency and quality tooling, traded against per-token infrastructure fees on top of pass-through LLM costs.
- Production's $99/mo base does not include recurring usage credits; usage is billed separately.

## Security and trust
- Source content is sent to the hosted API and configured LLM providers; use service API keys and scope access.
- Enterprise adds RBAC, SSO, audit logs, SOC 2 Type II report, and EU/US data residency.

## Version notes
- The hosted platform is `unversioned` here; CLI releases roll from the Apache-2.0 repo and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Localization engines via CLI/API/MCP/GitHub App | github.com/lingodotdev/lingo.dev | 2026-12-12 |
| `ev-002` | Apache-2.0 LICENSE.md for open-source tools | github.com/lingodotdev/lingo.dev | 2026-12-12 |
| `ev-003` | Sandbox $0, Production $99/mo, Enterprise custom | lingo.dev/en/pricing | 2026-12-12 |
| `ev-004` | YC Fall 2024 company page | ycombinator.com/companies/lingo-dev | 2026-12-12 |

**Unknowns:** Hosted platform license terms beyond the Apache-2.0 tools were not pinned here.
