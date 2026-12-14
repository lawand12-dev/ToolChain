---
schema_version: "2.0.0"
id: "tech:mmh3"
record_revision: 2
kind: "library"
name: "mmh3"
aliases: []
summary: "Python extension for MurmurHash (MurmurHash3), a set of fast and robust hash functions."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "mmh3", github_repo: "hajimes/mmh3"}
links:
  official_site: "https://mmh3.readthedocs.io/"
  documentation: https://pypi.org/project/mmh3/
  repository: "https://github.com/hajimes/mmh3"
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
  note: "Listed on the PyPI registry at version 5.3.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.3.2","lts":null,"tracked_majors":[{"major":"2","status":"eol","released_at":"2011-06-07"},{"major":"3","status":"eol","released_at":"2021-02-23","snapshot_path":"knowledge/versions/tech-mmh3/3.md","migration_url":"https://pypi.org/pypi/mmh3/json"},{"major":"4","status":"unknown","released_at":"2023-05-22"},{"major":"5","status":"current","released_at":"2024-09-18"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Python extension for MurmurHash (MurmurHash3), a set of fast and robust hash functions."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:ruff
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:mypy
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:xxhash
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists mmh3 version 5.3.2 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/mmh3/json", "source_tier": "tier2_registry_advisory", "version_scope": "5.3.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 71,498,533 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/mmh3", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms mmh3 module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/mmh3/json","source_tier":"tier2_registry_advisory","version_scope":"5.3.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:mmh3: versions.tracked_majors (source: https://pypi.org/pypi/mmh3/json).'
    source_url: https://pypi.org/pypi/mmh3/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:mmh3: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/hajimes/mmh3).'
    source_url: https://github.com/hajimes/mmh3
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:mmh3: PyPI requires_dist of mmh3@5.3.2: pytest==9.2.0; extra == "test" (source: https://pypi.org/pypi/mmh3/json).'
    source_url: https://pypi.org/pypi/mmh3/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:ruff for tech:mmh3: PyPI requires_dist of mmh3@5.3.2: ruff==0.17.6; extra == "lint" (source: https://pypi.org/pypi/mmh3/json).'
    source_url: https://pypi.org/pypi/mmh3/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:mypy for tech:mmh3: PyPI requires_dist of mmh3@5.3.2: mypy==2.4.1; extra == "type" (source: https://pypi.org/pypi/mmh3/json).'
    source_url: https://pypi.org/pypi/mmh3/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:mmh3: PyPI requires_dist of mmh3@5.3.2: sphinx==8.2.3; extra == "docs" (source: https://pypi.org/pypi/mmh3/json).'
    source_url: https://pypi.org/pypi/mmh3/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:xxhash for tech:mmh3: PyPI requires_dist of mmh3@5.3.2: xxhash==4.1.0; extra == "benchmark" (source: https://pypi.org/pypi/mmh3/json).'
    source_url: https://pypi.org/pypi/mmh3/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:matplotlib for tech:mmh3: PyPI requires_dist of mmh3@5.3.2: matplotlib==3.10.9; extra == "plot" (source: https://pypi.org/pypi/mmh3/json).'
    source_url: https://pypi.org/pypi/mmh3/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:mmh3: PyPI requires_dist of mmh3@5.3.2: pandas==3.0.1; extra == "plot" (source: https://pypi.org/pypi/mmh3/json).'
    source_url: https://pypi.org/pypi/mmh3/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/mmh3/json). pypi releases: major 2 last published 2017-10-31; major 3 first published 2021-02-23; zero publishes since || pypi releases: major 3 last…'
    source_url: https://pypi.org/pypi/mmh3/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "mmh3"
  install_command: "pip install mmh3"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: hajimes
  type: unknown
  url: https://github.com/hajimes
---

# mmh3

## Overview
Python extension for MurmurHash (MurmurHash3), a set of fast and robust hash functions.

## When to use
- You are working on a pypi project and need: Python extension for MurmurHash (MurmurHash3), a set of fast and robust hash functions.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install mmh3
```

## Configuration and usage
See the upstream documentation at https://mmh3.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 5.3.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists mmh3 version 5.3.2 under license MIT (accessed 2026-12-12). | pypi.org/pypi/mmh3/json | 2026-12-12 |
| `ev-002` | Demand evidence: 71,498,533 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/mmh3 | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
