---
schema_version: "2.0.0"
id: "tech:greenlet"
record_revision: 2
kind: "library"
name: "greenlet"
aliases: []
summary: "Lightweight in-process concurrent programming."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "greenlet", github_repo: "python-greenlet/greenlet"}
links:
  official_site: "https://greenlet.readthedocs.io"
  documentation: null
  repository: "https://github.com/python-greenlet/greenlet"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT AND PSF-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT AND PSF-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 3.5.6 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.5.6","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2006-01-10"},{"major":"1","status":"unknown","released_at":"2021-01-13"},{"major":"2","status":"unknown","released_at":"2022-10-31"},{"major":"3","status":"current","released_at":"2023-10-02"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Lightweight in-process concurrent programming."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT AND PSF-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:psutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:setuptools
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists greenlet version 3.5.6 under license MIT AND PSF-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/greenlet/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.5.6", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 436,009,880 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/greenlet", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms greenlet module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/greenlet/json","source_tier":"tier2_registry_advisory","version_scope":"3.5.6","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:greenlet: versions.tracked_majors (source: https://pypi.org/pypi/greenlet/json).'
    source_url: https://pypi.org/pypi/greenlet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:greenlet: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/python-greenlet/greenlet).'
    source_url: https://github.com/python-greenlet/greenlet
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:greenlet: PyPI requires_dist of greenlet@3.5.6: Sphinx; extra == "docs" (source: https://pypi.org/pypi/greenlet/json).'
    source_url: https://pypi.org/pypi/greenlet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:psutil for tech:greenlet: PyPI requires_dist of greenlet@3.5.6: psutil; extra == "test" (source: https://pypi.org/pypi/greenlet/json).'
    source_url: https://pypi.org/pypi/greenlet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:setuptools for tech:greenlet: PyPI requires_dist of greenlet@3.5.6: setuptools; extra == "test" (source: https://pypi.org/pypi/greenlet/json).'
    source_url: https://pypi.org/pypi/greenlet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/greenlet/json). pypi releases: major 0 last published 2020-09-22; major 2 first published 2022-01-20; zero publishes since'
    source_url: https://pypi.org/pypi/greenlet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "greenlet"
  install_command: "pip install greenlet"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: python-greenlet
  type: company
  url: https://github.com/python-greenlet
---

# greenlet

## Overview
Lightweight in-process concurrent programming.

## When to use
- You are working on a pypi project and need: Lightweight in-process concurrent programming.

## When to avoid
- Your license policy cannot accept MIT AND PSF-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install greenlet
```

## Configuration and usage
See the upstream documentation at https://greenlet.readthedocs.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.5.6 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists greenlet version 3.5.6 under license MIT AND PSF-2.0 (accessed 2026-12-12). | pypi.org/pypi/greenlet/json | 2026-12-12 |
| `ev-002` | Demand evidence: 436,009,880 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/greenlet | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
