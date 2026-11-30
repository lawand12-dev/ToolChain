---
schema_version: 1.0.0
id: devtool-firecrawl
kind: developer_tool
name: Firecrawl
aliases:
  - firecrawl.dev
  - firecrawl ai
summary: Web scraping and data extraction API that turns websites into LLM-ready Markdown and structured data.
categories:
  - web-scraping-api
  - startup
  - api-first
  - vc-backed
primary_category: web-scraping-api
links:
  official_site: 'https://www.firecrawl.dev'
  documentation: 'https://docs.firecrawl.dev'
  repository: 'https://github.com/mendableai/firecrawl'
  package: 'https://npmjs.com/package/@mendable/firecrawl'
  setup: 'https://docs.firecrawl.dev'
  pricing: 'https://www.firecrawl.dev/pricing'
  license: 'https://github.com/mendableai/firecrawl/blob/main/LICENSE'
  advisories: 'https://github.com/mendableai/firecrawl/security/advisories'
  changelog: 'https://github.com/mendableai/firecrawl/releases'
evidence:
  - id: ev-firecrawl-001
    claim: Firecrawl crawls websites and converts them to clean Markdown for LLM consumption.
    source_url: 'https://docs.firecrawl.dev'
    source_type: official_documentation
    scope:
      versions:
        - v1
        - v2
      platforms:
        - rest
        - typescript
        - python
      notes: Official docs describe Firecrawl as LLM-ready web scraping.
    observed_at: '2026-11-30'
    verification: verified_from_official_source
    confidence: high
  - id: ev-firecrawl-002
    claim: MIT license is present in the upstream repository.
    source_url: 'https://github.com/mendableai/firecrawl/blob/main/LICENSE'
    source_type: official_repository
    scope:
      notes: License file in the offstream repository.
    observed_at: '2026-11-30'
    verification: verified_from_official_repository
    confidence: high
license:
  spdx: MIT
  status: verified
  evidence_ids:
    - ev-firecrawl-002
pricing:
  summary: Free tier available; paid plans based on credits and concurrency.
  model: free_tier
  status: unknown
  source_url: 'https://www.firecrawl.dev/pricing'
  checked_at: '2026-11-30'
  evidence_ids: []
lifecycle:
  status: active
  checked_at: '2026-11-30'
profile:
  languages:
    - TypeScript
    - Python
    - cURL
  runtime:
    - Node.js
    - Browser
    - Python
  platforms:
    - linux
    - macos
    - windows
    - docker
  capabilities:
    - statement: Crawls websites and converts to clean Markdown for LLM consumption.
      evidence_ids:
        - ev-firecrawl-001
    - statement: Extracts structured data from websites using natural language prompts.
      evidence_ids: []
    - statement: 'Handles JavaScript rendering, proxies, and anti-bot bypass.'
      evidence_ids: []
  use_when:
    - statement: You need LLM-ready Markdown from websites for RAG or agents.
      evidence_ids:
        - ev-firecrawl-001
    - statement: You need structured data extraction from dynamic websites.
      evidence_ids: []
  avoid_when:
    - statement: You need self-hosted scraping infrastructure.
      evidence_ids: []
  unknowns:
    - Long-term pricing stability at enterprise scale.
  compatibility:
    - target_id: devtool-context-dev
      relation: alternative_to
      version_constraint: null
      status: verified
      evidence_ids: []
  transports: []
  package:
    ecosystem: npm
    name: '@mendable/firecrawl'
    version: 1.x
  permissions:
    - statement: Requires network access to firecrawl API endpoints.
      evidence_ids: []
  setup_links:
    - 'https://docs.firecrawl.dev'
api:
  rest_endpoint: 'https://api.firecrawl.dev/v1'
  realtime_endpoint: null
  graphql_endpoint: null
  authentication:
    - bearer_token
  sdk_languages:
    - typescript
    - python
  cli_commands:
    - firecrawl
  rate_limits:
    free_tier:
      requests_per_second: null
      concurrent_connections: null
    paid_tier: custom
  regions: []
  compliance: []
  sla:
    uptime: null
    support_response: null
  lock_in:
    database_portable: null
    auth_portable: null
    storage_portable: null
---

# Firecrawl

## One-line summary
Web scraping and data extraction API that turns websites into LLM-ready Markdown and structured data.

## What it is
Firecrawl is a web scraping and data extraction platform designed specifically for AI applications. It crawls websites, handles JavaScript rendering, and converts content into clean Markdown or structured data that LLMs can consume directly.

## Core capabilities

### Web scraping
- Crawl entire websites and convert to Markdown
- Extract structured data using natural language prompts
- Handle JavaScript rendering, proxies, and anti-bot bypass
- Map URLs and discover site structure
- Monitor websites for changes

### LLM integration
- Output optimized for RAG and AI agent consumption
- Structured data extraction with schema validation
- Clean Markdown without ads, navbars, or footers

## When it fits (use_when)

| Scenario | Fit signal |
|----------|-----------|
| Need LLM-ready Markdown from websites | Excellent |
| Need structured data extraction from dynamic sites | Excellent |
| Need JavaScript rendering and anti-bot bypass | Excellent |
| Need self-hosted infrastructure | Poor |

## When to avoid (avoid_when)

| Scenario | Reason |
|----------|--------|
| Need self-hosted scraping | Firecrawl is hosted only |
| Need unlimited free tier | Credits-based pricing with limits |

## Compatibility

### Works with

| Target | Version constraint | Conditions | Evidence |
|--------|-------------------|------------|----------|
| context.dev | — | Alternative web scraping API | — |

## Pricing

| Factor | Detail |
|--------|--------|
| Cost | Free tier available; paid plans based on credits |
| License | MIT |
| Paid features | Additional credits, concurrency, priority support |
| Commercial support | Available via paid plans |

## Setup

```bash
npm install @mendable/firecrawl
```

```typescript
import { FirecrawlApp } from '@mendable/firecrawl'

const app = new FirecrawlApp({ apiKey: process.env.FIRECRAWL_API_KEY })

const result = await app.scrapeUrl('https://example.com', {
  formats: ['markdown'],
})
```

## Known limitations
- Hosted only; no self-host edition
- Credits-based pricing can scale with usage

## Unknowns
These are explicitly not known, not assumed:
- Long-term pricing stability at enterprise scale

## Evidence and sources

| Claim | Evidence ID | Source | Verification |
|-------|------------|--------|--------------|
| LLM-ready web scraping | ev-firecrawl-001 | Official documentation | Verified from official source |
| MIT license | ev-firecrawl-002 | Repository LICENSE | Verified from official repository |

No claim is made without a source. Unknowns are listed above, not hidden.

## Related tools

| Tool | Relation | Notes |
|------|----------|-------|
| context.dev | alternative_to | Unified web context API |
| Apify | alternative_to | Web scraping and automation |

## Version history

| Version | Date | Changes |
|---------|------|---------|
| v1/v2 | Current | Active development |

## Maintenance

- Last release: Check GitHub releases
- Release cadence: Regular updates
- Issue response: Mendable team
- Security policy: GitHub Security advisories
