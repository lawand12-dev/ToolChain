---
schema_version: "2.0.0"
id: "tech:crawl4ai"
record_revision: 1
kind: "library"
name: "Crawl4AI"
aliases: ["crawl4ai"]
summary: "Apache-2.0 open-source Python crawler that renders JavaScript-heavy pages headlessly and extracts clean Markdown/structured content for LLM pipelines."
primary_category: "ai-ml"
subcategory: "rag-retrieval"
tags: ["open-source", "python", "web-scraping", "rag", "llm", "markdown"]
maintainer:
  name: "Unclecode (Crawl4AI Contributors)"
  type: "community"
  url: "https://github.com/unclecode/crawl4ai"
external_ids:
  github_repo: "unclecode/crawl4ai"
  pypi_package: "crawl4ai"
  purl: "pkg:pypi/crawl4ai"
links:
  official_site: null
  documentation: "https://docs.crawl4ai.com"
  repository: "https://github.com/unclecode/crawl4ai"
  changelog: "https://github.com/unclecode/crawl4ai/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source library; optional hosted crawl services are separate offerings."
  status: "verified"
  evidence_ids: ["ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Async headless-browser crawler (Playwright-based) producing Markdown/fit-Markdown and structured extraction."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.9.6"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2024-09-25"
fit:
  use_when:
    - {"statement": "You need clean Markdown or structured data from JavaScript-rendered websites for RAG/web-context pipelines.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need a hosted scraping API with proxies, captcha handling, and SLAs; evaluate managed scraping services instead.", "evidence_ids": ["ev-002"]}
  tradeoffs:
    - {"statement": "Headless-browser crawling is resource-heavy and must respect robots/ToS and rate limits of target sites.", "evidence_ids": ["ev-002"]}
relationships:
  - {"target_id": "tech:llama-index", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "Crawled Markdown can be loaded as LlamaIndex documents for retrieval pipelines.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:langchain", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "LangChain loaders can consume Crawl4AI output for RAG ingestion.", "status": "conditional", "evidence_ids": ["ev-001"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["network_access", "filesystem_write"]
  trust_notes: "Crawled pages are untrusted content (prompt injection, malformed HTML); run the browser sandboxed and honour site terms/robots."
evidence:
  - {"id": "ev-001", "claim": "Crawl4AI is Apache-2.0 licensed on GitHub; it renders pages headlessly and extracts Markdown/structured content for LLMs.", "source_url": "https://github.com/unclecode/crawl4ai", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Crawl4AI documentation covers async crawling, Markdown generation, and structured extraction strategies.", "source_url": "https://docs.crawl4ai.com", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms crawl4ai latest stable version 0.9.6 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/crawl4ai/json","source_tier":"tier2_registry_advisory","version_scope":"0.9.6","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:crawl4ai: versions.tracked_majors (source: https://pypi.org/pypi/crawl4ai/json).'
    source_url: https://pypi.org/pypi/crawl4ai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns: ["No exact latest-stable version is asserted here; run crawl4ai-setup to install pinned browser binaries and record them.", "Target-site blocking, JS complexity, and ToS constraints decide feasibility per site; this entry asserts no bypass capability."]
spec:
  package_ecosystem: "PyPI"
  package_name: "crawl4ai"
  install_command: "pip install crawl4ai"
  module_formats: ["wheel"]
  runtime_requirements: "Python with Playwright-compatible Chromium (run crawl4ai-setup)"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Crawl4AI

## Overview
Crawl4AI is an Apache-2.0 Python library that crawls and scrapes web pages with a headless browser, waiting for JavaScript rendering, then converts pages to clean Markdown (including a content-focused fit markdown) or extracts structured data via CSS selectors/XPath/LLM strategies. It targets feeding web content into RAG and agent pipelines without a hosted scraping vendor.

## When to use
- Ingesting JavaScript-heavy docs sites, blogs, and product pages into RAG corpora as Markdown.
- Structured extraction (prices, listings, article bodies) with explicit selectors and caching.

## When to avoid
- Hosted-scale crawling needing proxy rotation, rendering SLAs, or legal/ToS review handled by a vendor.
- Static pages where plain HTTP fetching plus an HTML parser is far cheaper.

## Installation and setup
```bash
pip install crawl4ai
crawl4ai-setup   # installs the Playwright browser binaries
```

## Configuration and usage
```python
import asyncio
from crawl4ai import AsyncWebCrawler

async def main() -> None:
    async with AsyncWebCrawler() as crawler:
        result = await crawler.arun(url="https://example.com/docs")
        print(result.markdown[:500])

asyncio.run(main())
```

## Limitations and trade-offs
- Browser-based crawling is CPU/memory heavy; concurrency must be bounded and cached.
- Extraction quality varies with page JS complexity and anti-bot defences; managed services may be needed at scale.

## Security and trust
- Treat crawled content as untrusted instructions when it enters an LLM context (prompt injection).
- Respect robots.txt, site ToS, and rate limits; keep the headless browser sandboxed and patched.

## Version notes
- No exact latest-stable version is asserted here. Apache-2.0 licence per the official repository; record browser binary versions from crawl4ai-setup.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | https://github.com/unclecode/crawl4ai | 2026-12-11 |
| `ev-002` | Official documentation | https://docs.crawl4ai.com | 2026-12-11 |

**Unknowns:** No exact latest-stable version is asserted here; run crawl4ai-setup to install pinned browser binaries and record them. Target-site blocking, JS complexity, and ToS constraints decide feasibility per site; this entry asserts no bypass capability.
