---
schema_version: "2.0.0"
id: "tech:filelock"
record_revision: 2
kind: "library"
name: "filelock"
aliases: []
summary: filelock is a platform-independent file locking library for Python, providing inter-process synchronization.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "filelock", github_repo: "tox-dev/filelock"}
links:
  official_site: "https://py-filelock.readthedocs.io"
  documentation: null
  repository: "https://github.com/tox-dev/filelock"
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
  note: "Listed on the PyPI registry at version 4.5.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.5.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2014-07-06"},{"major":"1","status":"eol","released_at":"2015-04-07","snapshot_path":"knowledge/versions/tech-filelock/1.md","migration_url":"https://pypi.org/pypi/filelock/json"},{"major":"2","status":"eol","released_at":"2015-05-29","snapshot_path":"knowledge/versions/tech-filelock/2.md","migration_url":"https://pypi.org/pypi/filelock/json"},{"major":"3","status":"unknown","released_at":"2018-01-05"},{"major":"4","status":"current","released_at":"2026-09-17"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A platform independent file lock."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:virtualenv
    relation: works_with
    status: verified
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists filelock version 4.5.1 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/filelock/json", "source_tier": "tier2_registry_advisory", "version_scope": "4.5.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 656,659,557 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/filelock", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms filelock module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/filelock/json","source_tier":"tier2_registry_advisory","version_scope":"4.5.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:filelock: versions.tracked_majors (source: https://pypi.org/pypi/filelock/json).'
    source_url: https://pypi.org/pypi/filelock/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:filelock: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/tox-dev/filelock).'
    source_url: https://github.com/tox-dev/filelock
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/filelock/json). pypi releases: major 0 last published 2015-03-25; major 3 first published 2018-01-05; zero publishes since || pypi releases: major 1 l…'
    source_url: https://pypi.org/pypi/filelock/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://py-filelock.readthedocs.io/en/latest/). Official docs: ''A platform-independent file locking library for Python, providing inter-process synchronization:'''
    source_url: https://py-filelock.readthedocs.io/en/latest/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:virtualenv for tech:filelock: Search-driven official filelock tutorials: ''virtualenv leans on this directly: its util/lock.py wraps FileLock in a counted subclass so nested acquisitions of the same…'
    source_url: https://py-filelock.readthedocs.io/en/stable/tutorials.html
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "filelock"
  install_command: "pip install filelock"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: tox-dev
  type: company
  url: https://github.com/tox-dev
---

# filelock

## Overview
A platform independent file lock.

## When to use
- You are working on a pypi project and need: A platform independent file lock.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install filelock
```

## Configuration and usage
See the upstream documentation at https://py-filelock.readthedocs.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.5.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists filelock version 4.5.1 under license MIT (accessed 2026-12-12). | pypi.org/pypi/filelock/json | 2026-12-12 |
| `ev-002` | Demand evidence: 656,659,557 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/filelock | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
