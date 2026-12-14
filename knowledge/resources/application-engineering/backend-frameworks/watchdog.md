---
schema_version: "2.0.0"
id: "tech:watchdog"
record_revision: 2
kind: "library"
name: "watchdog"
aliases: []
summary: 'watchdog provides a Python API and shell utilities to monitor file system events: schedule an event handler on paths with an Observer, recursively or as a context manager.'
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["python"]
external_ids: {pypi_package: "watchdog", github_repo: "gorakhargosh/watchdog"}
links:
  official_site: "https://python-watchdog.readthedocs.io/en/stable/"
  documentation: null
  repository: "https://github.com/gorakhargosh/watchdog"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Licensing section: Watchdog is licensed under the Apache License, version 2.0; no price stated."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 7.1.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.1.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-01-20"},{"major":"1","status":"eol","released_at":"2020-12-10","snapshot_path":"knowledge/versions/tech-watchdog/1.md","migration_url":"https://pypi.org/pypi/watchdog/json"},{"major":"2","status":"eol","released_at":"2021-02-11","snapshot_path":"knowledge/versions/tech-watchdog/2.md","migration_url":"https://pypi.org/pypi/watchdog/json"},{"major":"3","status":"eol","released_at":"2023-03-20","snapshot_path":"knowledge/versions/tech-watchdog/3.md","migration_url":"https://pypi.org/pypi/watchdog/json"},{"major":"4","status":"unknown","released_at":"2024-02-06"},{"major":"5","status":"unknown","released_at":"2024-08-26"},{"major":"6","status":"unknown","released_at":"2024-11-01"},{"major":"7","status":"current","released_at":"2026-10-31"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Filesystem events monitoring."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pyyaml
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists watchdog version 7.1.1 (accessed 2026-12-12); license terms were not captured as SPDX in this record.", "source_url": "https://pypi.org/pypi/watchdog/json", "source_tier": "tier2_registry_advisory", "version_scope": "7.1.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 111,116,821 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/watchdog", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "LICENSE file text in the project repository identifies Apache-2.0 terms (accessed 2026-12-12).", "source_url": "https://raw.githubusercontent.com/gorakhargosh/watchdog/HEAD/COPYING", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: Licensing section: Watchdog is licensed under the Apache License, version 2.0; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/gorakhargosh/watchdog", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-005","claim":"PyPI registry confirms watchdog module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/watchdog/json","source_tier":"tier2_registry_advisory","version_scope":"7.1.1","observed_at":"2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:watchdog: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/watchdog/json).'
    source_url: https://pypi.org/pypi/watchdog/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship integrates_with tech:pyyaml for tech:watchdog: PyPI extra "watchmedo" of watchdog@7.1.1 optionally pulls in PyYAML>=3.10 (source: https://pypi.org/pypi/watchdog/json).'
    source_url: https://pypi.org/pypi/watchdog/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/watchdog/json). pypi releases: major 0 last published 2021-07-05; major 3 first published 2023-03-20; zero publishes since || pypi releases: major 1 l…'
    source_url: https://pypi.org/pypi/watchdog/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-009
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/gorakhargosh/watchdog). README.rst: ''Python API and shell utilities to monitor file system events.''; example uses observer.schedule(event_handler, path, recursive=True)…'
    source_url: https://github.com/gorakhargosh/watchdog
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "watchdog"
  install_command: "pip install watchdog"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Mickaël Schoentgen
  type: unknown
---

# watchdog

## Overview
Filesystem events monitoring.

## When to use
- You are working on a pypi project and need: Filesystem events monitoring.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install watchdog
```

## Configuration and usage
See the upstream documentation at https://python-watchdog.readthedocs.io/en/stable/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 7.1.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists watchdog version 7.1.1 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/watchdog/json | 2026-12-12 |
| `ev-002` | Demand evidence: 111,116,821 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/watchdog | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
