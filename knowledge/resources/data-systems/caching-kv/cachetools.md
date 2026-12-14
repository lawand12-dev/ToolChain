---
schema_version: "2.0.0"
id: "tech:cachetools"
record_revision: 2
kind: "library"
name: "cachetools"
aliases: []
summary: "Extensible memoizing collections and decorators."
primary_category: "data-systems"
subcategory: "caching-kv"
tags: ["open-source"]
external_ids: {pypi_package: "cachetools", github_repo: "tkem/cachetools"}
links:
  official_site: "https://cachetools.readthedocs.io/en/stable/"
  documentation: null
  repository: "https://github.com/tkem/cachetools"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 8.0.5 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"8.0.5","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2014-03-22"},{"major":"1","status":"eol","released_at":"2014-12-19","snapshot_path":"knowledge/versions/tech-cachetools/1.md","migration_url":"https://pypi.org/pypi/cachetools/json"},{"major":"2","status":"eol","released_at":"2016-10-03","snapshot_path":"knowledge/versions/tech-cachetools/2.md","migration_url":"https://pypi.org/pypi/cachetools/json"},{"major":"3","status":"eol","released_at":"2018-11-04","snapshot_path":"knowledge/versions/tech-cachetools/3.md","migration_url":"https://pypi.org/pypi/cachetools/json"},{"major":"4","status":"eol","released_at":"2019-12-15","snapshot_path":"knowledge/versions/tech-cachetools/4.md","migration_url":"https://pypi.org/pypi/cachetools/json"},{"major":"5","status":"unknown","released_at":"2021-12-21"},{"major":"6","status":"unknown","released_at":"2025-05-23"},{"major":"7","status":"unknown","released_at":"2026-02-01"},{"major":"8","status":"current","released_at":"2026-11-07"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Extensible memoizing collections and decorators."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists cachetools version 8.0.5 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/cachetools/json", "source_tier": "tier2_registry_advisory", "version_scope": "8.0.5", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 320,834,505 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/cachetools", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms cachetools module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/cachetools/json","source_tier":"tier2_registry_advisory","version_scope":"8.0.5","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:cachetools: versions.tracked_majors (source: https://pypi.org/pypi/cachetools/json).'
    source_url: https://pypi.org/pypi/cachetools/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:cachetools: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/tkem/cachetools).'
    source_url: https://github.com/tkem/cachetools
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/cachetools/json). pypi releases: major 0 last published 2014-12-15; major 2 first published 2016-10-03; zero publishes since || pypi releases: major 1…'
    source_url: https://pypi.org/pypi/cachetools/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:python for tech:cachetools: README title ''cachetools'' + ''This module provides various memoizing collections and decorators, including variants of the Python Standard Library''s `@lru_cache`_ function…'
    source_url: https://raw.githubusercontent.com/tkem/cachetools/HEAD/README.rst
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "cachetools"
  install_command: "pip install cachetools"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: tkem
  type: unknown
  url: https://github.com/tkem
---

# cachetools

## Overview
Extensible memoizing collections and decorators.

## When to use
- You are working on a pypi project and need: Extensible memoizing collections and decorators.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install cachetools
```

## Configuration and usage
See the upstream documentation at https://cachetools.readthedocs.io/en/stable/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 8.0.5 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists cachetools version 8.0.5 under license MIT (accessed 2026-12-12). | pypi.org/pypi/cachetools/json | 2026-12-12 |
| `ev-002` | Demand evidence: 320,834,505 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/cachetools | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
