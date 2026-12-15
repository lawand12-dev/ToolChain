---
schema_version: "2.0.0"
id: tech:honcho
record_revision: 2
kind: cloud_service
name: Honcho
aliases: []
summary: "Memory infrastructure for stateful agents that stores messages and events, reasons in the background, and serves peer representations and session context over time."
primary_category: agent-ecosystem
subcategory: agent-memory-context
tags: [open-source, managed-saas, self-hosted, memory, api-first, python, typescript]
maintainer:
  name: Plastic Labs
  type: company
  url: https://honcho.dev
external_ids:
  github_repo: plastic-labs/honcho
links:
  official_site: https://honcho.dev
  documentation: https://honcho.dev/docs/v3/documentation/features/chat
  repository: https://github.com/plastic-labs/honcho
  changelog: https://github.com/plastic-labs/honcho/releases
  pricing: https://honcho.app/pricing
  security_advisories: null
license:
  spdx: AGPL-3.0-only
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Hosted memory API billed per query ($0.001-$0.50 USD range shown) with $5 starting credits; self-hosting the AGPL-3.0 repo is the free alternative."
  status: unknown
  evidence_ids: ["ev-002","ev-003","ev-004"]
  tiers:
    - name: Usage-based
      price_usd_month: null
      summary: No fixed monthly price; per-query reasoning charges shown at $0.001, $0.05, $0.10 and $0.50 USD tiers on honcho.dev.
platforms: [cloud, linux, macos, windows]
languages: [Python, TypeScript]
software_status:
  state: active
  replaced_by: null
  note: "Managed service at api.honcho.dev plus a self-hostable FastAPI server; a local stack runs via the honcho CLI (honcho start)."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: 3.8.0
  lts: null
  tracked_majors: [{"major": "3", "status": "current", "released_at": null}]
fit:
  use_when:
  - statement: Your agents need peer representations of users, agents, and groups that are reasoned about in the background as conversations evolve.
    evidence_ids: ["ev-002"]
  - statement: You want managed memory now with the option to self-host the open-source server or run a local stack.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You only need raw chat history or chunk retrieval with no background reasoning over stored messages.
    evidence_ids: ["ev-002"]
  - statement: AGPL-3.0 copyleft obligations for a modified network service are incompatible with your distribution model.
    evidence_ids: ["ev-001"]
  tradeoffs:
  - statement: Reasoning-first peer memory and a self-hostable AGPL server, balanced against background-queue processing and unverified hosted pricing.
    evidence_ids: ["ev-001", "ev-002"]
relationships:
- target_id: tech:mem0
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both give agents persistent memory; Honcho is a reasoned peer-representation service (managed or self-hosted), Mem0 is an embeddable extraction library.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: tech:supermemory
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both provide managed agent memory with user profiles; Honcho models peers with background reasoning and AGPL self-hosting, Supermemory meters closed-engine credits.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "tech:letta"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both provide persistent memory for stateful agents, with Honcho reasoning over stored events into peer representations and Letta providing agent memory blocks."
  status: "conditional"
  evidence_ids: ["ev-002"]
security:
  execution_model: mixed
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [honcho_api_key, llm_provider_api_keys, outbound_https]
  trust_notes: "Stored messages and derived peer representations can contain personal data; scope API keys per workspace, honour deletion requests, and review AGPL obligations before modifying and offering the server."
evidence:
- id: ev-001
  claim: plastic-labs/honcho LICENSE is the GNU Affero General Public License version 3 (AGPL-3.0-only).
  source_url: https://raw.githubusercontent.com/plastic-labs/honcho/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-002
  claim: Honcho README describes memory infrastructure for stateful agents, usable managed at api.honcho.dev, via a local honcho start stack, or self-hosted as a FastAPI server.
  source_url: https://github.com/plastic-labs/honcho/blob/main/README.md
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-003
  claim: Official Honcho site at honcho.dev presents Honcho as open-source AI memory for agents; honcho.app pricing returned no readable prices during verification.
  source_url: https://honcho.dev
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-004
  claim: 'Staging draft evidence: pricing model set to usage_based from official pricing page (source: https://honcho.dev/). Honcho homepage pricing section lists per-query reasoning prices from $0.001 to $0.50 USD and states every new account starts with $5 in free…'
  source_url: https://honcho.dev/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-14'
unknowns:
- Managed Honcho pricing, free-tier limits, and retention terms were not pinned; the pricing page is script-rendered and returned no readable prices.
- Hosted service versioning and SLAs were not pinned; the open-source server releases separately from the managed service.
spec:
  service_model: saas_api
  self_hostable: true
  api_styles: [rest_http, sdk]
  auth_methods: [api_key]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: null
---

# Honcho

## Overview
Honcho is memory infrastructure for building stateful agents. Applications store messages and events in sessions; Honcho reasons over them in the background and maintains per-peer representations of users, agents, groups, and projects, which agents query as context, search results, or natural-language answers. It runs as a managed service, a local stack via the `honcho` CLI, or a self-hosted FastAPI server under AGPL-3.0.

## When to use
- Your agents need peer representations of users, agents, and groups that are reasoned about in the background as conversations evolve.
- You want managed memory now with the option to self-host the open-source server or run a local stack.

## When to avoid
- You only need raw chat history or chunk retrieval with no background reasoning over stored messages.
- AGPL-3.0 copyleft obligations for a modified network service are incompatible with your distribution model.

## Installation and setup
Use the managed service with an API key from app.honcho.dev, or run the local/self-hosted stack and point an SDK at it:

```bash
# Managed: create an account at app.honcho.dev for an API key
# Local/self-hosted: install the CLI, then run the stack per the Honcho README
honcho start --setup
```

## Configuration and usage
Store messages on a session, let Honcho update peer representations, then query context before your next LLM call:

```text
HONCHO_API_KEY is set in the environment; store messages, then query peer/session context per Honcho docs
```

## Limitations and trade-offs
- Reasoning-first peer memory and a self-hostable AGPL server, balanced against background-queue processing and unverified hosted pricing.
- Peer representations are inferred, so agents still need correction and deletion paths for wrong or stale conclusions.

## Security and trust
- Stored messages and derived peer representations can contain personal data; scope API keys per workspace and honour deletion requests.
- Review AGPL-3.0 obligations before modifying the server and offering it over a network.

## Version notes
- The hosted service is `unversioned` here; the open-source server versions separately, so pin SDK/server versions from official releases when self-hosting.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | plastic-labs/honcho LICENSE is the GNU Affero General Public License version 3 (AGPL-3.0-only). | https://raw.githubusercontent.com/plastic-labs/honcho/main/LICENSE | 2026-12-12 |
| `ev-002` | Honcho README describes memory infrastructure for stateful agents, usable managed at api.honcho.dev, via a local honcho start stack, or self-hosted as a FastAPI server. | https://github.com/plastic-labs/honcho/blob/main/README.md | 2026-12-12 |
| `ev-003` | Official Honcho site at honcho.dev presents Honcho as open-source AI memory for agents; honcho.app pricing returned no readable prices during verification. | https://honcho.dev | 2026-12-12 |

**Unknowns:** Managed Honcho pricing, free-tier limits, and retention terms were not pinned; the pricing page is script-rendered and returned no readable prices. Hosted service versioning and SLAs were not pinned; the open-source server releases separately from the managed service.
