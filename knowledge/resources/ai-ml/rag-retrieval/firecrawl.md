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
  purl: pkg:npm/%40mendable/firecrawl-js
  github_repo: mendableai/firecrawl
links:
  official_site: https://www.firecrawl.dev
  documentation: https://docs.firecrawl.dev
  repository: https://github.com/mendableai/firecrawl
  changelog: https://github.com/mendableai/firecrawl/releases
  pricing: https://www.firecrawl.dev/pricing
  security_advisories: https://github.com/mendableai/firecrawl/security/advisories
license:
  spdx: AGPL-3.0
  status: disputed
  evidence_ids:
    - ev-002
pricing:
  model: freemium
  summary: Hosted API with free tier and credit-based paid plans; verify current tiers at firecrawl.dev/pricing.
  status: verified
  evidence_ids:
    - ev-001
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
  status: partially_verified
  last_verified_at: '2026-12-01'
  review_interval_days: 90
versions:
  scheme: major_minor
  latest_stable: v1/v2 API
  lts: null
  tracked_majors: []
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

**Unknowns:** Repository license status is marked `disputed` until re-checked directly; self-host parity is unverified.
