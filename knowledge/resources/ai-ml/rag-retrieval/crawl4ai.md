---
schema_version: "2.0.0"
id: "tech:crawl4ai"
record_revision: 2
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
  last_verified_at: '2026-12-15'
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
  - target_id: tech:aiofiles
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:aiosqlite
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:anyio
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:lxml
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:python-dotenv
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:beautifulsoup4
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:playwright-stealth
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:xxhash
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:pyopenssl
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:psutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:nltk
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:rich
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:httpx
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:fake-useragent
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:chardet
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:brotli
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:lark
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:shapely
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["network_access", "filesystem_write"]
  trust_notes: "Crawled pages are untrusted content (prompt injection, malformed HTML); run the browser sandboxed and honour site terms/robots."
evidence:
  - {"id": "ev-001", "claim": "Crawl4AI is Apache-2.0 licensed on GitHub; it renders pages headlessly and extracts Markdown/structured content for LLMs.", "source_url": "https://github.com/unclecode/crawl4ai", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Crawl4AI documentation covers async crawling, Markdown generation, and structured extraction strategies.", "source_url": "https://docs.crawl4ai.com", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official unclecode/crawl4ai release v0.9.6 confirms version 0.9.6.", source_url: "https://github.com/unclecode/crawl4ai/releases/tag/v0.9.6", source_tier: "tier1_official_primary", version_scope: "0.9.6", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official unclecode/crawl4ai releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/unclecode/crawl4ai/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official crawl4ai package manifest lists aiofiles>=24.1.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/unclecode/crawl4ai/v0.9.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.9.6"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official crawl4ai package manifest lists aiohttp>=3.11.11 as a dependency."
    source_url: "https://raw.githubusercontent.com/unclecode/crawl4ai/v0.9.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.9.6"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official crawl4ai package manifest lists aiosqlite~=0.20 as a dependency."
    source_url: "https://raw.githubusercontent.com/unclecode/crawl4ai/v0.9.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.9.6"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official crawl4ai package manifest lists anyio>=4.0.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/unclecode/crawl4ai/v0.9.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.9.6"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official crawl4ai package manifest lists lxml>=5.3,<7 as a dependency."
    source_url: "https://raw.githubusercontent.com/unclecode/crawl4ai/v0.9.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.9.6"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official crawl4ai package manifest lists numpy>=1.26.0,<3 as a dependency."
    source_url: "https://raw.githubusercontent.com/unclecode/crawl4ai/v0.9.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.9.6"
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official crawl4ai package manifest lists pillow>=10.4 as a dependency."
    source_url: "https://raw.githubusercontent.com/unclecode/crawl4ai/v0.9.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.9.6"
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official crawl4ai package manifest lists python-dotenv~=1.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/unclecode/crawl4ai/v0.9.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.9.6"
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official crawl4ai package manifest lists requests~=2.26 as a dependency."
    source_url: "https://raw.githubusercontent.com/unclecode/crawl4ai/v0.9.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.9.6"
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official crawl4ai package manifest lists beautifulsoup4~=4.12 as a dependency."
    source_url: "https://raw.githubusercontent.com/unclecode/crawl4ai/v0.9.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.9.6"
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official crawl4ai package manifest lists playwright-stealth>=2.0.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/unclecode/crawl4ai/v0.9.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.9.6"
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official crawl4ai package manifest lists xxhash~=3.4 as a dependency."
    source_url: "https://raw.githubusercontent.com/unclecode/crawl4ai/v0.9.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.9.6"
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official crawl4ai package manifest lists pydantic>=2.10 as a dependency."
    source_url: "https://raw.githubusercontent.com/unclecode/crawl4ai/v0.9.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.9.6"
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official crawl4ai package manifest lists pyOpenSSL>=25.3.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/unclecode/crawl4ai/v0.9.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.9.6"
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official crawl4ai package manifest lists psutil>=6.1.1 as a dependency."
    source_url: "https://raw.githubusercontent.com/unclecode/crawl4ai/v0.9.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.9.6"
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official crawl4ai package manifest lists PyYAML>=6.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/unclecode/crawl4ai/v0.9.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.9.6"
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official crawl4ai package manifest lists nltk>=3.9.1 as a dependency."
    source_url: "https://raw.githubusercontent.com/unclecode/crawl4ai/v0.9.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.9.6"
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official crawl4ai package manifest lists rich>=13.9.4 as a dependency."
    source_url: "https://raw.githubusercontent.com/unclecode/crawl4ai/v0.9.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.9.6"
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official crawl4ai package manifest lists httpx>=0.27.2 as a dependency."
    source_url: "https://raw.githubusercontent.com/unclecode/crawl4ai/v0.9.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.9.6"
    observed_at: "2026-12-15"
  - id: "ev-024"
    claim: "Official crawl4ai package manifest lists fake-useragent>=2.0.3 as a dependency."
    source_url: "https://raw.githubusercontent.com/unclecode/crawl4ai/v0.9.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.9.6"
    observed_at: "2026-12-15"
  - id: "ev-025"
    claim: "Official crawl4ai package manifest lists click>=8.1.7 as a dependency."
    source_url: "https://raw.githubusercontent.com/unclecode/crawl4ai/v0.9.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.9.6"
    observed_at: "2026-12-15"
  - id: "ev-026"
    claim: "Official crawl4ai package manifest lists chardet>=5.2.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/unclecode/crawl4ai/v0.9.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.9.6"
    observed_at: "2026-12-15"
  - id: "ev-027"
    claim: "Official crawl4ai package manifest lists brotli>=1.2.1 as a dependency."
    source_url: "https://raw.githubusercontent.com/unclecode/crawl4ai/v0.9.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.9.6"
    observed_at: "2026-12-15"
  - id: "ev-028"
    claim: "Official crawl4ai package manifest lists lark>=1.2.2 as a dependency."
    source_url: "https://raw.githubusercontent.com/unclecode/crawl4ai/v0.9.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.9.6"
    observed_at: "2026-12-15"
  - id: "ev-029"
    claim: "Official crawl4ai package manifest lists shapely>=2.0.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/unclecode/crawl4ai/v0.9.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.9.6"
    observed_at: "2026-12-15"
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
