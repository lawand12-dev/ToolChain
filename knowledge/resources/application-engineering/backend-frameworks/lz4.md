---
schema_version: "2.0.0"
id: "tech:lz4"
record_revision: 2
kind: "library"
name: "lz4"
aliases: []
summary: python-lz4 provides Python bindings for the LZ4 compression library, covering the frame format and block format specifications.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "lz4", github_repo: "python-lz4/python-lz4"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/python-lz4/python-lz4"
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
  note: "Listed on the PyPI registry at version 4.4.5 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.4.5","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2012-01-31"},{"major":"1","status":"eol","released_at":"2018-02-17","snapshot_path":"knowledge/versions/tech-lz4/1.md","migration_url":"https://pypi.org/pypi/lz4/json"},{"major":"2","status":"eol","released_at":"2018-06-09","snapshot_path":"knowledge/versions/tech-lz4/2.md","migration_url":"https://pypi.org/pypi/lz4/json"},{"major":"3","status":"unknown","released_at":"2019-12-28"},{"major":"4","status":"current","released_at":"2022-02-14"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: LZ4 Bindings for Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:psutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists lz4 version 4.4.5 under license BSD License (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/lz4/json", "source_tier": "tier2_registry_advisory", "version_scope": "4.4.5", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 87,117,650 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/lz4", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms lz4 module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/lz4/json","source_tier":"tier2_registry_advisory","version_scope":"4.4.5","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:lz4: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/lz4/json).'
    source_url: https://pypi.org/pypi/lz4/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:lz4: PyPI requires_dist of lz4@4.4.5: pytest!=3.3.0; extra == "tests" (source: https://pypi.org/pypi/lz4/json).'
    source_url: https://pypi.org/pypi/lz4/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:psutil for tech:lz4: PyPI requires_dist of lz4@4.4.5: psutil; extra == "tests" (source: https://pypi.org/pypi/lz4/json).'
    source_url: https://pypi.org/pypi/lz4/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:lz4: PyPI requires_dist of lz4@4.4.5: pytest-cov; extra == "tests" (source: https://pypi.org/pypi/lz4/json).'
    source_url: https://pypi.org/pypi/lz4/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:lz4: PyPI requires_dist of lz4@4.4.5: sphinx>=1.6.0; extra == "docs" (source: https://pypi.org/pypi/lz4/json).'
    source_url: https://pypi.org/pypi/lz4/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/lz4/json). pypi releases: major 0 last published 2018-02-14; major 3 first published 2019-12-28; zero publishes since || pypi releases: major 1 last p…'
    source_url: https://pypi.org/pypi/lz4/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-010
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/python-lz4/python-lz4). README.rst: ''This package provides python bindings for the LZ4 compression library'' and ''cover the frame format, and the block format specificati…'
    source_url: https://github.com/python-lz4/python-lz4
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "lz4"
  install_command: "pip install lz4"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Jonathan Underwood
  type: unknown
---

# lz4

## Overview
LZ4 Bindings for Python.

## When to use
- You are working on a pypi project and need: LZ4 Bindings for Python.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install lz4
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.4.5 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists lz4 version 4.4.5 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/lz4/json | 2026-12-12 |
| `ev-002` | Demand evidence: 87,117,650 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/lz4 | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
