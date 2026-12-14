---
schema_version: "2.0.0"
id: "tech:hoplite"
record_revision: 1
kind: "cloud_service"
name: "Hoplite"
aliases: []
summary: "Hosted multiplayer coding-agent platform that runs agents in cloud sandboxes on your repositories, streams work to the team, and returns reviewable pull requests."
primary_category: "agent-ecosystem"
subcategory: "agent-frameworks"
tags: ["managed-saas", "free-tier", "api-first", "coding-agent", "sandbox", "y-combinator"]
maintainer:
  name: "Hoplite"
  type: "company"
  url: "https://hoplite.sh"
links:
  official_site: "https://hoplite.sh"
  documentation: "https://hoplite.sh/docs"
  repository: null
  changelog: "https://hoplite.sh/changelog"
  pricing: "https://hoplite.sh/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Per-seat plans with included monthly model/sandbox usage per seat; prepaid credits at US$1 per credit beyond included usage, no automatic charges."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "$0 forever; 5 agents at once, 2 vCPU/8 GiB sandboxes, every model with nothing charged, daily usage limit applies."
    - name: "Team"
      price_usd_month: 60
      summary: "$60 per seat/month billed monthly ($50 per seat/month billed yearly at $600/seat); 150 agents at once per seat, 16 vCPU/64 GiB sandboxes, 100 automations."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom annual agreement; custom sandbox capacity, private networking, contractual support SLAs, Google plus SAML SSO."
platforms: ["browser", "cloud", "macos", "linux", "windows"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted platform rolls continuously; no pinned service version is recorded here."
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
    - statement: "You want several coding agents running at once on your repos in cloud sandboxes, with threads shared across the team instead of one developer's local agent."
      evidence_ids: ["ev-001"]
    - statement: "You want agents reachable from Slack, Linear, automations, or a platform API, not only from a terminal on one machine."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "You require agents to run entirely on your own machines with no vendor cloud sandbox handling repository code."
      evidence_ids: ["ev-001"]
    - statement: "You only need a single local coding agent with no team sharing, automations, or concurrent runs."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "Concurrent cloud agents, shared multiplayer threads, and sandboxes up to 16 vCPU/64 GiB on Team, traded against per-seat pricing plus prepaid usage credits beyond included usage."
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
  permissions_required: ["repository_access", "github_token", "outbound_https"]
  trust_notes: "Agents run in Hoplite cloud sandboxes on your repositories and open pull requests for review; use branch protections and reviews as usual, connect only repositories agents should touch, and note prepaid credits are never charged automatically per the pricing page."
evidence:
  - id: "ev-001"
    claim: "Official Hoplite site describes multiplayer coding agents in cloud sandboxes, a Slack agent, automations, PR auto-fix, a platform API, and a CLI."
    source_url: "https://hoplite.sh"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing lists Free at $0, Team at $60 per seat/month ($50 billed yearly), and Enterprise custom, with prepaid usage credits beyond included usage."
    source_url: "https://hoplite.sh/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official YC page lists Hoplite (per triage verification, 2026-12-12)."
    source_url: "https://www.ycombinator.com/companies/hoplite"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: relationship works_with tech:agent-relay for tech:hoplite: co-members of collection yc-agent-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-startups).'
    source_url: https://toolchain.run/collections#yc-agent-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:agentmail for tech:hoplite: co-members of collection yc-agent-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-startups).'
    source_url: https://toolchain.run/collections#yc-agent-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:agentweb for tech:hoplite: co-members of collection yc-agent-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-startups).'
    source_url: https://toolchain.run/collections#yc-agent-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:antinuous for tech:hoplite: co-members of collection yc-agent-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-startups).'
    source_url: https://toolchain.run/collections#yc-agent-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: registry draft applied to tech:hoplite: license.spdx (source: https://hoplite.sh/pricing).'
    source_url: https://hoplite.sh/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact Platform API auth scopes and sandbox networking controls were not pinned here; check official docs before connecting production repositories."
  - "Hosted service license identifier recorded as unknown per record policy."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["Platform API", "CLI", "web and mobile apps", "Slack agent"]
  auth_methods: ["google_oauth", "saml_sso"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "Free forever: 5 agents at once, 2 vCPU/8 GiB sandboxes, monthly included usage with a daily limit (per pricing page)."
  data_portability: "Work lands as GitHub pull requests on your own branches; threads, automations, skills, and billing/credit state are Hoplite-managed."
---

# Hoplite

## Overview
Hoplite is a hosted coding-agent platform: agents clone your repositories onto their own branches in cloud sandboxes, work in shared multiplayer threads, and open pull requests after testing their work. It adds a Slack agent, scheduled automations, PR auto-fix for review comments and failing checks, and a platform API for embedding agents in your own product. A CLI and desktop/mobile apps steer threads outside the browser.

## When to use
- You want several coding agents running at once on your repos in cloud sandboxes, with threads shared across the team instead of one developer's local agent.
- You want agents reachable from Slack, Linear, automations, or a platform API, not only from a terminal on one machine.

## When to avoid
- You require agents to run entirely on your own machines with no vendor cloud sandbox handling repository code.
- You only need a single local coding agent with no team sharing, automations, or concurrent runs.

## Installation and setup
Create a Hoplite account and connect a repository; the pricing page offers a free plan to start, then per-seat Team for more included usage. The docs include a quickstart and a CLI reference for terminal steering.

## Configuration and usage
Import your existing setup (skills and MCP servers from other tools), or assign work from Linear/Slack. Runs draw on monthly included usage per seat; beyond that, prepaid credits are used, connected model subscriptions or provider keys are not, and spend limits can cap any thread.

## Limitations and trade-offs
- Team is priced per seat ($60/mo monthly, $50/yr-equivalent billed yearly); agents/sandboxes beyond included usage draw prepaid credits at per-model token and per-size sandbox rates.
- Free plan limits (5 concurrent agents, daily usage limit, 2 vCPU/8 GiB sandboxes) suit trials, not sustained team workloads.
- Platform API access is listed as 'on request' on Team, and private networking is Enterprise-only.

## Security and trust
- Agents work in cloud sandboxes and return pull requests; keep your normal branch protections, required reviews, and CI gates on target repositories.
- Free/Team sign-on is Google; SAML SSO, private networking, retention controls, and audit log are Enterprise-tier items per the plan comparison.

## Version notes
- The hosted service is `unversioned` here; no pinned stable version is recorded.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official site describes the product as summarized in Overview | hoplite.sh | 2026-12-12 |
| `ev-002` | Official pricing tiers/rates as summarized in pricing above | hoplite.sh/pricing | 2026-12-12 |
| `ev-003` | YC listing for Hoplite (per triage verification) | ycombinator.com/companies/hoplite | 2026-12-12 |

**Unknowns:** Exact Platform API auth scopes and sandbox networking controls were not pinned here; check official docs before connecting production repositories. Hosted service license identifier recorded as unknown per record policy.
