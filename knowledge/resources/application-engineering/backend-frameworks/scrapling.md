---
schema_version: "2.0.0"
id: "tech:scrapling"
record_revision: 2
kind: "library"
name: "scrapling"
aliases: []
summary: "Scrapling is an undetectable, powerful, flexible, high-performance Python framework that makes Web Scraping easy and effortless as it should be!"
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "scrapling", github_repo: "D4Vinci/Scrapling"}
links:
  official_site: "https://scrapling.readthedocs.io/en/latest/"
  documentation: null
  repository: "https://github.com/D4Vinci/Scrapling"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD License", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD License licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 0.5.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.5.3", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2024-10-13"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Scrapling is an undetectable, powerful, flexible, high-performance Python framework that makes Web Scraping easy and effortless as it should be!"
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:lxml
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:w3lib
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:click
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:curl-cffi
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: tech:anyio
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-009"]
  - target_id: tech:markdownify
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-010"]
  - target_id: tech:mcp
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-011"]
  - target_id: tech:ipython
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-012"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists scrapling version 0.5.3 under license BSD License (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/scrapling/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.5.3", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,524,465 PyPI downloads last month (pypistats.org); named in 2026 web-scraping library roundups (pythonguides.com, webscraping.ai).", "source_url": "https://pypistats.org/packages/scrapling", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms scrapling module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/scrapling/json","source_tier":"tier2_registry_advisory","version_scope":"0.5.3","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:scrapling: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/scrapling/json).'
    source_url: https://pypi.org/pypi/scrapling/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:lxml for tech:scrapling: PyPI requires_dist of scrapling@0.5.4: lxml>=6.2.0 (source: https://pypi.org/pypi/scrapling/json).'
    source_url: https://pypi.org/pypi/scrapling/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:w3lib for tech:scrapling: PyPI requires_dist of scrapling@0.5.4: w3lib>=2.5.0 (source: https://pypi.org/pypi/scrapling/json).'
    source_url: https://pypi.org/pypi/scrapling/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship integrates_with tech:click for tech:scrapling: PyPI extra "fetchers" of scrapling@0.5.4 optionally pulls in click>=8.3.0 (source: https://pypi.org/pypi/scrapling/json).'
    source_url: https://pypi.org/pypi/scrapling/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship integrates_with tech:curl-cffi for tech:scrapling: PyPI extra "fetchers" of scrapling@0.5.4 optionally pulls in curl_cffi>=0.17.1 (source: https://pypi.org/pypi/scrapling/json).'
    source_url: https://pypi.org/pypi/scrapling/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: relationship integrates_with tech:anyio for tech:scrapling: PyPI extra "fetchers" of scrapling@0.5.4 optionally pulls in anyio>=4.14.0 (source: https://pypi.org/pypi/scrapling/json).'
    source_url: https://pypi.org/pypi/scrapling/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-010
    claim: 'Staging draft evidence: relationship integrates_with tech:markdownify for tech:scrapling: PyPI extra "rag" of scrapling@0.5.4 optionally pulls in markdownify>=1.2.4 (source: https://pypi.org/pypi/scrapling/json).'
    source_url: https://pypi.org/pypi/scrapling/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-011
    claim: 'Staging draft evidence: relationship integrates_with tech:mcp for tech:scrapling: PyPI extra "ai" of scrapling@0.5.4 optionally pulls in mcp>=2.0.0 (source: https://pypi.org/pypi/scrapling/json).'
    source_url: https://pypi.org/pypi/scrapling/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-012
    claim: 'Staging draft evidence: relationship integrates_with tech:ipython for tech:scrapling: PyPI extra "shell" of scrapling@0.5.4 optionally pulls in IPython>=8.37 (source: https://pypi.org/pypi/scrapling/json).'
    source_url: https://pypi.org/pypi/scrapling/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "scrapling"
  install_command: "pip install scrapling"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Karim Shoair
  type: unknown
---

# scrapling

## Overview
Scrapling is an undetectable, powerful, flexible, high-performance Python framework that makes Web Scraping easy and effortless as it should be!

## When to use
- You are working on a pypi project and need: Scrapling is an undetectable, powerful, flexible, high-performance Python framework that makes Web Scraping easy and effortless as it should be!

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install scrapling
```

## Configuration and usage
See the upstream documentation at https://scrapling.readthedocs.io/en/latest/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.5.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists scrapling version 0.5.3 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/scrapling/json | 2026-12-12 |
| `ev-002` | Demand evidence: 1,524,465 PyPI downloads last month (pypistats.org); named in 2026 web-scraping library roundups (pythonguides.com, webscraping.ai). | pypistats.org/packages/scrapling | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
