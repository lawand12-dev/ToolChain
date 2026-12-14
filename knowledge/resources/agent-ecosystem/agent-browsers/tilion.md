---
schema_version: "2.0.0"
id: "tech:tilion"
record_revision: 1
kind: "cloud_service"
name: "Tilion"
aliases: []
summary: "Cloud browser platform for AI agents: fleets of managed browsers with datacenter/premium/your-own proxies, unlimited actions and CAPTCHA solves, paid from monthly credit."
primary_category: "agent-ecosystem"
subcategory: "agent-browsers"
tags: ["managed-saas", "free-tier", "api-first", "browser-automation", "y-combinator"]
maintainer:
  name: "Tilion"
  type: "company"
  url: "https://tilion.com"
links:
  official_site: "https://tilion.com"
  documentation: null
  repository: null
  changelog: null
  pricing: "https://tilion.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Subscription credit plans: monthly credit equals the plan price, never expires, and pays for browser time/proxy/egress at rates identical on every plan."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "$0/month; 3 browsers at once, $5 one-time signup credit, unlimited actions/CAPTCHA solves, datacenter+premium proxy."
    - name: "Developer"
      price_usd_month: 40
      summary: "$40/month; 20 browsers at once, $40 credit every month, unlimited actions/CAPTCHA solves, datacenter/premium/your-own proxy."
    - name: "Team"
      price_usd_month: 400
      summary: "$400/month; 200 browsers at once, $400 credit every month, priority support."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom; any number of browsers, terms/support/limits set with Tilion."
platforms: ["cloud"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted browser fleets roll continuously; usage rates per pricing page: browser time $0.03/hour, premium proxy $5/GB, datacenter egress $0.10/GB, own proxy $0.20/GB."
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
    - statement: "Your agent needs many concurrent real browsers with proxy choice (datacenter, premium, or your own) and CAPTCHA solving included, not metered per action."
      evidence_ids: ["ev-001"]
    - statement: "You are shipping an agent product and want predictable monthly credit (Developer $40 / Team $400) that never expires."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "Workloads are a handful of occasional page fetches where a scraping API or local browser suffices."
      evidence_ids: ["ev-001"]
    - statement: "Targets/accounts are so sensitive that vendor-run browsers must never touch them, regardless of proxy choice."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "Concurrent managed browser fleets with included actions/CAPTCHA solves and non-expiring credit, traded against credit burn on browser time ($0.03/h) plus proxy/egress GB rates."
      evidence_ids: ["ev-002"]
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
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["cloud_browser_sessions", "proxy_credentials_if_byo"]
  trust_notes: "Agent browsers browse as your automation: use your-own-proxy/credential hygiene, scope target sites/accounts, and never enter production credentials into cloud browsers you do not control; credit never expires but concurrency caps still bind."
evidence:
  - id: "ev-001"
    claim: "Official Tilion pricing page describes cloud browsers for agents with concurrent-browser plans, unlimited actions and CAPTCHA solves, and datacenter/premium/your-own proxy options paid from credit."
    source_url: "https://tilion.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing lists Free $0 (3 browsers, $5 signup credit), Developer $40/month (20 browsers), Team $400/month (200 browsers), and Enterprise custom."
    source_url: "https://tilion.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official YC page lists Tilion (per triage verification, 2026-12-12)."
    source_url: "https://www.ycombinator.com/companies/tilion"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: relationship works_with tech:agent-relay for tech:tilion: co-members of collection yc-agent-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-startups).'
    source_url: https://toolchain.run/collections#yc-agent-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:agentmail for tech:tilion: co-members of collection yc-agent-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-startups).'
    source_url: https://toolchain.run/collections#yc-agent-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:agentweb for tech:tilion: co-members of collection yc-agent-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-startups).'
    source_url: https://toolchain.run/collections#yc-agent-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:antinuous for tech:tilion: co-members of collection yc-agent-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-startups).'
    source_url: https://toolchain.run/collections#yc-agent-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: registry draft applied to tech:tilion: license.spdx (source: https://tilion.com/pricing).'
    source_url: https://tilion.com/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact browser-control API/SDK surface (CDP, Playwright, proprietary) was not pinned here; check official docs before building fleets on it."
  - "Hosted service license identifier recorded as unknown per record policy."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["cloud browser fleets", "proxy options (datacenter/premium/BYO)"]
  auth_methods: ["account_login"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "Free: 3 browsers at once, $5 one-time credit, unlimited actions/CAPTCHA solves (per pricing page)."
  data_portability: "Browser sessions are ephemeral vendor capacity; durable product state should live in your own systems, not in Tilion browsers."
---

# Tilion

## Overview
Tilion sells cloud browser capacity for AI agents in concurrent-fleet tiers: 3 browsers free, 20 on Developer, 200 on Team, unlimited by contract on Enterprise. Actions and CAPTCHA solves are unlimited on every plan; you pay from monthly credit (equal to the plan price, never expiring) for browser time and proxy/egress at published rates. Proxy choice spans datacenter, premium, and your own proxy.

## When to use
- Your agent needs many concurrent real browsers with proxy choice (datacenter, premium, or your own) and CAPTCHA solving included, not metered per action.
- You are shipping an agent product and want predictable monthly credit (Developer $40 / Team $400) that never expires.

## When to avoid
- Workloads are a handful of occasional page fetches where a scraping API or local browser suffices.
- Targets/accounts are so sensitive that vendor-run browsers must never touch them, regardless of proxy choice.

## Installation and setup
Sign up (every account gets $5 free credit, no card) and scale concurrency by plan; the pricing page's entry points are Get started / Book a call.

## Configuration and usage
Pick concurrency and proxy mix per workload: datacenter egress $0.10/GB, your-own proxy $0.20/GB, premium proxy $5/GB, browser time $0.03/hour — same rates on every plan, paid from credit.

## Limitations and trade-offs
- Credit burn is the budget: at $0.03/browser-hour plus proxy GB rates, long-running fleets consume Developer/Team monthly credit quickly.
- Free tier is a 3-browser trial with a one-time $5 credit, not a production allowance.
- Enterprise limits/support are negotiated, so no self-serve price exists above Team.

## Security and trust
- Cloud browsers execute agent actions remotely: keep credentials out of sessions where possible, use your-own proxy where egress identity matters, and rotate any secrets used.
- Unlimited CAPTCHA solving is a capability statement, not a compliance guarantee; respect target sites' terms for your use cases.

## Version notes
- The hosted service is `unversioned` here; no pinned stable version is recorded.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official site describes the product as summarized in Overview | tilion.com/pricing | 2026-12-12 |
| `ev-002` | Official pricing tiers/rates as summarized in pricing above | tilion.com/pricing | 2026-12-12 |
| `ev-003` | YC listing for Tilion (per triage verification) | ycombinator.com/companies/tilion | 2026-12-12 |

**Unknowns:** Exact browser-control API/SDK surface (CDP, Playwright, proprietary) was not pinned here; check official docs before building fleets on it. Hosted service license identifier recorded as unknown per record policy.
