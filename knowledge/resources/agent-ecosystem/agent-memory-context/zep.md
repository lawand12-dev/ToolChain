---
schema_version: "2.0.0"
id: tech:zep
record_revision: 3
kind: cloud_service
name: Zep
aliases: []
summary: "Managed memory layer for AI agents that builds a temporal knowledge graph from conversations so agents recall users, facts, and context across sessions."
primary_category: agent-ecosystem
subcategory: agent-memory-context
tags: [managed-saas, api-first, graph-database, llm-sdk, rag]
maintainer:
  name: Zep
  type: company
  url: https://www.getzep.com
external_ids: {}
links:
  official_site: https://www.getzep.com
  documentation: https://help.getzep.com
  repository: https://github.com/getzep/zep-python
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Pricing: start free with 10,000 credits/month; Flex $125/month (50,000 credits) and Flex Plus $375/month (200,000 credits), Enterprise custom, per official pricing page."
  status: verified
  tiers:
    - name: Flex
      price_usd_month: 125
      summary: Billed monthly; credit-based, with 50,000 credits per month, then $25 per 10,000 credits. Auto-top-up at 20%; credits roll over for 30 days. Includes 600 requests per minute, 5 projects, 5 Context MCP Server seats, and 10 custom entity & ed
    - name: Flex Plus
      price_usd_month: 375
      summary: Billed monthly; credit-based, with 200,000 credits per month, then $75 per 40,000 credits. Auto-top-up at 20%; credits roll over for 60 days. Includes 1,000 requests per minute, 10 projects, 15 Context MCP Server seats, and 20 custom entity
    - name: Enterprise
      price_usd_month: null
      summary: Custom credits with negotiated rates; no fixed monthly price shown. Includes guaranteed rate limits with SLA, unlimited projects, custom Context MCP Server seats, and custom deployment options.
platforms: [cloud, linux, macos, windows]
languages: [Python, TypeScript]
software_status:
  state: active
  replaced_by: null
  note: "Hosted Zep memory service with SDKs; exact pricing, retention, and self-hosting terms were not pinned here."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
  - statement: Your agents need managed long-term memory built from conversations, with user context recalled across sessions.
    evidence_ids: ["ev-002"]
  - statement: You want a hosted temporal knowledge-graph memory layer instead of operating extraction, graph storage, and retrieval yourself.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: Conversation contents cannot leave your infrastructure for a hosted memory service.
    evidence_ids: ["ev-002"]
  - statement: You only need a simple in-process key-value or chat-history store with no extracted user context.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Managed graph memory removes infrastructure work, at the cost of vendor dependency, per-use pricing, and data-governance review not pinned here.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:letta
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both give agents persistent memory; Zep is a hosted memory layer service, Letta is a stateful agent framework and server managing memory tiers.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: mcp:memory
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both model memory as a graph; Zep builds a managed temporal graph from conversations, the Memory MCP server stores an explicit local knowledge graph.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: tech:mem0
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both provide a memory layer for AI agents built from conversations; Zep is a hosted memory-graph service while Mem0 is an embeddable library.
  status: conditional
  evidence_ids: ["ev-001"]
security:
  execution_model: mixed
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [zep_api_key_if_cloud, llm_provider_api_keys, outbound_https]
  trust_notes: "Stored memories can contain personal data; scope API keys per application, honour deletion requests, and review what conversation content is sent to the service."
evidence:
- id: ev-001
  claim: Official Zep site presents Zep as a memory layer for AI agents that builds user context from conversations.
  source_url: https://www.getzep.com
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Zep documentation describes adding messages and retrieving user context from Zep's memory graph.
  source_url: https://help.getzep.com
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Pricing: start free with 10,000 credits/month; Flex $125/month (50,000 credits) and Flex Plus $375/month (200,000 credits), Enterprise custom, per official pricing page. (accessed 2026-12-12)."
  source_url: https://www.getzep.com/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-004
  claim: 'Staging draft evidence: versions.scheme set to unversioned; no product version numbering found (source: https://help.getzep.com/changelog/2026/7/25). Zep platform changelog dated ''July 25, 2026'' feature/fix entries (''Filtered graph search returns more complet…'
  source_url: https://help.getzep.com/changelog/2026/7/25
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-14'
unknowns:
- Exact latest stable version was not pinned during this verification; check the official package or repository releases.
- Hosted pricing, data retention, and any self-hosting terms were not pinned here.
spec:
  service_model: saas_api
  self_hostable: false
  api_styles: [sdk, rest_http]
  auth_methods: [api_key]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: null
---

# Zep

## Overview
Zep is a managed memory layer for AI agents. Applications send conversation messages to Zep, which builds a temporal knowledge graph of users, facts, and relationships over time, and later returns relevant user context and facts for the agent to use in new sessions.

This record pins the hosted Zep memory service and its SDKs. Self-hosted agent memory, such as the memory tiers managed by Letta, and embeddable memory libraries you operate yourself are separate operating models.

## When to use
- Your agents need managed long-term memory built from conversations, with user context recalled across sessions.
- You want a hosted temporal knowledge-graph memory layer instead of operating extraction, graph storage, and retrieval yourself.

## When to avoid
- Conversation contents cannot leave your infrastructure for a hosted memory service.
- You only need a simple in-process key-value or chat-history store with no extracted user context.

## Installation and setup
Install the official Zep SDK for your language into the application environment, then configure its API key from environment config before your application runs:

```bash
pip install zep-cloud  # or the official TypeScript SDK per Zep docs
```

## Configuration and usage
Create or reference a user in Zep, add conversation messages as they happen, and retrieve the user's context before generating a response:

```text
ZEP_API_KEY is set in the environment; add messages and retrieve user context per Zep docs
```

## Limitations and trade-offs
- Hosted memory adds vendor dependency and data-governance review; pricing, retention, and self-hosting terms were not pinned here.
- Graph-extracted facts can be incomplete or wrong, so user-facing agents still need correction and deletion paths.

## Security and trust
- Stored memories can contain personal data; scope API keys per application, honour deletion requests, and review what conversation content is sent to the service.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Zep site presents Zep as a memory layer for AI agents that bu | Official primary source | 2026-12-11 |
| `ev-002` | Official Zep documentation describes adding messages and retrieving us | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
