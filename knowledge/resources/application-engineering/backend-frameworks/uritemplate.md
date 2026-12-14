---
schema_version: "2.0.0"
id: "tech:uritemplate"
record_revision: 2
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists uritemplate version 4.2.0 (accessed 2026-12-12); license terms were not captured as SPDX in this record.", "source_url": "https://pypi.org/pypi/uritemplate/json", "source_tier": "tier2_registry_advisory", "version_scope": "4.2.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 139,883,161 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/uritemplate", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "Official pricing page states: License section states Modified BSD license; repo also lists LICENSE.APACHE and LICENSE.BSD files; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/python-hyper/uritemplate", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"PyPI registry confirms uritemplate module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/uritemplate/json","source_tier":"tier2_registry_advisory","version_scope":"4.2.0","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:uritemplate: versions.tracked_majors, license.spdx, maintainer.name, maintainer.type (source: https://pypi.org/pypi/uritemplate/json).'
    source_url: https://pypi.org/pypi/uritemplate/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:uritemplate: links.documentation (source: https://github.com/python-hyper/uritemplate).'
    source_url: https://github.com/python-hyper/uritemplate
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/uritemplate/json). pypi releases: major 0 last published 2013-08-28; major 2 first published 2016-08-20; zero publishes since || pypi releases: major…'
    source_url: https://pypi.org/pypi/uritemplate/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:python for tech:uritemplate: README heading ''uritemplate'' + ''Simple python library to deal with `URI Templates`_.'' (source: https://raw.githubusercontent.com/python-hyper/uritemplate/HEAD/README.rst).'
    source_url: https://raw.githubusercontent.com/python-hyper/uritemplate/HEAD/README.rst
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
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
