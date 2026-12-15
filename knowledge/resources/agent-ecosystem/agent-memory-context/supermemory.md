---
schema_version: "2.0.0"
id: tech:supermemory
record_revision: 2
kind: cloud_service
name: Supermemory
aliases: []
summary: "Managed memory and context layer for AI agents that learns from conversations, extracts facts, builds user profiles, and retrieves context on demand."
primary_category: agent-ecosystem
subcategory: agent-memory-context
tags: [managed-saas, memory, rag, api-first, llm-sdk, free-tier]
maintainer:
  name: Supermemory
  type: company
  url: https://supermemory.ai
external_ids:
  github_repo: supermemoryai/supermemory
links:
  official_site: https://supermemory.ai
  documentation: https://supermemory.ai/docs
  repository: https://github.com/supermemoryai/supermemory
  changelog: https://github.com/supermemoryai/supermemory/releases
  pricing: https://supermemory.ai/pricing
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: freemium
  summary: "Freemium usage-based memory API: Free $0 with $5 monthly credits, Pro $19/mo, Max $100/mo, Scale $399/mo; same per-unit rates on every plan."
  status: verified
  evidence_ids: ["ev-003"]
  tiers:
  - name: Free
    price_usd_month: 0
    summary: "$5 of monthly credits, 1 team seat, unlimited end users, full search and memory API"
  - name: Pro
    price_usd_month: 19
    summary: "$20 of monthly credits, 3 team seats, auto top-up with configurable limits"
  - name: Max
    price_usd_month: 100
    summary: "$130 of monthly credits, 6 team seats, Gmail connector"
  - name: Scale
    price_usd_month: 399
    summary: "$600 of monthly credits, unlimited team seats, advanced PDF extraction, self-hosted option"
platforms: [cloud, linux, macos, windows, browser]
languages: [TypeScript, Python]
software_status:
  state: active
  replaced_by: null
  note: "Hosted memory engine on credit-based plans; main GitHub repo is MIT and SDKs are Apache-2.0, but the memory engine itself is not open source per the pricing FAQ."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
  - statement: Your agents need managed memory that learns from conversations, extracts facts, and maintains user profiles without you operating extraction and retrieval.
    evidence_ids: ["ev-002"]
  - statement: You want one hosted API combining memory, hybrid search, and document ingestion/connectors for an AI product.
    evidence_ids: ["ev-002", "ev-003"]
  avoid_when:
  - statement: Conversation or document contents cannot leave your infrastructure for a hosted memory engine.
    evidence_ids: ["ev-003"]
  - statement: You need a fully open-source memory engine you can audit and modify, rather than a mostly closed hosted engine with MIT core tooling.
    evidence_ids: ["ev-003"]
  tradeoffs:
  - statement: Metered credits on every plan simplify billing, at the cost of vendor dependency and usage that must be monitored against monthly credit balances.
    evidence_ids: ["ev-003"]
relationships:
- target_id: tech:mem0
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both give agents persistent memory from conversations; Supermemory is a hosted memory engine, Mem0 is an embeddable library you operate providers for.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: tech:honcho
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both provide managed agent memory with profiles; Supermemory meters ingestion/search credits, Honcho reasons over peer representations and is AGPL self-hostable.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "tech:letta"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Supermemory and Letta both provide persistent memory for AI agents; Supermemory is a hosted memory API while Letta offers stateful agent infrastructure."
  status: "conditional"
  evidence_ids: ["ev-002"]
security:
  execution_model: mixed
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [supermemory_api_key, outbound_https, connected_workspace_data]
  trust_notes: "Stored memories and connected documents can contain personal data; scope API keys per application, honour deletion requests, and review what content connectors sync into the service."
