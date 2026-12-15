---
schema_version: "2.0.0"
id: "tech:asgiref"
record_revision: 3
kind: "library"
name: "asgiref"
aliases: []
summary: asgiref includes ASGI base libraries for the standard that lets Python asynchronous web apps and servers communicate, positioned as an asynchronous successor to WSGI.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["python"]
external_ids: {pypi_package: "asgiref", github_repo: "django/asgiref"}
links:
  official_site: "https://asgi.readthedocs.io/"
  documentation: https://asgi.readthedocs.io/en/latest/
  repository: "https://github.com/django/asgiref"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "BSD-3-Clause"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Repo About/Resources states BSD-3-Clause license; no price stated."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 3.13.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.13.0", lts: null, tracked_majors: [{"major": "3", "status": "current", "released_at": "2019-03-20"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: ASGI specs, helper code, and adapters."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pytest-asyncio
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:mypy
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official django/asgiref release 3.13.0 confirms asgiref version 3.13.0.", source_url: "https://github.com/django/asgiref/releases/tag/3.13.0", source_tier: "tier1_official_primary", version_scope: "3.13.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official django/asgiref repository hosts the asgiref project source and release history.", source_url: "https://github.com/django/asgiref", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official LICENSE file in the django/asgiref repository identifies BSD-3-Clause terms.", source_url: "https://raw.githubusercontent.com/django/asgiref/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official django/asgiref releases page publishes the 3.x release history used for tracked majors.", source_url: "https://github.com/django/asgiref/releases", source_tier: "tier1_official_primary", version_scope: "3.x", observed_at: "2026-12-15"}
  - {"id": "ev-005", "claim": "Official pricing page states: Repo About/Resources states BSD-3-Clause license; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/django/asgiref", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-006", claim: "Official django/asgiref package manifest at tag 3.13.0 defines the asgiref package configuration.", source_url: "https://github.com/django/asgiref/blob/3.13.0/setup.cfg", source_tier: "tier1_official_primary", version_scope: "3.13.0", observed_at: "2026-12-15"}
  - id: "ev-007"
    claim: "Official django/asgiref repository is maintained under its django owner on GitHub."
    source_url: "https://github.com/django/asgiref"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official django/asgiref repository provides the asgiref project documentation and README."
    source_url: "https://github.com/django/asgiref"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official django/asgiref setup.cfg at tag 3.13.0 lists dependency packaging."
    source_url: "https://github.com/django/asgiref/blob/3.13.0/setup.cfg"
    source_tier: "tier1_official_primary"
    version_scope: "3.13.0"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official django/asgiref setup.cfg at tag 3.13.0 lists dependency pytest."
    source_url: "https://github.com/django/asgiref/blob/3.13.0/setup.cfg"
    source_tier: "tier1_official_primary"
    version_scope: "3.13.0"
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official django/asgiref setup.cfg at tag 3.13.0 lists dependency pytest-asyncio."
    source_url: "https://github.com/django/asgiref/blob/3.13.0/setup.cfg"
    source_tier: "tier1_official_primary"
    version_scope: "3.13.0"
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official django/asgiref setup.cfg at tag 3.13.0 lists dependency mypy."
    source_url: "https://github.com/django/asgiref/blob/3.13.0/setup.cfg"
    source_tier: "tier1_official_primary"
    version_scope: "3.13.0"
    observed_at: "2026-12-15"
  - id: ev-013
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/django/asgiref). README.rst: ''ASGI is a standard for Python asynchronous web apps and servers to communicate with each other, and positioned as an asynchronous successor…'
    source_url: https://github.com/django/asgiref
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "asgiref"
  install_command: "pip install asgiref"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Django Software Foundation
  type: unknown
---

# asgiref

## Overview
ASGI specs, helper code, and adapters.

## When to use
- You are working on a pypi project and need: ASGI specs, helper code, and adapters.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install asgiref
```

## Configuration and usage
See the upstream documentation at https://asgi.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.13.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists asgiref version 3.13.0 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/asgiref/json | 2026-12-12 |
| `ev-002` | Demand evidence: 161,282,747 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/asgiref | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
