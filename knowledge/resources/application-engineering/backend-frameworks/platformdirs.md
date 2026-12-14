---
schema_version: "2.0.0"
id: "tech:platformdirs"
record_revision: 2
kind: "library"
name: "platformdirs"
aliases: []
summary: "A small Python package for determining appropriate platform-specific dirs, e.g. a `user data dir`."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "platformdirs", github_repo: "tox-dev/platformdirs"}
links:
  official_site: "https://platformdirs.readthedocs.io"
  documentation: null
  repository: "https://github.com/tox-dev/platformdirs"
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
  note: "Listed on the PyPI registry at version 4.14.10 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "4.14.10", lts: null, tracked_majors: [{major: "2", status: "unknown", released_at: "2021-07-12"}, {major: "3", status: "unknown", released_at: "2023-02-06"}, {major: "4", status: "current", released_at: "2023-11-10"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A small Python package for determining appropriate platform-specific dirs, e.g. a `user data dir`."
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
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists platformdirs version 4.14.10 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/platformdirs/json", "source_tier": "tier2_registry_advisory", "version_scope": "4.14.10", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 718,939,343 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/platformdirs", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms platformdirs module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/platformdirs/json","source_tier":"tier2_registry_advisory","version_scope":"4.14.10","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:platformdirs: versions.tracked_majors (source: https://pypi.org/pypi/platformdirs/json).'
    source_url: https://pypi.org/pypi/platformdirs/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:platformdirs: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/tox-dev/platformdirs).'
    source_url: https://github.com/tox-dev/platformdirs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:python for tech:platformdirs: README heading ''# platformdirs'' + ''A Python package for determining platform-specific directories (e.g. user data, config, cache, logs).'' (source:…'
    source_url: https://raw.githubusercontent.com/tox-dev/platformdirs/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "platformdirs"
  install_command: "pip install platformdirs"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: tox-dev
  type: company
  url: https://github.com/tox-dev
---

# platformdirs

## Overview
A small Python package for determining appropriate platform-specific dirs, e.g. a `user data dir`.

## When to use
- You are working on a pypi project and need: A small Python package for determining appropriate platform-specific dirs, e.g. a `user data dir`.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install platformdirs
```

## Configuration and usage
See the upstream documentation at https://platformdirs.readthedocs.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.14.10 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists platformdirs version 4.14.10 under license MIT (accessed 2026-12-12). | pypi.org/pypi/platformdirs/json | 2026-12-12 |
| `ev-002` | Demand evidence: 718,939,343 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/platformdirs | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
