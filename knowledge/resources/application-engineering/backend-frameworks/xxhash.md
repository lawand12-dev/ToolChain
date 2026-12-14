---
schema_version: "2.0.0"
id: "tech:xxhash"
record_revision: 2
kind: "library"
name: "xxhash"
aliases: []
summary: xxhash is a Python binding for the xxHash library by Yann Collet, installed with pip install xxhash or conda install -c conda-forge python-xxhash.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["python"]
external_ids: {pypi_package: "xxhash", github_repo: "ifduyue/python-xxhash"}
links:
  official_site: null
  documentation: https://pypi.org/project/xxhash/
  repository: "https://github.com/ifduyue/python-xxhash"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "BSD-2-Clause"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "python-xxhash repo states Licensed under BSD 2-Clause License, per official repo page."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 4.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.1.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2014-07-30"},{"major":"1","status":"eol","released_at":"2017-02-10","snapshot_path":"knowledge/versions/tech-xxhash/1.md","migration_url":"https://pypi.org/pypi/xxhash/json"},{"major":"2","status":"eol","released_at":"2020-08-03","snapshot_path":"knowledge/versions/tech-xxhash/2.md","migration_url":"https://pypi.org/pypi/xxhash/json"},{"major":"3","status":"unknown","released_at":"2022-02-24"},{"major":"4","status":"current","released_at":"2026-08-12"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Python binding for xxHash."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: verified
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists xxhash version 4.1.0 (accessed 2026-12-12); license terms were not captured as SPDX in this record.", "source_url": "https://pypi.org/pypi/xxhash/json", "source_tier": "tier2_registry_advisory", "version_scope": "4.1.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 163,866,758 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/xxhash", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "LICENSE file text in the project repository identifies BSD-2-Clause terms (accessed 2026-12-12).", "source_url": "https://raw.githubusercontent.com/ifduyue/python-xxhash/HEAD/LICENSE", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: python-xxhash repo states Licensed under BSD 2-Clause License, per official repo page. (accessed 2026-12-12).", "source_url": "https://github.com/ifduyue/python-xxhash", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-005","claim":"PyPI registry confirms xxhash module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/xxhash/json","source_tier":"tier2_registry_advisory","version_scope":"4.1.0","observed_at":"2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:xxhash: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/xxhash/json).'
    source_url: https://pypi.org/pypi/xxhash/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: registry draft applied to tech:xxhash: links.documentation (source: https://github.com/ifduyue/python-xxhash).'
    source_url: https://github.com/ifduyue/python-xxhash
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/xxhash/json). pypi releases: major 0 last published 2017-02-10; major 2 first published 2020-08-03; zero publishes since || pypi releases: major 1 las…'
    source_url: https://pypi.org/pypi/xxhash/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-009
    claim: 'Staging draft evidence: relationship works_with tech:python for tech:xxhash: README: ''xxhash is a Python binding for the xxHash_ library by `Yann Collet`__.'' (source: https://raw.githubusercontent.com/ifduyue/python-xxhash/HEAD/README.rst).'
    source_url: https://raw.githubusercontent.com/ifduyue/python-xxhash/HEAD/README.rst
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-010
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/ifduyue/python-xxhash). README.rst: ''xxhash is a Python binding for the xxHash library by Yann Collet.''; installation shows ''pip install xxhash'' and ''conda install -c co…'
    source_url: https://github.com/ifduyue/python-xxhash
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "xxhash"
  install_command: "pip install xxhash"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Yue Du
  type: unknown
---

# xxhash

## Overview
Python binding for xxHash.

## When to use
- You are working on a pypi project and need: Python binding for xxHash.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install xxhash
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists xxhash version 4.1.0 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/xxhash/json | 2026-12-12 |
| `ev-002` | Demand evidence: 163,866,758 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/xxhash | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
