---
schema_version: "2.0.0"
id: "tech:agentweb"
record_revision: 1
kind: "cloud_service"
name: "AgentWeb"
aliases: []
summary: "Web action index for AI agents: real websites indexed as callable, verified actions (find/run/execute over MCP or REST) with maintained Action Maps and proof/receipts per step \u2014 execution without general browsing."
primary_category: "agent-ecosystem"
subcategory: "agent-browsers"
tags: ["managed-saas", "browser-automation", "mcp", "api-first", "y-combinator"]
maintainer:
  name: "AgentWeb (Agent Web Labs, Inc.)"
  type: "company"
  url: "https://www.agentweb.us"
links:
  official_site: "https://www.agentweb.us"
  documentation: "https://docs.agentweb.us/quickstart"
  repository: null
  changelog: null
  pricing: "https://agentweb.us/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Custom scoped pricing with one shared workspace balance: 1 credit per completed action (reads free up to 20/hr/account), failed actions refunded, no published per-action/monthly price; signing up is free."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: Custom pricing
      price_usd_month: null
      summary: Custom plan scoped to workload, volume and terms; no fixed monthly or per-action price is published. May include a performance SLA, custom action maps, advanced usage insights, dedicated support and migration.
platforms: ["cloud"]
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
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "Your agent must complete supported website tasks (order/book/search/submit) reliably with verified receipts, via MCP (`find_actions`/`run`/`execute`) or REST, instead of brittle browsing."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "The target site/action is not in AgentWeb's mapped index (a mapped domain does not mean every workflow exists), or a first-party API already covers the workflow, or you need a general browser."
      evidence_ids: ["ev-001", "ev-002"]
  tradeoffs:
    - statement: "Maintained, verified web actions traded against custom unpublished pricing and coverage limited to indexed sites/actions."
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
  - target_id: tech:antinuous
    relation: works_with
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:codag
    relation: works_with
    status: unknown
    evidence_ids: ["ev-007"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_https"]
  trust_notes: null
evidence:
  - id: "ev-001"
    claim: "Official site/docs: AgentWeb is the action index for the web \u2014 callable verified actions via maintained Action Maps, MCP and API, with proof per step; not a general browser."
    source_url: "https://www.agentweb.us"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing: custom expired-scoped pricing, 1 credit per completed action, reads free to 20/hr, failed actions never billed, no published per-action price."
    source_url: "https://agentweb.us/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official Y Combinator directory page lists AgentWeb in the Winter 2027 batch."
    source_url: "https://www.ycombinator.com/companies/agentweb"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: relationship works_with tech:agent-relay for tech:agentweb: co-members of collection yc-agent-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-startups).'
    source_url: https://toolchain.run/collections#yc-agent-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:agentmail for tech:agentweb: co-members of collection yc-agent-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-startups).'
    source_url: https://toolchain.run/collections#yc-agent-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:antinuous for tech:agentweb: co-members of collection yc-agent-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-startups).'
    source_url: https://toolchain.run/collections#yc-agent-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:codag for tech:agentweb: co-members of collection yc-agent-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-startups).'
    source_url: https://toolchain.run/collections#yc-agent-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: registry draft applied to tech:agentweb: license.spdx (source: https://agentweb.us/pricing).'
    source_url: https://agentweb.us/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: context draft applied to tech:agentweb: pricing.tiers (source: https://www.agentweb.us/pricing).'
    source_url: https://www.agentweb.us/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Dollar price per credit/action is custom and unpublished on fetched pages."
  - "Proprietary service license terms were not pinned here."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["MCP", "REST API"]
  auth_methods: ["api_key", "oauth2"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "Account creation free; credits bought in dashboard as workspace balance"
  data_portability: "Only verifiably completed actions billed; receipts per session in dashboard/Usage tab"
---

# AgentWeb

## Overview
Web action index for AI agents: real websites indexed as callable, verified actions (find/run/execute over MCP or REST) with maintained Action Maps and proof/receipts per step — execution without general browsing.

## When to use
- Your agent must complete supported website tasks (order/book/search/submit) reliably with verified receipts, via MCP (`find_actions`/`run`/`execute`) or REST, instead of brittle browsing.

## When to avoid
- The target site/action is not in AgentWeb's mapped index (a mapped domain does not mean every workflow exists), or a first-party API already covers the workflow, or you need a general browser.

## Installation and setup
```bash
claude mcp add agentweb --transport http https://mcp.agentweb.us/mcp
```

## Configuration and usage
Every live tool needs an AgentWeb account (`aw_` key via claim-link signup after reviewing terms/privacy); call `find_actions`/`run` with the task in plain words, connect target-site accounts only when required, and approve paid/irreversible actions before `execute`. REST mirrors MCP metering (POST /api/execute, Idempotency-Key dedupes retries).

## Limitations and trade-offs
- No universal website coverage; unsupported actions return guidance/failure rather than browsing fallback.
- Older third-party figures ($0.01/$0.05 per action, $25-$100 minimums) are explicitly outdated per official docs.
- Maintained, verified web actions traded against custom unpublished pricing and coverage limited to indexed sites/actions.

## Security and trust
- Never send raw cards, passwords, session cookies, or unrestricted credentials through action requests; keys stay in secret storage.
- Site sign-in sessions are stored per provider in AgentWeb's cloud browser; disconnect/erase tools exist per provider or all at once.

## Version notes
- Hosted/local releases roll continuously; this entry is `unversioned` with no pinned stable version unless fetched above.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---:|:---|:---|:---:|
| `ev-001` | Official site/docs: AgentWeb is the action index for the web — callable verified action... | www.agentweb.us | 2026-12-12 |
| `ev-002` | Official pricing: custom expired-scoped pricing, 1 credit per completed action, reads f... | agentweb.us | 2026-12-12 |
| `ev-003` | Official Y Combinator directory page lists AgentWeb in the Winter 2027 batch. | www.ycombinator.com | 2026-12-12 |

**Unknowns:** Dollar price per credit/action is custom and unpublished on fetched pages. Proprietary service license terms were not pinned here.
