---
schema_version: 1.0.0
id: devtool-context-dev
kind: developer_tool
name: context.dev
aliases:
  - context dot dev
  - contextdev
summary: 'Unified web context API for AI agents and LLMs: scraping, crawling, search, brand data, and research with clean Markdown and typed JSON output.'
categories:
  - research-api
  - web-scraping-api
  - search-as-service
  - startup
  - api-first
  - vc-backed
primary_category: research-api
links:
  official_site: 'https://www.context.dev'
  documentation: 'https://docs.context.dev'
  repository: 'https://github.com/context-dot-dev'
  package: 'https://npmjs.com/package/context.dev'
  setup: 'https://docs.context.dev/quickstart.md'
  pricing: 'https://www.context.dev/pricing'
  license: 'https://github.com/context-dot-dev/context-go-sdk/v2/blob/main/LICENSE'
  advisories: 'https://github.com/context-dot-dev/context-go-sdk/v2/security/advisories'
  changelog: 'https://docs.context.dev/changelog.md'
evidence:
  - id: ev-context-dev-001
    claim: 'Context.dev provides web scraping, crawling, search, brand data, and research through one API key.'
    source_url: 'https://docs.context.dev'
    source_type: official_documentation
    scope:
      versions:
        - v1
      platforms:
        - rest
        - typescript
        - python
        - ruby
        - go
        - php
      notes: Unified API for web context and AI agent workflows.
    observed_at: '2026-11-30'
    verification: verified_from_official_source
    confidence: high
  - id: ev-context-dev-002
    claim: Context.dev is SOC 2 Type 2 compliant with a public trust center and 99.9% uptime SLA on Enterprise.
    source_url: 'https://trust.context.dev'
    source_type: official_documentation
    scope:
      versions:
        - all
      platforms:
        - all
      notes: Trust center documents compliance and maturity signals.
    observed_at: '2026-11-30'
    verification: verified_from_official_source
    confidence: high
  - id: ev-context-dev-003
    claim: Context.dev SDKs are Apache-2.0 licensed on GitHub.
    source_url: 'https://github.com/context-dot-dev/context-go-sdk/v2/blob/main/LICENSE'
    source_type: official_repository
    scope:
      versions:
        - v2
      platforms:
        - all
      notes: SDK source code is open source under Apache-2.0.
    observed_at: '2026-11-30'
    verification: verified_from_official_repository
    confidence: high
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
    - ev-context-dev-003
pricing:
  summary: 'Free tier: 1,000 credits/month. Paid plans from $20/month (Developer) to custom Enterprise.'
  model: free_tier
  source_url: 'https://www.context.dev/pricing'
  checked_at: '2026-11-30'
  evidence_ids: []
  status: unknown
lifecycle:
  status: active
  checked_at: '2026-11-30'
profile:
  languages:
    - TypeScript
    - Python
    - Ruby
    - Go
    - PHP
    - cURL
  runtime:
    - Node.js
    - Browser
    - Deno
    - Bun
    - Python
    - Ruby
    - Go
    - PHP
  platforms:
    - linux
    - macos
    - windows
    - docker
  capabilities:
    - statement: Scrapes any URL into clean Markdown or rendered HTML with JavaScript rendering.
      evidence_ids:
        - ev-context-dev-001
    - statement: 'Crawls entire websites for RAG, search, or knowledge-base ingestion.'
      evidence_ids:
        - ev-context-dev-001
    - statement: 'Provides brand intelligence: logos, colors, company details, EIC industry labels.'
      evidence_ids:
        - ev-context-dev-001
    - statement: 'Offers MCP server, agent skill, and CLI for AI agent integration.'
      evidence_ids: []
  use_when:
    - statement: You need live web context for AI agents without building crawlers.
      evidence_ids:
        - ev-context-dev-001
    - statement: 'You need scraping with JavaScript rendering, proxies, and anti-bot bypass included.'
      evidence_ids:
        - ev-context-dev-001
  avoid_when:
    - statement: You need self-hosted infrastructure (context.dev is hosted only).
      evidence_ids: []
  unknowns:
    - Long-term pricing stability beyond current plan tiers.
    - Self-hosted edition roadmap.
  compatibility:
    - target_id: devtool-firecrawl
      relation: alternative_to
      version_constraint: null
      status: verified
      evidence_ids: []
  transports: []
  package:
    ecosystem: npm
    name: context.dev
    version: 2.x
  permissions:
    - statement: Requires network access to api.context.dev endpoints.
      evidence_ids: []
  setup_links:
    - 'https://docs.context.dev/quickstart.md'
api:
  rest_endpoint: 'https://api.context.dev/v1'
  realtime_endpoint: null
  graphql_endpoint: null
  authentication:
    - bearer_token
  sdk_languages:
    - typescript
    - python
    - ruby
    - go
    - php
  cli_commands:
    - context dev
  rate_limits:
    free_tier:
      requests_per_second: null
      concurrent_connections: 2
    paid_tier: custom
  regions: []
  compliance:
    - SOC 2 Type 2
    - GDPR
  sla:
    uptime: 99.9%
    support_response: null
  lock_in:
    database_portable: null
    auth_portable: null
    storage_portable: null