evidence:
- id: ev-001
  claim: supermemoryai/supermemory core repository is licensed under MIT per its LICENSE file; the pricing FAQ states the memory engine itself is not open source.
  source_url: https://raw.githubusercontent.com/supermemoryai/supermemory/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-002
  claim: Supermemory README calls it the memory and context layer for AI that learns from conversations, extracts facts, builds user profiles, and handles contradictions.
  source_url: https://github.com/supermemoryai/supermemory/blob/main/README.md
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-003
  claim: Official pricing page lists Free $0 ($5 credits), Pro $19/mo ($20 credits), Max $100/mo ($130 credits), and Scale $399/mo ($600 credits), last updated September 30, 2026.
  source_url: https://supermemory.ai/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-004
  claim: Official Supermemory site presents memory and continual learning for AI agents as its product.
  source_url: https://supermemory.ai
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- Enterprise custom pricing, committed-spend terms, and air-gapped deployment conditions were not pinned here.
- Self-hosted Scale/Enterprise terms and data retention/deletion SLAs were not pinned here.
spec:
  service_model: saas_api
  self_hostable: true
  api_styles: [rest_http, sdk]
  auth_methods: [api_key]
  regions_summary: null
  compliance_certifications: ["SOC 2", "HIPAA", "GDPR"]
  sla_uptime: null
  free_tier_limits: "Free plan includes $5 of monthly credits, 1 team seat, and unlimited end users"
  data_portability: null
---

# Supermemory

## Overview
Supermemory is a hosted memory and context layer for AI agents. It learns from conversations, extracts facts, builds auto-maintained user profiles, handles updates and contradictions, and serves the right context at retrieval time, alongside hybrid search over documents and connectors. The SDKs and main GitHub repository are open source (MIT core, Apache-2.0 SDKs), but the memory engine itself runs in Supermemory's cloud and is not open source.

## When to use
- Your agents need managed memory that learns from conversations, extracts facts, and maintains user profiles without you operating extraction and retrieval.
- You want one hosted API combining memory, hybrid search, and document ingestion/connectors for an AI product.

## When to avoid
- Conversation or document contents cannot leave your infrastructure for a hosted memory engine.
- You need a fully open-source memory engine you can audit and modify, rather than a mostly closed hosted engine with MIT core tooling.

## Installation and setup
Create a Supermemory account to get API access on a credit-based plan, then install an official SDK (TypeScript or Python) per the docs:

```bash
npm install supermemory  # or the Python SDK per https://supermemory.ai/docs
```

## Configuration and usage
Store conversations or documents under a user/container, then search memory and profile context before answering:

```text
SUPERMEMORY_API_KEY is set in the environment; add content and search memory per Supermemory docs
```

## Limitations and trade-offs
- Metered credits on every plan simplify billing, at the cost of vendor dependency and usage that must be monitored against monthly credit balances.
- The engine is closed even though the core repo is MIT, so self-hosting is limited to the free local binary (up to 10,000 documents) or paid Scale/Enterprise deployments.

## Security and trust
- Stored memories and connected documents can contain personal data; scope API keys per application, honour deletion requests, and review what content connectors sync.
- The pricing page states SOC 2, HIPAA, and GDPR coverage on every plan; confirm DPA and retention terms for your deployment tier.

## Version notes
- The hosted engine is `unversioned` here; it rolls continuously on credit-based plans, so track the pricing page and docs rather than a pinned server version.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | supermemoryai/supermemory core repository is licensed under MIT per its LICENSE file; the pricing FAQ states the memory engine itself is not open source. | https://raw.githubusercontent.com/supermemoryai/supermemory/main/LICENSE | 2026-12-12 |
| `ev-002` | Supermemory README calls it the memory and context layer for AI that learns from conversations, extracts facts, builds user profiles, and handles contradictions. | https://github.com/supermemoryai/supermemory/blob/main/README.md | 2026-12-12 |
| `ev-003` | Official pricing page lists Free $0 ($5 credits), Pro $19/mo ($20 credits), Max $100/mo ($130 credits), and Scale $399/mo ($600 credits), last updated September 30, 2026. | https://supermemory.ai/pricing | 2026-12-12 |
| `ev-004` | Official Supermemory site presents memory and continual learning for AI agents as its product. | https://supermemory.ai | 2026-12-12 |

**Unknowns:** Enterprise custom pricing, committed-spend terms, and air-gapped deployment conditions were not pinned here. Self-hosted Scale/Enterprise terms and data retention/deletion SLAs were not pinned here.
