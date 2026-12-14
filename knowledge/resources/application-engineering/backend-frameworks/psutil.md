---
schema_version: "2.0.0"
id: "tech:psutil"
record_revision: 2
kind: "library"
name: "psutil"
aliases: []
summary: "Cross-platform lib for process and system monitoring."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["python"]
external_ids: {pypi_package: "psutil", github_repo: "giampaolo/psutil"}
links:
  official_site: null
  documentation: https://psutil.io
  repository: "https://github.com/giampaolo/psutil"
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
  note: "Listed on the PyPI registry at version 7.2.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.2.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2014-02-06"},{"major":"1","status":"eol","released_at":"2013-09-28","snapshot_path":"knowledge/versions/tech-psutil/1.md","migration_url":"https://pypi.org/pypi/psutil/json"},{"major":"2","status":"eol","released_at":"2014-03-10","snapshot_path":"knowledge/versions/tech-psutil/2.md","migration_url":"https://pypi.org/pypi/psutil/json"},{"major":"3","status":"eol","released_at":"2015-06-13","snapshot_path":"knowledge/versions/tech-psutil/3.md","migration_url":"https://pypi.org/pypi/psutil/json"},{"major":"4","status":"eol","released_at":"2016-02-17","snapshot_path":"knowledge/versions/tech-psutil/4.md","migration_url":"https://pypi.org/pypi/psutil/json"},{"major":"5","status":"unknown","released_at":"2016-11-06"},{"major":"6","status":"unknown","released_at":"2024-06-18"},{"major":"7","status":"current","released_at":"2025-02-13"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Cross-platform lib for process and system monitoring."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pytest-xdist
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:setuptools
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:wheel
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:coverage
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:ruff
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:virtualenv
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:colorama
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists psutil version 7.2.2 (accessed 2026-12-12); license terms were not captured as SPDX in this record.", "source_url": "https://pypi.org/pypi/psutil/json", "source_tier": "tier2_registry_advisory", "version_scope": "7.2.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 423,581,468 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/psutil", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "LICENSE file text in the project repository identifies BSD-3-Clause terms (accessed 2026-12-12).", "source_url": "https://raw.githubusercontent.com/giampaolo/psutil/HEAD/LICENSE", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: Repo About/Resources states BSD-3-Clause license; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/giampaolo/psutil", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-005","claim":"PyPI registry confirms psutil module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/psutil/json","source_tier":"tier2_registry_advisory","version_scope":"7.2.2","observed_at":"2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:psutil: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/psutil/json).'
    source_url: https://pypi.org/pypi/psutil/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: registry draft applied to tech:psutil: links.documentation (source: https://github.com/giampaolo/psutil).'
    source_url: https://github.com/giampaolo/psutil
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:psutil: PyPI requires_dist of psutil@7.2.2: pytest; extra == "dev" (source: https://pypi.org/pypi/psutil/json).'
    source_url: https://pypi.org/pypi/psutil/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pytest-xdist for tech:psutil: PyPI requires_dist of psutil@7.2.2: pytest-xdist; extra == "dev" (source: https://pypi.org/pypi/psutil/json).'
    source_url: https://pypi.org/pypi/psutil/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:setuptools for tech:psutil: PyPI requires_dist of psutil@7.2.2: setuptools; extra == "dev" (source: https://pypi.org/pypi/psutil/json).'
    source_url: https://pypi.org/pypi/psutil/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:wheel for tech:psutil: PyPI requires_dist of psutil@7.2.2: wheel; (os_name == "nt" and implementation_name != "pypy") and extra == "dev" (source: https://pypi.org/pypi/psutil/json).'
    source_url: https://pypi.org/pypi/psutil/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:coverage for tech:psutil: PyPI requires_dist of psutil@7.2.2: coverage; extra == "dev" (source: https://pypi.org/pypi/psutil/json).'
    source_url: https://pypi.org/pypi/psutil/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:psutil: PyPI requires_dist of psutil@7.2.2: packaging; extra == "dev" (source: https://pypi.org/pypi/psutil/json).'
    source_url: https://pypi.org/pypi/psutil/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:psutil: PyPI requires_dist of psutil@7.2.2: pytest-cov; extra == "dev" (source: https://pypi.org/pypi/psutil/json).'
    source_url: https://pypi.org/pypi/psutil/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:psutil: PyPI requires_dist of psutil@7.2.2: requests; extra == "dev" (source: https://pypi.org/pypi/psutil/json).'
    source_url: https://pypi.org/pypi/psutil/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:ruff for tech:psutil: PyPI requires_dist of psutil@7.2.2: ruff; extra == "dev" (source: https://pypi.org/pypi/psutil/json).'
    source_url: https://pypi.org/pypi/psutil/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:psutil: PyPI requires_dist of psutil@7.2.2: sphinx; extra == "dev" (source: https://pypi.org/pypi/psutil/json).'
    source_url: https://pypi.org/pypi/psutil/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:virtualenv for tech:psutil: PyPI requires_dist of psutil@7.2.2: virtualenv; extra == "dev" (source: https://pypi.org/pypi/psutil/json).'
    source_url: https://pypi.org/pypi/psutil/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:colorama for tech:psutil: PyPI requires_dist of psutil@7.2.2: colorama; os_name == "nt" and extra == "dev" (source: https://pypi.org/pypi/psutil/json).'
    source_url: https://pypi.org/pypi/psutil/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/psutil/json). pypi releases: major 0 last published 2014-02-06; major 3 first published 2015-06-13; zero publishes since || pypi releases: major 1 las…'
    source_url: https://pypi.org/pypi/psutil/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "psutil"
  install_command: "pip install psutil"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Giampaolo Rodola
  type: unknown
---

# psutil

## Overview
Cross-platform lib for process and system monitoring.

## When to use
- You are working on a pypi project and need: Cross-platform lib for process and system monitoring.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install psutil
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
- Latest stable recorded at creation: 7.2.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists psutil version 7.2.2 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/psutil/json | 2026-12-12 |
| `ev-002` | Demand evidence: 423,581,468 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/psutil | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