---

# context.dev

## One-line summary
Unified web context API for AI agents and LLMs: scraping, crawling, search, brand data, and research with clean Markdown and typed JSON output.

## What it is
context.dev gives AI agents and developers live, structured access to the web without requiring teams to build crawlers, run browsers, manage proxies, or combine multiple data vendors. It provides scraping, crawling, search, structured extraction, brand data, people enrichment, company news, and website monitoring through one API key.

## Core capabilities

### Scrape, crawl, and search
- **Scrape Anything** — Turn any page into Markdown, HTML, screenshots, images, or structured data with CSS parsing
- **Map URLs** — Enumerate site URLs with metadata (title, description, keywords, language)
- **Crawl Website** — Discover and scrape up to 500 pages into Markdown with depth and pattern controls
- **Search Web** — Ranked web results with domain and freshness filters
- **Answers** — Research questions and return answers in a specified JSON shape with cited sources

### Brand and company intelligence
- **Retrieve Brand** — Resolve company by domain, email, name, ticker, or page URL; returns logos, colors, details, EIC labels
- **Auto-complete Brand** — Lightweight brand matches for autocomplete
- **Get Styleguide** — Design tokens, typography, component styles, and font sources

### People, news, and files
- **Enrich People** — Combine email/social/name with company, education, or location clues
- **Search News** — Live and historical news search with filters and cursor pagination
- **Search Scholar** — Research papers with passages, dates, and full-text links
- **Parse File** — Convert documents, presentations, spreadsheets into Markdown

### Website monitors
- Watch text, URL inventories, or structured values for changes with signed webhooks

## When it fits (use_when)

| Scenario | Fit signal |
|----------|-----------|
| AI agent needs live web context without building crawlers | Excellent |
| Need scraping with JavaScript rendering, proxies, anti-bot bypass | Excellent |
| Need structured Markdown/JSON for RAG or knowledge bases | Excellent |
| Need brand/company intelligence alongside scraping | Excellent |
| Need self-hosted scraping infrastructure | Poor (hosted only) |

## When to avoid (avoid_when)

| Scenario | Reason |
|----------|--------|
| Need self-hosted infrastructure | context.dev is hosted only; no self-host edition |
| Need unlimited free scraping | Free tier limited to 1,000 credits/month |
| Need GraphQL API | REST only; no GraphQL endpoint |

## Compatibility

### Works with

| Target | Version constraint | Conditions | Evidence |
|--------|-------------------|------------|----------|
| Firecrawl | — | Alternative web scraping API | — |

## Pricing

| Plan | Price | Included | Best for |
|------|-------|----------|----------|
| Free | $0 | 1,000 credits/month; 2 concurrent requests | Testing |
| Developer | $20/month | 10,000 credits; 10 concurrent requests | First production workflow |
| Pro | $90/month | 100,000 credits; 100 concurrent requests | Production applications |
| Growth | $300/month | 500,000 credits; 250 concurrent requests | Growing products |
| Scale | $500/month | 1,000,000 credits; 500 concurrent requests | High-volume products |
| Enterprise | Custom | 2.5M+ credits; custom limits | Security and procurement |

Annual billing includes two months free. Early-stage startups can apply for up to 30% off for one year.

## Setup

### TypeScript

```typescript
import ContextDev from "context.dev";

const client = new ContextDev({ apiKey: process.env.CONTEXT_DEV_API_KEY });

const page = await client.web.scrape({
  url: "https://example.com",
  formats: { markdown: true },
  sharedParams: { mainContentOnly: true },
});

console.log(page.markdown.data);
```

### cURL

```bash
curl https://api.context.dev/v1/web/scrape \
  --header "Authorization: Bearer $CONTEXT_DEV_API_KEY" \
  --header "Content-Type: application/json" \
  --data '{
    "url": "https://example.com",
    "formats": { "markdown": true },
    "sharedParams": { "mainContentOnly": true }
  }'
```

## Known limitations
- Hosted only; no self-host edition
- Free tier has credit limits
- REST API only; no GraphQL

## Unknowns
These are explicitly not known, not assumed:
- Long-term pricing stability beyond current plan tiers
- Self-hosted edition roadmap

## Evidence and sources

| Claim | Evidence ID | Source | Verification |
|-------|------------|--------|--------------|
| Unified web context API | ev-context-dev-001 | Official documentation | Verified from official source |
| SOC 2 Type 2 compliant | ev-context-dev-002 | Trust center | Verified from official source |
| Apache-2.0 SDKs | ev-context-dev-003 | Repository LICENSE | Verified from official repository |

No claim is made without a source. Unknowns are listed above, not hidden.

## Related tools

| Tool | Relation | Notes |
|------|----------|-------|
| Firecrawl | alternative_to | Another web scraping API |
| Apify | alternative_to | Web scraping and automation platform |

## Version history

| Version | Date | Changes |
|---------|------|---------|
| v1 | Current | Stable API version |

## Maintenance

- Last release: Check changelog
- Release cadence: Regular updates
- Issue response: Context.dev team
- Security policy: GitHub Security advisories
