---
schema_version: "2.0.0"
id: "tech:loguru"
record_revision: 2
kind: "library"
name: "loguru"
aliases: []
summary: Loguru is a library which aims to bring enjoyable logging in Python and to make Python logging less painful.
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source"]
external_ids: {pypi_package: "loguru", github_repo: "Delgan/loguru"}
links:
  official_site: "https://loguru.readthedocs.io/en/stable/index.html"
  documentation: https://loguru.readthedocs.io
  repository: "https://github.com/Delgan/loguru"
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
  note: "Listed on the PyPI registry at version 0.8.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.8.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2018-12-07"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Python logging made (stupidly) simple."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:colorama
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:tox
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:mypy
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:build
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists loguru version 0.8.0 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/loguru/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.8.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 101,405,731 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/loguru", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms loguru module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/loguru/json","source_tier":"tier2_registry_advisory","version_scope":"0.8.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:loguru: versions.tracked_majors (source: https://pypi.org/pypi/loguru/json).'
    source_url: https://pypi.org/pypi/loguru/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:loguru: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/Delgan/loguru).'
    source_url: https://github.com/Delgan/loguru
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:colorama for tech:loguru: PyPI requires_dist of loguru@0.8.0: colorama>=0.3.4; sys_platform == "win32" (source: https://pypi.org/pypi/loguru/json).'
    source_url: https://pypi.org/pypi/loguru/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:tox for tech:loguru: PyPI requires_dist of loguru@0.8.0: tox==3.27.1; extra == "dev" and python_version < "3.8" (source: https://pypi.org/pypi/loguru/json).'
    source_url: https://pypi.org/pypi/loguru/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:loguru: PyPI requires_dist of loguru@0.8.0: pytest==6.1.2; extra == "dev" and python_version < "3.8" (source: https://pypi.org/pypi/loguru/json).'
    source_url: https://pypi.org/pypi/loguru/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:loguru: PyPI requires_dist of loguru@0.8.0: pytest-cov==2.12.1; extra == "dev" and python_version < "3.8" (source: https://pypi.org/pypi/loguru/json).'
    source_url: https://pypi.org/pypi/loguru/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:mypy for tech:loguru: PyPI requires_dist of loguru@0.8.0: mypy==v0.910; extra == "dev" and python_version < "3.6" (source: https://pypi.org/pypi/loguru/json).'
    source_url: https://pypi.org/pypi/loguru/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:loguru: PyPI requires_dist of loguru@0.8.0: Sphinx==8.2.1; extra == "dev" and python_version >= "3.11" (source: https://pypi.org/pypi/loguru/json).'
    source_url: https://pypi.org/pypi/loguru/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:build for tech:loguru: PyPI requires_dist of loguru@0.8.0: build==1.6.1; extra == "dev" and python_version >= "3.11" (source: https://pypi.org/pypi/loguru/json).'
    source_url: https://pypi.org/pypi/loguru/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: summary enriched from official page (source: https://loguru.readthedocs.io/en/stable/index.html). Official docs: ''Loguru is a library which aims to bring enjoyable logging in Python.'' and ''this library is intended to make Python logg…'
    source_url: https://loguru.readthedocs.io/en/stable/index.html
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "loguru"
  install_command: "pip install loguru"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Delgan
  type: unknown
  url: https://github.com/Delgan
---

# loguru

## Overview
Python logging made (stupidly) simple.

## When to use
- You are working on a pypi project and need: Python logging made (stupidly) simple.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install loguru
```

## Configuration and usage
See the upstream documentation at https://loguru.readthedocs.io/en/stable/index.html; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.8.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists loguru version 0.8.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/loguru/json | 2026-12-12 |
| `ev-002` | Demand evidence: 101,405,731 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/loguru | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
