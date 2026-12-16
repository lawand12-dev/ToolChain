---
schema_version: 2.0.0
id: tech:hue
record_revision: 2
kind: cloud_service
name: Hue
aliases: []
summary: 'Simulations for AI agents: generates stateful simulated app worlds (Gmail, Slack, Salesforce, etc.) from a description or from production traces, runs your agent against isolated world copies, and scores runs across versions.'
primary_category: agent-ecosystem
subcategory: agent-sandboxes-evals
tags:
  - managed-saas
  - evaluation
  - sandbox
  - y-combinator
maintainer:
  name: Hue
  type: company
  url: https://hue.run
links:
  official_site: https://hue.run
  documentation: https://docs.hue.run
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids:
    - ev-001
pricing:
  model: unknown
  summary: No public pricing was found on fetched pages; onboarding is via a booked call. SDK is used as `npx -y @hue-run/sdk@latest` / `npx hue` with a project `HUE_API_KEY`.
  status: unknown
  evidence_ids:
    - ev-002
platforms:
  - cloud
  - linux
  - macos
  - windows
languages: []
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: Your agent acts on third-party apps (inbox, CRM, chat) and you need representative, stateful, resettable environments — or trace-rebuilt worlds — to test/evaluate changes safely.
      evidence_ids:
        - ev-001
        - ev-002
  avoid_when:
    - statement: You only need unit tests or static mock APIs, or your agent does not depend on realistic multi-app state.
      evidence_ids:
        - ev-001
        - ev-002
  tradeoffs:
    - statement: Production-faithful simulated apps and replayable traces traded against vendor-hosted simulated data and demo-gated pricing.
      evidence_ids:
        - ev-001
        - ev-002
relationships:
  - target_id: tech:ardent
    relation: works_with
    status: unknown
    evidence_ids:
      - ev-004
  - target_id: tech:boxes-dev
    relation: works_with
    status: unknown
    evidence_ids:
      - ev-005
  - target_id: tech:cactus-compute
    relation: works_with
    status: unknown
    evidence_ids:
      - ev-006
  - target_id: tech:dedalus-labs
    relation: works_with
    status: unknown
    evidence_ids:
      - ev-007
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
    - outbound_https
  trust_notes: null
evidence:
  - id: ev-001
    claim: 'Official site: create a world, test your agent against simulated production tools/data/state, evaluate scores over time; SOC 2 Type II, ISO 27001, HIPAA listed.'
    source_url: https://hue.run
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-002
    claim: 'Official docs: Hue worlds hold starting data with isolated copies per attempt; TS/Python SDKs, OpenTelemetry traces, MCP server at mcp.hue.run; `HUE_API_KEY` env auth.'
    source_url: https://docs.hue.run
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-003
    claim: Official Y Combinator directory page lists Hue in the Fall 2026 batch.
    source_url: https://www.ycombinator.com/companies/hue
    source_tier: tier4_community_unverified
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: relationship works_with tech:ardent for tech:hue: co-members of collection yc-agent-runtime-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-13'
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:boxes-dev for tech:hue: co-members of collection yc-agent-runtime-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-13'
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:cactus-compute for tech:hue: co-members of collection yc-agent-runtime-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-13'
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:dedalus-labs for tech:hue: co-members of collection yc-agent-runtime-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-13'
  - id: ev-008
    claim: 'Staging draft evidence: registry draft applied to tech:hue: license.spdx (source: https://hue.run/).'
    source_url: https://hue.run/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - Public pricing tiers were not found on fetched pages.
  - Proprietary service license terms were not pinned here.
spec:
  service_model: saas_api
  self_hostable: false
  api_styles:
    - REST API
    - MCP
    - OpenTelemetry
  auth_methods:
    - api_key
  regions_summary: null
  compliance_certifications:
    - SOC 2 Type II
    - ISO 27001
    - HIPAA
  sla_uptime: null
  free_tier_limits: null
  data_portability: Worlds are instantiated per attempt from generated or trace-reconstructed state
---

# Hue

## Overview
Simulations for AI agents: generates stateful simulated app worlds (Gmail, Slack, Salesforce, etc.) from a description or from production traces, runs your agent against isolated world copies, and scores runs across versions.

## When to use
- Your agent acts on third-party apps (inbox, CRM, chat) and you need representative, stateful, resettable environments — or trace-rebuilt worlds — to test/evaluate changes safely.

## When to avoid
- You only need unit tests or static mock APIs, or your agent does not depend on realistic multi-app state.

## Installation and setup
```bash
npx -y @hue-run/sdk@latest
```

## Configuration and usage
Store `HUE_API_KEY` yourself (never paste into chat). Your agent keeps its model/prompts and points its app clients (API, MCP, Composio, Pipedream) at Hue worlds; traces can also arrive via the TS/Python SDK or OpenTelemetry.

## Limitations and trade-offs
- Pricing is not public on fetched pages.
- Simulated-app fidelity depends on Hue's app simulations matching the real tools' edge cases.
- Production-faithful simulated apps and replayable traces traded against vendor-hosted simulated data and demo-gated pricing.

## Security and trust
- Keys are scoped per project/organization with trace/context capture policies; Hue advertises SOC 2 Type II, ISO 27001, and HIPAA compliance.
- Your agent runs in your own process; Hue hosts only the simulated apps it calls.

## Version notes
- Hosted/local releases roll continuously; this entry is `unversioned` with no pinned stable version unless fetched above.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---:|:---|:---|:---:|
| `ev-001` | Official site: create a world, test your agent against simulated production tools/data/... | hue.run | 2026-12-12 |
| `ev-002` | Official docs: Hue worlds hold starting data with isolated copies per attempt; TS/Pytho... | docs.hue.run | 2026-12-12 |
| `ev-003` | Official Y Combinator directory page lists Hue in the Fall 2026 batch. | www.ycombinator.com | 2026-12-12 |

**Unknowns:** Public pricing tiers were not found on fetched pages. Proprietary service license terms were not pinned here.
