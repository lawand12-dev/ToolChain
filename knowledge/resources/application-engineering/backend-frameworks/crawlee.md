---
schema_version: "2.0.0"
id: "tech:crawlee"
record_revision: 2
kind: "framework"
name: "crawlee"
aliases: []
summary: Crawlee for Python is a web scraping and browser automation library that covers crawling and scraping end-to-end to help build reliable scrapers.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "crawlee", github_repo: "apify/crawlee-python"}
links:
  official_site: "https://crawlee.dev/python/docs/quick-start"
  documentation: https://crawlee.dev/python/
  repository: "https://github.com/apify/crawlee-python"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 1.11.6 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.11.6", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2024-01-30"}, {major: "1", status: "current", released_at: "2025-09-29"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Crawlee for Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:async-timeout
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:cachetools
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:colorama
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:more-itertools
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:psutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pydantic-settings
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:rapidfuzz
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:scikit-learn
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:beautifulsoup4
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:rich
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:typer
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:curl-cffi
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:parsel
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:lxml
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:sqlalchemy
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:aiomysql
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:pymysql
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:cryptography
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:asyncpg
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:aiosqlite
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official apify/crawlee-python LICENSE file is the Apache License Version 2.0 text.", source_url: "https://raw.githubusercontent.com/apify/crawlee-python/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "1.11.6", observed_at: "2026-12-15"}
  - {"id": "ev-002", "claim": "Demand evidence: 856,538 PyPI downloads last month (pypistats.org); named in 2026 web-scraping library roundups (pythonguides.com, webscraping.ai).", "source_url": "https://pypistats.org/packages/crawlee", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: "ev-003"
    claim: "Official apify/crawlee-python releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/apify/crawlee-python/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official Crawlee for Python documentation is published at crawlee.dev/python/."
    source_url: "https://crawlee.dev/python/"
    source_tier: "tier1_official_primary"
    version_scope: "1.11.6"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official crawlee package manifest lists async-timeout>=5.0.1 as a dependency."
    source_url: "https://raw.githubusercontent.com/apify/crawlee-python/v1.11.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.11.6"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official crawlee package manifest lists cachetools>=5.5.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/apify/crawlee-python/v1.11.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.11.6"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official crawlee package manifest lists colorama>=0.4.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/apify/crawlee-python/v1.11.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.11.6"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official crawlee package manifest lists more-itertools>=10.2.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/apify/crawlee-python/v1.11.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.11.6"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official crawlee package manifest lists psutil>=6.0.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/apify/crawlee-python/v1.11.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.11.6"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official crawlee package manifest lists pydantic-settings>=2.12.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/apify/crawlee-python/v1.11.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.11.6"
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official crawlee package manifest lists pydantic>=2.11.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/apify/crawlee-python/v1.11.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.11.6"
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official crawlee package manifest lists rapidfuzz>=3.0.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/apify/crawlee-python/v1.11.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.11.6"
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official crawlee package manifest lists scikit-learn>=1.6.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/apify/crawlee-python/v1.11.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.11.6"
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official crawlee package manifest lists beautifulsoup4[lxml]>=4.12.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/apify/crawlee-python/v1.11.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.11.6"
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official crawlee package manifest lists rich>=13.9.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/apify/crawlee-python/v1.11.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.11.6"
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official crawlee package manifest lists typer>=0.26.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/apify/crawlee-python/v1.11.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.11.6"
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official crawlee package manifest lists curl-cffi>=0.9.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/apify/crawlee-python/v1.11.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.11.6"
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official crawlee package manifest lists parsel>=1.10.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/apify/crawlee-python/v1.11.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.11.6"
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official crawlee package manifest lists lxml[html_clean]>=5.2.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/apify/crawlee-python/v1.11.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.11.6"
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official crawlee package manifest lists sqlalchemy[asyncio]>=2.0.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/apify/crawlee-python/v1.11.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.11.6"
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official crawlee package manifest lists aiomysql>=0.3.2 as a dependency."
    source_url: "https://raw.githubusercontent.com/apify/crawlee-python/v1.11.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.11.6"
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official crawlee package manifest lists pymysql<1.2.1 as a dependency."
    source_url: "https://raw.githubusercontent.com/apify/crawlee-python/v1.11.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.11.6"
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official crawlee package manifest lists cryptography>=46.0.5 as a dependency."
    source_url: "https://raw.githubusercontent.com/apify/crawlee-python/v1.11.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.11.6"
    observed_at: "2026-12-15"
  - id: "ev-024"
    claim: "Official crawlee package manifest lists asyncpg>=0.24.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/apify/crawlee-python/v1.11.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.11.6"
    observed_at: "2026-12-15"
  - id: "ev-025"
    claim: "Official crawlee package manifest lists aiosqlite>=0.21.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/apify/crawlee-python/v1.11.6/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.11.6"
    observed_at: "2026-12-15"
  - id: ev-026
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/apify/crawlee-python). README for apify/crawlee-python describes “Crawlee for Python package.”; model/capabilities taken from README feature descriptions and insta…'
    source_url: https://github.com/apify/crawlee-python
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-027
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/apify/crawlee-python). README: ''A web scraping and browser automation library'' and ''Crawlee covers your crawling and scraping end-to-end and helps you build reliable scr…'
    source_url: https://github.com/apify/crawlee-python
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: Apify Technologies s.r.o.
  type: unknown
spec:
  domain: web_scraping_framework
  primary_languages:
    - Python
  rendering_or_execution_model: Python crawling framework using BeautifulSoup/Playwright crawlers with queues, storage and proxy rotation
  install_command: pip install crawlee
  routing_model: null
  deployment_targets: []
  built_in_capabilities:
    - web_crawling
    - browser_automation
    - queues
    - proxy_rotation
  starter_cli: crawlee create my-crawler
---

# crawlee

## Overview
Crawlee for Python.

## When to use
- You are working on a pypi project and need: Crawlee for Python.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install crawlee
```

## Configuration and usage
See the upstream documentation at https://crawlee.dev/python/docs/quick-start; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.11.6 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists crawlee version 1.11.6 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/crawlee/json | 2026-12-12 |
| `ev-002` | Demand evidence: 856,538 PyPI downloads last month (pypistats.org); named in 2026 web-scraping library roundups (pythonguides.com, webscraping.ai). | pypistats.org/packages/crawlee | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
