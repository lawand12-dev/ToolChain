---
schema_version: "2.0.0"
id: "tech:gitpython"
record_revision: 2
kind: "library"
name: "GitPython"
aliases: []
summary: "GitPython is a Python library used to interact with Git repositories."
primary_category: "developer-tools"
subcategory: "git-code-review"
tags: ["python"]
external_ids: {pypi_package: "gitpython", github_repo: "gitpython-developers/GitPython"}
links:
  official_site: "https://gitpython.readthedocs.io/en/stable/"
  documentation: null
  repository: "https://github.com/gitpython-developers/GitPython"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "BSD-3-Clause"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "LICENSE section: 3-Clause BSD License; no price stated."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 3.2.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.2.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2010-03-21"},{"major":"1","status":"eol","released_at":"2015-04-08","snapshot_path":"knowledge/versions/tech-gitpython/1.md","migration_url":"https://pypi.org/pypi/gitpython/json"},{"major":"2","status":"unknown","released_at":"2016-04-22"},{"major":"3","status":"current","released_at":"2019-08-12"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: GitPython is a Python library used to interact with Git repositories."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:coverage
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:mypy
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:pytest-mock
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists gitpython version 3.2.1 (accessed 2026-12-12); license terms were not captured as SPDX in this record.", "source_url": "https://pypi.org/pypi/gitpython/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.2.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 143,238,974 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/gitpython", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "LICENSE file text in the project repository identifies BSD-3-Clause terms (accessed 2026-12-12).", "source_url": "https://raw.githubusercontent.com/gitpython-developers/GitPython/HEAD/LICENSE", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: LICENSE section: 3-Clause BSD License; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/gitpython-developers/GitPython", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-005","claim":"PyPI registry confirms gitpython module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/gitpython/json","source_tier":"tier2_registry_advisory","version_scope":"3.2.1","observed_at":"2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:gitpython: versions.tracked_majors (source: https://pypi.org/pypi/gitpython/json).'
    source_url: https://pypi.org/pypi/gitpython/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: registry draft applied to tech:gitpython: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/gitpython-developers/GitPython).'
    source_url: https://github.com/gitpython-developers/GitPython
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:coverage for tech:gitpython: PyPI requires_dist of gitpython@3.2.1: coverage[toml]; extra == "test" (source: https://pypi.org/pypi/gitpython/json).'
    source_url: https://pypi.org/pypi/gitpython/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:mypy for tech:gitpython: PyPI requires_dist of gitpython@3.2.1: mypy==1.18.2; python_version >= "3.9" and extra == "test" (source: https://pypi.org/pypi/gitpython/json).'
    source_url: https://pypi.org/pypi/gitpython/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:gitpython: PyPI requires_dist of gitpython@3.2.1: pytest>=7.3.1; extra == "test" (source: https://pypi.org/pypi/gitpython/json).'
    source_url: https://pypi.org/pypi/gitpython/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:gitpython: PyPI requires_dist of gitpython@3.2.1: pytest-cov; extra == "test" (source: https://pypi.org/pypi/gitpython/json).'
    source_url: https://pypi.org/pypi/gitpython/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:pytest-mock for tech:gitpython: PyPI requires_dist of gitpython@3.2.1: pytest-mock; extra == "test" (source: https://pypi.org/pypi/gitpython/json).'
    source_url: https://pypi.org/pypi/gitpython/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/gitpython/json). pypi releases: major 0 last published 2015-04-08; major 2 first published 2016-04-22; zero publishes since || pypi releases: major 1…'
    source_url: https://pypi.org/pypi/gitpython/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "gitpython"
  install_command: "pip install gitpython"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: gitpython-developers
  type: company
  url: https://github.com/gitpython-developers
---

# GitPython

## Overview
GitPython is a Python library used to interact with Git repositories.

## When to use
- You are working on a pypi project and need: GitPython is a Python library used to interact with Git repositories.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install gitpython
```

## Configuration and usage
See the upstream documentation at https://gitpython.readthedocs.io/en/stable/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.2.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists gitpython version 3.2.1 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/gitpython/json | 2026-12-12 |
| `ev-002` | Demand evidence: 143,238,974 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/gitpython | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
