---
schema_version: "2.0.0"
id: tech:relevance-ai
record_revision: 2
kind: cloud_service
name: Relevance AI
aliases: []
summary: "Low/no-code hosted platform for building and deploying AI agents and multi-agent workforces with tools, knowledge, and human approval workflows."
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags: [managed-saas, multi-agent, api-first, workflows, rag]
maintainer:
  name: Relevance AI
  type: company
  url: https://relevanceai.com
external_ids: {}
links:
  official_site: https://relevanceai.com
  documentation: https://relevanceai.com/docs/get-started/introduction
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
  summary: "Official pricing page lists an Enterprise plan (unlimited agents & tools, unlimited users & projects, SSO/RBAC) and FAQ directs visitors to talk to sales; no amounts in highlights."
  status: verified
  tiers:
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; contact sales. Includes unlimited agents, tools, users, projects, and workforces, plus 2,000+ integrations.
platforms: [cloud]
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Hosted Relevance AI agent platform; exact pricing, limits, and regions were not pinned here."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
  - statement: Non-engineering teams need to build and deploy AI agents or multi-agent workforces without writing agent code.
    evidence_ids: ["ev-002"]
  - statement: You want hosted agents with built-in tools, knowledge/RAG sources, and human approval workflows.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You need a code-first agent framework you embed and operate in your own codebase.
    evidence_ids: ["ev-002"]
  - statement: Agents and their data must run entirely on infrastructure you operate; Relevance AI is vendor-hosted.
    evidence_ids: ["ev-001"]
  tradeoffs:
  - statement: No-code agent building and deployment in minutes, at the cost of vendor hosting, platform pricing, and no-code-builder constraints not pinned here.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:composio
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both connect agents to external tools; Relevance AI is a hosted no-code agent and workforce platform, Composio is an SDK and integration layer for code-built agents.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: tech:vapi
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both are hosted agent platforms; Relevance AI targets general text/task workforces, Vapi targets realtime voice agents over telephony.
  status: conditional
  evidence_ids: ["ev-001"]
- target_id: "tech:langgraph"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both build AI agents and multi-agent workflows, Relevance AI as a hosted no-code platform and LangGraph as a code-first graph framework."
  status: "conditional"
  evidence_ids: ["ev-002"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [relevance_ai_account, outbound_https]
  trust_notes: "Agents act with connected tools and knowledge sources; scope integrations least-privilege, enable human approvals for consequential actions, and review what data you sync into the platform."
evidence:
- id: ev-001
  claim: Official Relevance AI site presents AI factories and specialist agents for GTM and revenue teams.
  source_url: https://relevanceai.com
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Relevance AI documentation describes a low/no-code platform to build AI agents and multi-agent teams with tools, knowledge, workforces, and approval workflows.
  source_url: https://relevanceai.com/docs/get-started/introduction
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Official pricing page lists an Enterprise plan (unlimited agents & tools, unlimited users & projects, SSO/RBAC) and FAQ directs visitors to talk to sales; no amounts in highlights. (accessed 2026-12-12)."
  source_url: https://relevanceai.com/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- Exact pricing, plan limits, regions, and API auth methods were not pinned here.
- Exact latest stable version was not pinned during this verification; the hosted platform is unversioned in the checked docs.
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

# Relevance AI

## Overview
Relevance AI is a low/no-code hosted platform for building AI agents and multi-agent teams ("workforces") that autonomously complete tasks. Builders describe goals or use templates, give agents tools and connected knowledge sources, link specialists into workforces on a visual canvas, and deploy with escalations and human approval workflows.

This record pins the hosted Relevance AI platform. Code-first agent frameworks are the alternative when you need agents embedded in your own codebase and infrastructure.

## When to use
- Non-engineering teams need to build and deploy AI agents or multi-agent workforces without writing agent code.
- You want hosted agents with built-in tools, knowledge/RAG sources, and human approval workflows.

## When to avoid
- You need a code-first agent framework you embed and operate in your own codebase.
- Agents and their data must run entirely on infrastructure you operate; Relevance AI is vendor-hosted.

## Installation and setup
No local server to run: create a Relevance AI account, build or clone an agent, connect tools and knowledge, and deploy from the platform dashboard:

```bash
Sign up at relevanceai.com and build your first agent in the dashboard
```

## Configuration and usage
Configure each agent's instructions, tools, and knowledge sources, then compose agents into a workforce with handoffs and approval steps per the official docs:

```text
Invent or clone an agent -> add tools -> add knowledge -> connect workforce -> set approvals -> deploy
```

## Limitations and trade-offs
- Vendor-hosted platform: pricing, limits, regions, and exact API auth methods were not pinned here, and self-hosting is not claimed.
- No-code builders trade speed for customisability limits compared with code-first frameworks.

## Security and trust
- Agents act with connected tools and knowledge sources; scope integrations least-privilege, enable human approvals for consequential actions, and review what data you sync into the platform.

## Version notes
Recorded with `latest_stable: null`: Relevance AI operates this as a hosted, unversioned service, so no stable version is invented.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Relevance AI site presents AI factories and specialist agen | Official primary source | 2026-12-11 |
| `ev-002` | Official Relevance AI documentation describes a low/no-code platform | Official primary source | 2026-12-11 |

**Unknowns:** Exact pricing, plan limits, regions, and API auth methods were not pinned here.
