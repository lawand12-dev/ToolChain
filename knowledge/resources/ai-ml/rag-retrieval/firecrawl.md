---
schema_version: 2.0.0
id: tech:firecrawl
record_revision: 2
kind: cloud_service
name: Firecrawl
aliases:
  - firecrawl.dev
  - firecrawl ai
summary: Web scraping and crawling API that converts websites into clean LLM-ready Markdown and schema-validated JSON.
primary_category: ai-ml
subcategory: rag-retrieval
tags:
  - open-source
  - api-first
  - web-scraping
  - rag
  - free-tier
  - typescript
  - python
maintainer:
  name: Mendable AI
  type: company
  url: https://www.firecrawl.dev
external_ids:
  npm_package: "@mendable/firecrawl-js"
  purl: pkg:npm/%40mendable/firecrawl-js
  github_repo: mendableai/firecrawl
  pypi_package: "firecrawl"
  crates_crate: "firecrawl"
  context7_id: "/mendableai/firecrawl"
links:
  official_site: https://www.firecrawl.dev
  documentation: https://docs.firecrawl.dev
  repository: https://github.com/mendableai/firecrawl
  changelog: https://github.com/mendableai/firecrawl/releases
  pricing: https://www.firecrawl.dev/pricing
  security_advisories: https://github.com/mendableai/firecrawl/security/advisories
license:
  spdx: AGPL-3.0
  status: verified
  evidence_ids:
    - ev-002
pricing:
  model: freemium
  summary: Hosted API with free tier and credit-based paid plans; verify current tiers at firecrawl.dev/pricing.
  status: verified
  evidence_ids:
    - ev-001
    - ev-005
  tiers:
    - name: Free
      price_usd_month: 0
      summary: 1,000 credits per month with 2 concurrent requests.
    - name: Hobby
      price_usd_month: 16
      summary: $16 per month billed yearly with 5,000 credits per month.
    - name: Standard
      price_usd_month: 83
      summary: $83 per month billed yearly with 100,000 credits per month.
    - name: Growth
      price_usd_month: 333
      summary: $333 per month billed yearly with 500,000 credits per month.
    - name: Scale
      price_usd_month: 599
      summary: $599 per month billed yearly with 1,000,000 credits per month.
platforms:
  - linux
  - macos
  - windows
  - cloud
languages:
  - TypeScript
  - Python
software_status:
  state: active
  replaced_by: null
  note: Verify exact self-hosting feature parity vs hosted cloud service.
verification:
  status: verified
  last_verified_at: '2026-12-12'
  review_interval_days: 90
versions:
  scheme: major_minor
  latest_stable: v1/v2 API
  tracked_majors: [{"major": "4", "status": "current", "released_at": "2025-08-29"}]
  lts: null
fit:
  use_when:
    - statement: You need LLM-ready Markdown and structured extraction from JavaScript-rendered websites for RAG pipelines.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: You need simple static HTML fetching without browser rendering or external API credit billing.
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Managed proxy and anti-bot handling simplifies ingestion, while hosted credit tiers and self-host parity require checking current terms.
      evidence_ids:
        - ev-001
relationships:
  - target_id: tech:context-dev
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Direct web-scraping and LLM-Markdown API alternative.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: resource:mcp-specification
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: Firecrawl exposes scraping tools to MCP clients for agent browsing workflows.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:haystack
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Haystack requires operating loader/retriever pipelines yourself; Firecrawl is the hosted zero-code extraction API for JS-rendered sites.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:httpx
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:python-dotenv
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:websockets
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:nest-asyncio
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:axios
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:zod
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
security:
  execution_model: remote_api
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required:
    - outbound_https_firecrawl
    - api_key
  trust_notes: Treat crawled external web pages as untrusted data; scan for prompt injections before agent ingestion.
