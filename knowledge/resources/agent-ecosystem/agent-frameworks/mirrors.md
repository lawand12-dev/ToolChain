---
schema_version: "2.0.0"
id: "tech:mirrors"
record_revision: 1
kind: "cloud_service"
name: "Mirrors"
aliases: []
summary: "Guidance system for production AI agents: finds recurring mistakes across runs, delivers a written rule to the agent only at the matching step, and measures outcomes against held-out conversations."
primary_category: "agent-ecosystem"
subcategory: "agent-frameworks"
tags: ["managed-saas", "api-first", "agent-framework", "y-combinator"]
maintainer:
  name: "Mirrors"
  type: "company"
  url: "https://mirrors.dev"
links:
  official_site: "https://mirrors.dev"
  documentation: "https://mirrors.dev/docs"
  repository: null
  changelog: null
  pricing: "https://mirrors.dev/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Hobby free with 1,000 turns/month; Growth $299/month plus $0.005/turn; Enterprise custom on a usage commitment. No per-agent fees; retries never billed."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Hobby"
      price_usd_month: 0
      summary: "$0/month: 1,000 turns/month, unlimited agents, SDK/API/MCP, find recurring mistakes, write and preview rules."
    - name: "Growth"
      price_usd_month: 299
      summary: "$299/month + $0.005/turn: everything in Hobby plus onboarding, integration help, 24/7 support, usage dashboard."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom: volume rates on a usage commitment, contracted pricing/billing and support terms."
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
    - statement: "A production agent keeps repeating a mistake that a prompt rule already states, and you need the rule delivered at the right step with measured before/after outcomes."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You need guaranteed instruction-following (Mirrors does not guarantee the agent follows a rule) or have no production turn/outcome data to learn from."
      evidence_ids: ["ev-001", "ev-002"]
  tradeoffs:
    - statement: "Precise, measured runtime guidance traded against per-turn billing on Growth and an extra context call in your agent loop (~200 ms average, fails open past 750 ms)."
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
    claim: "Official site: infrastructure to control the context agents are told and when; works with any framework/model via SDK, API and MCP."
    source_url: "https://mirrors.dev"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing: Hobby $0 (1,000 turns/mo), Growth $299/mo + $0.005/turn, Enterprise custom; retries never billed."
    source_url: "https://mirrors.dev/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official Y Combinator directory page lists Mirrors in the Fall 2026 batch."
    source_url: "https://www.ycombinator.com/companies/mirrors"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Official quickstart shows `mirrors-sdk` getContext/captureTrace flow with TypeScript and Python SDKs."
    source_url: "https://mirrors.dev/docs"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:agent-relay for tech:mirrors: co-members of collection yc-agent-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-startups).'
    source_url: https://toolchain.run/collections#yc-agent-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:agentmail for tech:mirrors: co-members of collection yc-agent-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-startups).'
    source_url: https://toolchain.run/collections#yc-agent-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:agentweb for tech:mirrors: co-members of collection yc-agent-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-startups).'
    source_url: https://toolchain.run/collections#yc-agent-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:antinuous for tech:mirrors: co-members of collection yc-agent-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-startups).'
    source_url: https://toolchain.run/collections#yc-agent-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: registry draft applied to tech:mirrors: license.spdx (source: https://mirrors.dev/pricing).'
    source_url: https://mirrors.dev/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Proprietary service license terms were not pinned here."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["SDK", "REST API", "MCP"]
  auth_methods: ["api_key"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "1,000 turns/month on Hobby"
  data_portability: "Rules are scoped per agent/workflow in Mirrors; conversation history stays in your stack except captured traces"
---

# Mirrors

## Overview
Guidance system for production AI agents: finds recurring mistakes across runs, delivers a written rule to the agent only at the matching step, and measures outcomes against held-out conversations.

## When to use
- A production agent keeps repeating a mistake that a prompt rule already states, and you need the rule delivered at the right step with measured before/after outcomes.

## When to avoid
- You need guaranteed instruction-following (Mirrors does not guarantee the agent follows a rule) or have no production turn/outcome data to learn from.

## Installation and setup
```bash
npm install mirrors-sdk
```

## Configuration and usage
Two calls in your agent: once per user turn fetch applicable context (`mirrors.getContext`) and append it to the prompt, then `mirrors.captureTrace` at the end. TypeScript and Python SDKs on every plan.

## Limitations and trade-offs
- Rules are delivered only where scoped; a rule still depends on the agent acting on delivered context.
- Growth bills $299/month plus per-turn usage.
- Precise, measured runtime guidance traded against per-turn billing on Growth and an extra context call in your agent loop (~200 ms average, fails open past 750 ms).

## Security and trust
- Traces you capture flow to Mirrors to find recurring mistakes; scope agents/workflows and review rule previews before activating.

## Version notes
- Hosted/local releases roll continuously; this entry is `unversioned` with no pinned stable version unless fetched above.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---:|:---|:---|:---:|
| `ev-001` | Official site: infrastructure to control the context agents are told and when; works wi... | mirrors.dev | 2026-12-12 |
| `ev-002` | Official pricing: Hobby $0 (1,000 turns/mo), Growth $299/mo + $0.005/turn, Enterprise c... | mirrors.dev | 2026-12-12 |
| `ev-003` | Official Y Combinator directory page lists Mirrors in the Fall 2026 batch. | www.ycombinator.com | 2026-12-12 |
| `ev-004` | Official quickstart shows `mirrors-sdk` getContext/captureTrace flow with TypeScript an... | mirrors.dev | 2026-12-12 |

**Unknowns:** Proprietary service license terms were not pinned here.
