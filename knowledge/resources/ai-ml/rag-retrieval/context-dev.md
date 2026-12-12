---
schema_version: 2.0.0
id: tech:context-dev
record_revision: 2
kind: cloud_service
name: context.dev
aliases:
  - context dot dev
  - contextdev
summary: Unified hosted web context API for AI agents and LLMs providing scraping, crawling, web search, brand intelligence, and structured Markdown/JSON output.
primary_category: ai-ml
subcategory: rag-retrieval
tags:
  - managed-saas
  - api-first
  - web-scraping
  - rag
  - free-tier
  - typescript
  - python
maintainer:
  name: context.dev
  type: company
  url: https://www.context.dev
external_ids:
  npm_package: context.dev
  purl: pkg:npm/context.dev
links:
  official_site: https://www.context.dev
  documentation: https://docs.context.dev
  repository: https://github.com/context-dot-dev
  changelog: https://docs.context.dev/changelog.md
  pricing: https://www.context.dev/pricing
  security_advisories: https://github.com/context-dot-dev/context-go-sdk/v2/security/advisories
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
    - ev-003
pricing:
  model: freemium
  summary: Hosted API with documented free credit tier and paid developer/scale/enterprise plans.
  status: verified
  evidence_ids:
    - ev-001
    - ev-005
  tiers:
    - name: Free
      price_usd_month: 0
      summary: 1,000 credits per month with no overage.
    - name: Developer
      price_usd_month: 20
      summary: 10,000 credits per month, overage $3.00 per 1,000 credits.
    - name: Pro
      price_usd_month: 90
      summary: 100,000 credits per month, overage $2.00 per 1,000 credits.
    - name: Growth
      price_usd_month: 300
      summary: 500,000 credits per month, overage $1.50 per 1,000 credits.
    - name: Scale
      price_usd_month: 500
      summary: 1,000,000 credits per month, overage $1.00 per 1,000 credits.
platforms:
  - linux
  - macos
  - windows
  - cloud
languages:
  - TypeScript
  - Python
  - Ruby
  - Go
  - PHP
software_status:
  state: active
  replaced_by: null
  note: Hosted-only API; open-source Apache-2.0 client SDKs.
verification:
  status: verified
  last_verified_at: '2026-12-12'
  review_interval_days: 90
versions:
  scheme: major_minor
  latest_stable: v1 API / v2 SDKs
  tracked_majors: [{"major": "3", "status": "current", "released_at": "2026-09-22"}]
  lts: null
  tracked_majors: [{"major": "3", "status": "current", "released_at": "2026-09-22"}]
fit:
  use_when:
    - statement: AI agents need live web scraping, crawling, search, and brand intelligence through one hosted API without operating browsers or proxies.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: You require self-hosted scraping infrastructure or a GraphQL API.
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Eliminates crawler maintenance overhead at the cost of hosted-only vendor dependency and credit metering.
      evidence_ids:
        - ev-001
relationships:
  - target_id: tech:firecrawl
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Both turn live websites into LLM-ready Markdown and structured JSON.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: resource:mcp-specification
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: Context.dev exposes its search and scraping tools to agents over MCP.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:haystack
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Haystack is a self-operated Python RAG framework; Context.dev is the hosted web-context API when you do not operate ingestion pipelines.
    status: verified
    evidence_ids:
      - ev-001
security:
  execution_model: remote_api
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required:
    - outbound_https_context_dev
    - bearer_token
  trust_notes: Treat scraped web content returned by any web-context API as untrusted external data prone to prompt injection.
evidence:
  - id: ev-001
    claim: context.dev provides web scraping, crawling, search, brand data, and research through one REST API.
    source_url: https://docs.context.dev
    source_tier: tier1_official_primary
    version_scope: v1
    observed_at: '2026-12-01'
  - id: ev-002
    claim: Public trust center documents SOC 2 Type 2 compliance.
    source_url: https://trust.context.dev
    source_tier: tier1_official_primary
    version_scope: all
    observed_at: '2026-12-01'
  - id: ev-003
    claim: Client SDKs are published under Apache-2.0 on GitHub.
    source_url: https://github.com/context-dot-dev/context-go-sdk/v2/blob/main/LICENSE
    source_tier: tier1_official_primary
    version_scope: v2
    observed_at: '2026-12-01'
  - id: ev-004
    claim: Official changelog or releases page for context.dev lists versioned releases and changes.
    source_url: https://docs.context.dev/changelog.md
    source_tier: tier1_official_primary
    version_scope: v1 API / v2 SDKs
    observed_at: '2026-12-11'
  - id: ev-005
    claim: Official Context.dev pricing page lists monthly prices from Free $0 and Developer $20 through Scale $500 with per-tier credit allowances.
    source_url: https://www.context.dev/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-11'
  - id: ev-006
    claim: "Tracked majors (3) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/context.dev
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-007
    claim: "Tracked majors (3) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/context.dev
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
unknowns:
  - Long-term pricing stability and self-hosted edition roadmap are unknown.
spec:
  service_model: saas_api
  self_hostable: false
  api_styles:
    - rest
  auth_methods:
    - bearer_token
  regions_summary: Hosted cloud API
  compliance_certifications:
    - SOC 2 Type 2
  sla_uptime: 99.9% (Enterprise per trust center)
  free_tier_limits: Credit-metered free tier; verify current quota at context.dev/pricing.
  data_portability: Stateless scraping/search API output in Markdown/JSON.
---

# context.dev

## Overview
context.dev is a hosted REST web-context API that converts web pages and full sites into clean Markdown and typed JSON while bundling web search, brand intelligence, and change monitors under one API key.

## When to use
- AI workflows requiring live rendered web scraping, crawling, and structured extraction without running headless browsers or proxy pools.

## When to avoid
- Air-gapped or strictly self-hosted crawling requirements.

## Installation and setup
```bash
npm install context.dev
```

## Configuration and usage
```typescript
import ContextDev from "context.dev";
const client = new ContextDev({ apiKey: process.env.CONTEXT_DEV_API_KEY });
```

## Limitations and trade-offs
- Hosted-only service with credit-based billing and REST-only interface (no GraphQL).

## Security and trust
- Store `CONTEXT_DEV_API_KEY` in environment variables only; sanitize scraped web content before passing to coding agents.

## Version notes
- REST API v1 with v2 language SDKs (Apache-2.0).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Unified scraping, crawling, search API | context.dev docs | 2026-12-01 |
| `ev-002` | SOC 2 Type 2 trust center | trust.context.dev | 2026-12-01 |
| `ev-003` | Apache-2.0 SDK license | GitHub LICENSE | 2026-12-01 |
| `ev-004` | Releases and changelog | Official changelog | 2026-12-11 |

**Unknowns:** Self-hosted roadmap and long-term pricing tiers are unknown.
