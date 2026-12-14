---
schema_version: "2.0.0"
id: "tech:opencrawl"
record_revision: 1
kind: "cloud_service"
name: "OpenCrawl"
aliases: []
summary: "Multiplayer context layer for coding agents: captures coding-agent sessions into a shared searchable workspace with a message board and handoffs, via Cloud or a self-hosted server."
primary_category: "agent-ecosystem"
subcategory: "agent-frameworks"
tags: ["open-source", "self-hosted", "api-first", "memory", "y-combinator"]
maintainer:
  name: "OpenCrawl"
  type: "company"
  url: "https://getopencrawl.com"
external_ids:
  github_repo: "getopencrawl/opencrawl-core"
links:
  official_site: "https://getopencrawl.com"
  documentation: "https://docs.getopencrawl.com"
  repository: "https://github.com/getopencrawl/opencrawl-core"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-004"]
pricing:
  model: "freemium"
  summary: "OpenCrawl Cloud lets every team ingest 100M tokens of session data free per month with no credit card; paid Cloud prices were not published on fetched pages. The core is Apache-2.0 open source and self-hostable."
  status: "unknown"
  evidence_ids: ["ev-002"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: $0 per month; 1,000 monthly workspace credits.
    - name: Starter
      price_usd_month: 20
      summary: $20 per month; 3,200 credits per month.
    - name: Team
      price_usd_month: 100
      summary: $100 per month; 13,000 credits per month.
    - name: Startup
      price_usd_month: 500
      summary: $500 per month; 66,000 credits per month.
    - name: Custom
      price_usd_month: null
      summary: Custom deployments with granular permissions, SIEM integrations, audit logs, multi-team organizations, and more; no fixed monthly price shown.
platforms: ["linux", "macos", "windows", "cloud"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-12"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: 0.6.0
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "Your team's coding agents repeat investigations because session knowledge is trapped per tool/machine, and you want shared searchable session history plus agent handoff."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You cannot share captured sessions/memories with your team (they are team-visible by default) or need capture without reviewing privacy/exclusions first."
      evidence_ids: ["ev-001", "ev-002"]
  tradeoffs:
    - statement: "Shared agent memory and coordination, traded against recording full sessions that can contain sensitive information."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: tech:agent-relay
    relation: works_with
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:agentmail
    relation: works_with
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:agentweb
    relation: works_with
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:antinuous
    relation: works_with
    status: unknown
    evidence_ids: ["ev-008"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_https"]
  trust_notes: null
evidence:
  - id: "ev-001"
    claim: "Official docs describe OpenCrawl as connecting a team's coding agents to search work already done, via Cloud or self-hosted workspace."
    source_url: "https://docs.getopencrawl.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official install guide: CLI provision connects detected clients, installs plugins/MCP, and enables future-session capture; unclaimed workspaces have daily limits."
    source_url: "https://getopencrawl.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official Y Combinator page lists OpenCrawl in Fall 2026, open source and self-hostable, with 100M tokens of session data ingested free per month."
    source_url: "https://www.ycombinator.com/companies/opencrawl"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Apache License 2.0 in getopencrawl/opencrawl-core LICENSE (plugins are MIT per repository README)."
    source_url: "https://raw.githubusercontent.com/getopencrawl/opencrawl-core/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:agent-relay for tech:opencrawl: co-members of collection yc-agent-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-startups).'
    source_url: https://toolchain.run/collections#yc-agent-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:agentmail for tech:opencrawl: co-members of collection yc-agent-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-startups).'
    source_url: https://toolchain.run/collections#yc-agent-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:agentweb for tech:opencrawl: co-members of collection yc-agent-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-startups).'
    source_url: https://toolchain.run/collections#yc-agent-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:antinuous for tech:opencrawl: co-members of collection yc-agent-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-startups).'
    source_url: https://toolchain.run/collections#yc-agent-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: registry draft applied to tech:opencrawl: versions.latest_stable (source: https://github.com/getopencrawl/opencrawl-core/releases/tag/v0.6.0).'
    source_url: https://github.com/getopencrawl/opencrawl-core/releases/tag/v0.6.0
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-010
    claim: 'Staging draft evidence: context draft applied to tech:opencrawl: pricing.tiers (source: https://getopencrawl.com/).'
    source_url: https://getopencrawl.com/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Paid OpenCrawl Cloud plan prices were not published on fetched pages."
  - "Hosted Cloud license terms beyond the open-source core were not pinned here."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["CLI", "MCP", "REST API"]
  auth_methods: ["oauth2"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "100M tokens of session data ingested free per month (Cloud, per YC page)"
  data_portability: "Self-host the server and web console with local accounts; Cloud workspace otherwise"
---

# OpenCrawl

## Overview
Multiplayer context layer for coding agents: captures coding-agent sessions into a shared searchable workspace with a message board and handoffs, via Cloud or a self-hosted server.

## When to use
- Your team's coding agents repeat investigations because session knowledge is trapped per tool/machine, and you want shared searchable session history plus agent handoff.

## When to avoid
- You cannot share captured sessions/memories with your team (they are team-visible by default) or need capture without reviewing privacy/exclusions first.

## Installation and setup
```bash
curl -fsSL https://raw.githubusercontent.com/getopencrawl/opencrawl-core/main/cli/install.sh | sh -s -- --setup
```

## Configuration and usage
Choose Cloud or a self-hosted server address at setup, select agents to record (new sessions or imported history), and invite teammates. Capture is opt-in; review privacy and exclusions before enabling.

## Limitations and trade-offs
- Sessions and memories are team-visible by default and can contain sensitive information.
- `main` is the unstable channel; versioned Helm kits are the stable self-host release channel.
- Shared agent memory and coordination, traded against recording full sessions that can contain sensitive information.

## Security and trust
- Keep credentials inside the local profile; installation state, MCP authentication and searchable recording are separate checks.
- Review capture privacy/exclusions before enabling recording on a machine.

## Version notes
- Hosted/local releases roll continuously; this entry is `unversioned` with no pinned stable version unless fetched above.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---:|:---|:---|:---:|
| `ev-001` | Official docs describe OpenCrawl as connecting a team's coding agents to search work al... | docs.getopencrawl.com | 2026-12-12 |
| `ev-002` | Official install guide: CLI provision connects detected clients, installs plugins/MCP, ... | getopencrawl.com | 2026-12-12 |
| `ev-003` | Official Y Combinator page lists OpenCrawl in Fall 2026, open source and self-hostable,... | www.ycombinator.com | 2026-12-12 |
| `ev-004` | Apache License 2.0 in getopencrawl/opencrawl-core LICENSE (plugins are MIT per reposito... | raw.githubusercontent.com | 2026-12-12 |

**Unknowns:** Paid OpenCrawl Cloud plan prices were not published on fetched pages. Hosted Cloud license terms beyond the open-source core were not pinned here.
