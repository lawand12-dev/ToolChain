---
schema_version: "2.0.0"
id: "tech:glean"
record_revision: 2
kind: "cloud_service"
name: "Glean"
aliases: ["Glean Technologies"]
summary: "Enterprise AI platform connecting company knowledge across work apps for permission-aware search, chat, and agents."
primary_category: "agent-ecosystem"
subcategory: "agent-memory-context"
tags: ["managed-saas", "rag", "full-text-search", "api-first"]
maintainer:
  name: "Glean Technologies, Inc."
  type: "company"
  url: "https://www.glean.com"
links:
  official_site: "https://www.glean.com"
  documentation: "https://docs.glean.com"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "enterprise"
  summary: "Enterprise platform sold via demo/sales engagement; no public pricing tiers were published on the official pages checked."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Enterprise Flex Seats
      price_usd_month: null
      summary: Licensed per user per month; includes a pooled FlexCredits allowance and up to 100 Basic and Standard Assistant queries per user per week.
    - name: Glean Developer Tools
      price_usd_month: null
      summary: Licensed on a usage basis; Client API usage consumes FlexCredits, while Platform & Admin APIs and Data Indexing & Tools APIs are unlimited.
platforms: ["cloud", "browser"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted enterprise platform rolls continuously."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "An enterprise needs permission-aware AI search/chat/agents over existing work apps (Slack, Drive, Jira, Confluence, SharePoint, GitHub) without building connectors."
      evidence_ids: ["ev-001", "ev-002"]
    - statement: "You need compliant, governed enterprise context with citations and observability across teams."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "You need a self-hosted memory library embedded in your own app rather than a hosted enterprise platform."
      evidence_ids: ["ev-001"]
    - statement: "You need published per-seat prices before a sales/demo cycle; Glean publishes none on the pages checked."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "Pre-connected enterprise context and governance, traded against enterprise SaaS cost and vendor-specific connectors, permissions, and APIs."
      evidence_ids: ["ev-001", "ev-002", "ev-003"]
relationships:
  - target_id: "tech:mem0"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both ground LLM apps in retrieved context; Glean is a hosted enterprise knowledge platform, Mem0 is an embeddable memory library you operate providers for."
    status: "conditional"
    evidence_ids: ["ev-001", "ev-002"]
  - target_id: "tech:confluence"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Glean indexes enterprise knowledge sources such as Confluence as connected content for search and agents."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:notion"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Glean indexes enterprise knowledge sources such as Notion workspaces as connected content for search and agents."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["oauth2_or_api_token", "enterprise_app_connectors", "outbound_https"]
  trust_notes: "Connectors ingest enterprise data under source permissions: scope OAuth/tokens per app, honour permission-aware retrieval, and review Glean Protect/trust documentation before connecting regulated sources."
evidence:
  - id: "ev-001"
    claim: "Official site describes Glean as an enterprise AI platform connected to enterprise data for search, assistant, and agents, with permission-aware access, observability, and SOC 2 Type II / ISO certifications listed."
    source_url: "https://www.glean.com"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official docs hub covers connectors to work apps, agents, MCP servers, admin setup, and security/architecture for enterprise deployments."
    source_url: "https://docs.glean.com"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Developer docs offer Platform/Client/Indexing APIs and SDKs (Python, TypeScript, Go, Java); OAuth is preferred per-user, with Glean-issued tokens where no OAuth path exists."
    source_url: "https://developers.glean.com"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Official Glean Terms of Service govern use of the Glean enterprise AI platform."
    source_url: "https://www.glean.com/terms"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:glean: pricing.tiers (source: https://docs.glean.com/glean-enterprise-flex-pricing).'
    source_url: https://docs.glean.com/glean-enterprise-flex-pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Public pricing tiers and per-seat prices were not published on the official pages checked; pricing is demo/sales-led."
  - "Exact SLA, data-retention, and region terms were not pinned here; check the trust portal and contract."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST APIs", "SDKs"]
  auth_methods: ["oauth2", "api_token"]
  regions_summary: null
  compliance_certifications: ["SOC 2 Type II", "ISO 27001", "ISO 42001", "HIPAA", "GDPR"]
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Indexed enterprise content and agent definitions are vendor-hosted; export/rebuild connectors and permissions elsewhere if migrating."
---

# Glean

## Overview
Glean is a hosted enterprise AI platform that connects to a company's existing work apps and data sources, then provides permission-aware search, chat/assistant answers with citations, and agents over that unified enterprise context. It is sold to enterprises via demo and sales engagement, not as a self-hosted library.

## When to use
- An enterprise needs permission-aware AI search/chat/agents over existing work apps (Slack, Drive, Jira, Confluence, SharePoint, GitHub) without building connectors.
- You need compliant, governed enterprise context with citations and observability across teams.

## When to avoid
- You need a self-hosted memory library embedded in your own app rather than a hosted enterprise platform.
- You need published per-seat prices before a sales/demo cycle; Glean publishes none on the pages checked.

## Installation and setup
There is no self-hosted install: provision a Glean workspace via the sales/demo flow, connect your apps via official connectors, and grant connector/OAuth permissions per source system. Developers then use the API clients from the developer docs.

## Configuration and usage
```python
# pip install glean-api-client (per developers.glean.com)
import os
from glean.api_client import Glean

with Glean(
    api_token=os.environ["GLEAN_API_TOKEN"],
    server_url=os.environ["GLEAN_SERVER_URL"],
) as glean:
    results = glean.client.search.query(query="quarterly planning", page_size=10)
    for r in results.results:
        print(r.title, r.url)
```

## Limitations and trade-offs
- Pre-connected enterprise context and governance, traded against enterprise SaaS cost and vendor-specific connectors, permissions, and APIs.
- Official site claims a 99.9%+ uptime marketing figure for core services; the contractual SLA was not pinned here.

## Security and trust
- Connectors ingest enterprise data under source permissions: scope OAuth/tokens per app, honour permission-aware retrieval, and review Glean Protect/trust documentation before connecting regulated sources.
- The official homepage lists SOC 2 Type II, ISO 27001, ISO 42001, HIPAA readiness, and GDPR; verify scope in the trust portal/contract.

## Version notes
- The hosted platform is `unversioned` here; developer APIs/SDKs roll independently and some Platform API surfaces are marked beta in the developer docs.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Enterprise AI platform, permission-aware, certifications listed | glean.com | 2026-12-12 |
| `ev-002` | Docs for connectors, agents, MCP, admin, security | docs.glean.com | 2026-12-12 |
| `ev-003` | Platform/Client/Indexing APIs, SDKs, OAuth or issued tokens | developers.glean.com | 2026-12-12 |

**Unknowns:** Public pricing tiers/per-seat prices, exact SLA, data-retention, and region terms were not pinned here.
