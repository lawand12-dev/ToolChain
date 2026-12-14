---
schema_version: "2.0.0"
id: tech:multion
record_revision: 1
kind: cloud_service
name: MultiOn
aliases: []
summary: "Cloud browser-agent platform that lets AI agents autonomously browse and act on websites from natural-language commands through an API."
primary_category: agent-ecosystem
subcategory: agent-browsers
tags: [managed-saas, browser-automation, api-first, llm]
maintainer:
  name: MultiOn
  type: company
  url: https://www.multion.ai
external_ids: {}
links:
  official_site: https://www.multion.ai
  documentation: https://docs.multion.ai
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "enterprise"
  summary: "Official site now redirects to The AGI Company platform page (enterprise proofs of value); its pricing URL returns 404 and no public prices were shown in highlights."
  status: verified
platforms: [cloud]
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Hosted MultiOn Agent API; official docs describe Agent V1 Beta, and exact pricing and limits were not pinned here."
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
  - statement: Your agent needs autonomous web browsing and multi-step actions on websites from natural-language commands.
    evidence_ids: ["ev-001", "ev-002"]
  - statement: You want hosted remote browser sessions with proxy support, or a local browser extension mode, behind one API.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You need deterministic scripted browser automation you control step by step rather than an autonomous agent.
    evidence_ids: ["ev-002"]
  - statement: Browsing must stay entirely on infrastructure you operate with no vendor-hosted agent in the loop.
    evidence_ids: ["ev-001"]
  tradeoffs:
  - statement: Autonomous browsing with remote sessions and proxies, at the cost of vendor control, API-key access, and beta-stage agent behaviour not pinned here.
    evidence_ids: ["ev-001"]
relationships:
- target_id: tech:browserbase
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both host browsers for agents; MultiOn runs autonomous natural-language browsing tasks, Browserbase rents raw hosted Chromium sessions to your own automation code.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: tech:browser-use
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both give LLM agents a browser to act on goals; MultiOn is a hosted API platform, Browser Use is an open-source Python library you run yourself.
  status: conditional
  evidence_ids: ["ev-001"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [multion_api_key, outbound_https]
  trust_notes: "Hosted agent sessions can observe pages and submitted data; use scoped API keys, keep secrets out of browsing tasks, and review screenshots and session output."
evidence:
- id: ev-001
  claim: Official MultiOn documentation describes MultiOn as the Motor Cortex layer for AI, enabling autonomous actions on the web using natural language commands.
  source_url: https://docs.multion.ai/welcome
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official MultiOn Browse API documentation describes POST /v1/web/browse with X_MULTION_API_KEY auth, cloud or local extension sessions, and multi-step CONTINUE execution.
  source_url: https://docs.multion.ai/api-reference/autonomous-api-reference/browse
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Official site now redirects to The AGI Company platform page (enterprise proofs of value); its pricing URL returns 404 and no public prices were shown in highlights. (accessed 2026-12-12)."
  source_url: https://www.multion.ai/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- Exact pricing, plan limits, concurrency, and regions were not pinned here.
- Agent V1 Beta behaviour, success rates, and session retention were not pinned beyond official documentation references.
spec:
  service_model: saas_api
  self_hostable: false
  api_styles: [rest_http, sdk]
  auth_methods: [api_key]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: null
---

# MultiOn

## Overview
MultiOn is a browser-agent platform that lets AI agents autonomously browse and act on the web from natural-language commands. Its Agent API runs multi-step browsing tasks in secure remote sessions (with native proxy support) or through a local Chrome extension, returning results such as messages, screenshots, and session status.

This record pins the hosted MultiOn Agent API. Official docs describe Agent V1 Beta, so behaviour and limits should be rechecked against current docs before production use.

## When to use
- Your agent needs autonomous web browsing and multi-step actions on websites from natural-language commands.
- You want hosted remote browser sessions with proxy support, or a local browser extension mode, behind one API.

## When to avoid
- You need deterministic scripted browser automation you control step by step rather than an autonomous agent.
- Browsing must stay entirely on infrastructure you operate with no vendor-hosted agent in the loop.

## Installation and setup
No local server to run: create a MultiOn account, expose its API key to your application through environment configuration, and call the Browse API:

```bash
export X_MULTION_API_KEY=...  # set from your MultiOn account, never committed
```

## Configuration and usage
Send a natural-language command and optional starting URL; continue the session while the agent returns `CONTINUE`:

```json
{
  "cmd": "Find the top post on Hackernews.",
  "url": "https://news.ycombinator.com/"
}
```

## Limitations and trade-offs
- Vendor-hosted service: pricing, session limits, and regions were not pinned here, and self-hosting is not claimed.
- Autonomous agents can take wrong actions on live sites; constrain tasks, steps, and credentials, and verify outcomes.

## Security and trust
- Hosted agent sessions can observe pages and submitted data; use scoped API keys, keep secrets out of browsing tasks, and review screenshots and session output.

## Version notes
Recorded with `latest_stable: null`: MultiOn is a hosted, unversioned service (docs describe Agent V1 Beta), so no stable version is invented.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official MultiOn documentation describes MultiOn as the Motor Cortex | Official primary source | 2026-12-11 |
| `ev-002` | Official MultiOn Browse API documentation describes POST /v1/web/brow | Official primary source | 2026-12-11 |

**Unknowns:** Exact pricing, plan limits, concurrency, and regions were not pinned here.
