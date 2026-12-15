---
schema_version: "2.0.0"
id: "tech:uritemplate"
record_revision: 3
kind: "library"
name: "uritemplate"
aliases: []
summary: "Implementation of RFC 6570 URI Templates."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["python"]
external_ids: {pypi_package: "uritemplate", github_repo: "python-hyper/uritemplate"}
links:
  official_site: "https://uritemplate.readthedocs.org"
  documentation: https://uritemplate.readthedocs.io/en/latest/
  repository: "https://github.com/python-hyper/uritemplate"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: BSD 3-Clause OR Apache-2.0
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "License section states Modified BSD license; repo also lists LICENSE.APACHE and LICENSE.BSD files; no price stated."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 4.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.2.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2012-05-11"},{"major":"2","status":"eol","released_at":"2016-08-30","snapshot_path":"knowledge/versions/tech-uritemplate/2.md","migration_url":"https://pypi.org/pypi/uritemplate/json"},{"major":"3","status":"eol","released_at":"2016-08-30","snapshot_path":"knowledge/versions/tech-uritemplate/3.md","migration_url":"https://pypi.org/pypi/uritemplate/json"},{"major":"4","status":"current","released_at":"2021-10-10"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Implementation of RFC 6570 URI Templates."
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
    status: conditional
    evidence_ids: ["ev-008"]
  - target_id: "tech:requests"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "uritemplate expands URI templates such as the GitHub API endpoint shown in its README, a pattern HTTP clients use for templated URLs."
    status: "verified"
    evidence_ids: ["ev-008"]
  - target_id: "tech:httpx"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "HTTPX is a Python HTTP client, and uritemplate expands RFC 6570 templates used to build templated endpoint URLs."
    status: "conditional"
    evidence_ids: ["ev-008", "ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official python-hyper/uritemplate LICENSE file states the software is available under either the Apache-2.0 or BSD licenses in LICENSE.APACHE and LICENSE.BSD.", source_url: "https://raw.githubusercontent.com/python-hyper/uritemplate/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official python-hyper/uritemplate release 4.2.0 is the uritemplate 4.2.0 release recorded for this package.", source_url: "https://github.com/python-hyper/uritemplate/releases/tag/4.2.0", source_tier: "tier1_official_primary", version_scope: "4.2.0", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "Official pricing page states: License section states Modified BSD license; repo also lists LICENSE.APACHE and LICENSE.BSD files; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/python-hyper/uritemplate", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official setup.cfg at tag 4.2.0 declares python_requires >=3.9 and takes the version from uritemplate.__version__.", source_url: "https://raw.githubusercontent.com/python-hyper/uritemplate/4.2.0/setup.cfg", source_tier: "tier1_official_primary", version_scope: "4.2.0", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official setup.cfg at tag 4.2.0 lists author Ian Stapleton Cordasco for uritemplate."
    source_url: "https://raw.githubusercontent.com/python-hyper/uritemplate/4.2.0/setup.cfg"
    source_tier: "tier1_official_primary"
    version_scope: "4.2.0"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official uritemplate documentation is published at uritemplate.readthedocs.io."
    source_url: "https://uritemplate.readthedocs.io/en/latest/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official python-hyper/uritemplate releases page lists the 4.x release history for this package."
    source_url: "https://github.com/python-hyper/uritemplate/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official uritemplate README describes it as a simple Python library for dealing with URI Templates."
    source_url: "https://raw.githubusercontent.com/python-hyper/uritemplate/HEAD/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official encode/httpx repository describes HTTPX as a fully featured HTTP client library for Python 3."
    source_url: "https://github.com/encode/httpx"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "uritemplate"
  install_command: "pip install uritemplate"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Ian Stapleton Cordasco
  type: unknown
---

# uritemplate

## Overview
Implementation of RFC 6570 URI Templates.

## When to use
- You are working on a pypi project and need: Implementation of RFC 6570 URI Templates.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install uritemplate
```

## Configuration and usage
See the upstream documentation at https://uritemplate.readthedocs.org; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists uritemplate version 4.2.0 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/uritemplate/json | 2026-12-12 |
| `ev-002` | Demand evidence: 139,883,161 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/uritemplate | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
