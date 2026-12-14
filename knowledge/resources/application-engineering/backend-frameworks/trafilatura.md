---
schema_version: "2.0.0"
id: "tech:trafilatura"
record_revision: 2
kind: "library"
name: "trafilatura"
aliases: []
summary: "Python & Command-line tool to gather text and metadata on the Web: Crawling, scraping, extraction, output as CSV, JSON, HTML, MD, TXT, XML."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "trafilatura", github_repo: "adbar/trafilatura"}
links:
  official_site: "https://trafilatura.readthedocs.io"
  documentation: null
  repository: "https://github.com/adbar/trafilatura"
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
  note: "Listed on the PyPI registry at version 2.4.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.4.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2019-07-17"},{"major":"1","status":"unknown","released_at":"2021-11-30"},{"major":"2","status":"current","released_at":"2024-12-03"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Python & Command-line tool to gather text and metadata on the Web: Crawling, scraping, extraction, output as CSV, JSON, HTML, MD, TXT, XML."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:lxml
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:urllib3
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:brotli
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:tqdm
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: tech:pandas
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-009"]
  - target_id: tech:tabulate
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-010"]
  - target_id: tech:beautifulsoup4
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-011"]
  - target_id: tech:nltk
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-012"]
  - target_id: tech:readability-lxml
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-013"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists trafilatura version 2.4.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/trafilatura/json", "source_tier": "tier2_registry_advisory", "version_scope": "2.4.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 19,021,141 PyPI downloads last month (pypistats.org); named in 2026 web-scraping library roundups (pythonguides.com, webscraping.ai).", "source_url": "https://pypistats.org/packages/trafilatura", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms trafilatura module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/trafilatura/json","source_tier":"tier2_registry_advisory","version_scope":"2.4.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:trafilatura: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/trafilatura/json).'
    source_url: https://pypi.org/pypi/trafilatura/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:lxml for tech:trafilatura: PyPI requires_dist of trafilatura@2.4.0: lxml>=6.1.3 (source: https://pypi.org/pypi/trafilatura/json).'
    source_url: https://pypi.org/pypi/trafilatura/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:urllib3 for tech:trafilatura: PyPI requires_dist of trafilatura@2.4.0: urllib3<3,>=2.8.0 (source: https://pypi.org/pypi/trafilatura/json).'
    source_url: https://pypi.org/pypi/trafilatura/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship integrates_with tech:brotli for tech:trafilatura: PyPI extra "all" of trafilatura@2.4.0 optionally pulls in brotli>=1.2.0 (source: https://pypi.org/pypi/trafilatura/json).'
    source_url: https://pypi.org/pypi/trafilatura/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship integrates_with tech:tqdm for tech:trafilatura: PyPI extra "all" of trafilatura@2.4.0 optionally pulls in tqdm>=4.67.1 (source: https://pypi.org/pypi/trafilatura/json).'
    source_url: https://pypi.org/pypi/trafilatura/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: relationship integrates_with tech:pandas for tech:trafilatura: PyPI extra "eval" of trafilatura@2.4.0 optionally pulls in pandas==3.0.6 (source: https://pypi.org/pypi/trafilatura/json).'
    source_url: https://pypi.org/pypi/trafilatura/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-010
    claim: 'Staging draft evidence: relationship integrates_with tech:tabulate for tech:trafilatura: PyPI extra "eval" of trafilatura@2.4.0 optionally pulls in tabulate==0.10.0 (source: https://pypi.org/pypi/trafilatura/json).'
    source_url: https://pypi.org/pypi/trafilatura/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-011
    claim: 'Staging draft evidence: relationship integrates_with tech:beautifulsoup4 for tech:trafilatura: PyPI extra "eval" of trafilatura@2.4.0 optionally pulls in beautifulsoup4==4.15.0 (source: https://pypi.org/pypi/trafilatura/json).'
    source_url: https://pypi.org/pypi/trafilatura/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-012
    claim: 'Staging draft evidence: relationship integrates_with tech:nltk for tech:trafilatura: PyPI extra "eval" of trafilatura@2.4.0 optionally pulls in nltk==3.10.3 (source: https://pypi.org/pypi/trafilatura/json).'
    source_url: https://pypi.org/pypi/trafilatura/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-013
    claim: 'Staging draft evidence: relationship integrates_with tech:readability-lxml for tech:trafilatura: PyPI extra "eval" of trafilatura@2.4.0 optionally pulls in readability-lxml==0.9 (source: https://pypi.org/pypi/trafilatura/json).'
    source_url: https://pypi.org/pypi/trafilatura/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-014
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/trafilatura/json). pypi releases: major 0 last published 2021-10-21; major 2 first published 2024-12-03; zero publishes since'
    source_url: https://pypi.org/pypi/trafilatura/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "trafilatura"
  install_command: "pip install trafilatura"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Adrien Barbaresi
  type: unknown
---

# trafilatura

## Overview
Python & Command-line tool to gather text and metadata on the Web: Crawling, scraping, extraction, output as CSV, JSON, HTML, MD, TXT, XML.

## When to use
- You are working on a pypi project and need: Python & Command-line tool to gather text and metadata on the Web: Crawling, scraping, extraction, output as CSV, JSON, HTML, MD, TXT, XML.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install trafilatura
```

## Configuration and usage
See the upstream documentation at https://trafilatura.readthedocs.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.4.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists trafilatura version 2.4.0 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/trafilatura/json | 2026-12-12 |
| `ev-002` | Demand evidence: 19,021,141 PyPI downloads last month (pypistats.org); named in 2026 web-scraping library roundups (pythonguides.com, webscraping.ai). | pypistats.org/packages/trafilatura | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