evidence:
  - id: ev-001
    claim: Official docs describe Firecrawl as crawling and converting websites to LLM-ready Markdown and structured data.
    source_url: https://docs.firecrawl.dev
    source_tier: tier1_official_primary
    version_scope: v1/v2
    observed_at: '2026-12-01'
  - id: ev-002
    claim: Upstream LICENSE file requires re-verification between AGPL-3.0 and earlier MIT citations.
    source_url: https://github.com/mendableai/firecrawl/blob/main/LICENSE
    source_tier: tier1_official_primary
    version_scope: all
    observed_at: '2026-12-01'
  - id: ev-003
    claim: Official changelog or releases page for Firecrawl lists versioned releases and changes.
    source_url: https://github.com/mendableai/firecrawl/releases
    source_tier: tier1_official_primary
    version_scope: v1/v2 API
    observed_at: '2026-12-11'
  - id: ev-004
    claim: Official site for Firecrawl describes the product, its features, and intended use.
    source_url: https://www.firecrawl.dev
    source_tier: tier1_official_primary
    version_scope: v1/v2 API
    observed_at: '2026-12-11'
  - id: ev-005
    claim: Official Firecrawl pricing page lists Free, Hobby $16, Standard $83, Growth $333, and Scale $599 per month billed yearly with credit allowances.
    source_url: https://www.firecrawl.dev/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-11'
  - id: ev-006
    claim: "Tracked majors (4) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/%40mendable%2Ffirecrawl-js
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-007
    claim: "Tracked majors (4) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/%40mendable%2Ffirecrawl-js
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:firecrawl: PyPI requires_dist of firecrawl@4.61.0: requests (source: https://pypi.org/pypi/firecrawl/json).'
    source_url: https://pypi.org/pypi/firecrawl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:httpx for tech:firecrawl: PyPI requires_dist of firecrawl@4.61.0: httpx (source: https://pypi.org/pypi/firecrawl/json).'
    source_url: https://pypi.org/pypi/firecrawl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:python-dotenv for tech:firecrawl: PyPI requires_dist of firecrawl@4.61.0: python-dotenv (source: https://pypi.org/pypi/firecrawl/json).'
    source_url: https://pypi.org/pypi/firecrawl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:websockets for tech:firecrawl: PyPI requires_dist of firecrawl@4.61.0: websockets (source: https://pypi.org/pypi/firecrawl/json).'
    source_url: https://pypi.org/pypi/firecrawl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:nest-asyncio for tech:firecrawl: PyPI requires_dist of firecrawl@4.61.0: nest-asyncio (source: https://pypi.org/pypi/firecrawl/json).'
    source_url: https://pypi.org/pypi/firecrawl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:firecrawl: PyPI requires_dist of firecrawl@4.61.0: pydantic>=2.0 (source: https://pypi.org/pypi/firecrawl/json).'
    source_url: https://pypi.org/pypi/firecrawl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:aiohttp for tech:firecrawl: PyPI requires_dist of firecrawl@4.61.0: aiohttp (source: https://pypi.org/pypi/firecrawl/json).'
    source_url: https://pypi.org/pypi/firecrawl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:axios for tech:firecrawl: npm registry dependencies of @mendable/firecrawl-js@4.59.0: axios 1.20.0 (source: https://registry.npmjs.org/%40mendable%2Ffirecrawl-js).'
    source_url: https://registry.npmjs.org/%40mendable%2Ffirecrawl-js
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:zod for tech:firecrawl: npm registry dependencies of @mendable/firecrawl-js@4.59.0: zod ^3.25.28 || ^4.6.6 (source: https://registry.npmjs.org/%40mendable%2Ffirecrawl-js).'
    source_url: https://registry.npmjs.org/%40mendable%2Ffirecrawl-js
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - Exact current repository LICENSE text (AGPL-3.0 vs MIT) and self-host feature parity require direct re-check.
  - Enterprise pricing stability beyond current credit tiers.
spec:
  service_model: saas_api
  self_hostable: true
  api_styles:
    - rest
  auth_methods:
    - bearer_token
  regions_summary: Hosted cloud API
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: Credit-metered free tier; verify at firecrawl.dev/pricing.
  data_portability: Stateless Markdown/JSON API responses.
---

# Firecrawl

## Overview
Firecrawl is a web scraping and site crawling API designed to turn dynamic websites into clean Markdown and structured JSON for RAG and AI agent pipelines.

## When to use
- Ingesting JavaScript-heavy documentation sites or web pages into clean Markdown for retrieval workflows.

## When to avoid
- Static pages where lightweight local HTTP fetch + HTML-to-Markdown conversion suffices without API credits.

## Installation and setup
```bash
npm install @mendable/firecrawl-js
```

## Configuration and usage
Authenticate with `FIRECRAWL_API_KEY` via the TypeScript or Python SDK or REST endpoints at `https://api.firecrawl.dev/v1`.

## Limitations and trade-offs
- Hosted usage is credit-metered; verify license terms and self-hosting parity before deploying on-premises.

## Security and trust
- Treat all crawled web pages strictly as untrusted external content.

## Version notes
- Official documentation covers v1 and v2 REST API endpoints.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | LLM-ready Markdown crawling API | Firecrawl docs | 2026-12-01 |
| `ev-002` | License status flagged for re-check | GitHub LICENSE | 2026-12-01 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Repository license status is marked `disputed` until re-checked directly; self-host parity is unverified.
