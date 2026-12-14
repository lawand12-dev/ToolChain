---
schema_version: "2.0.0"
id: "tech:python-socketio"
record_revision: 2
kind: "library"
name: "python-socketio"
aliases: []
summary: python-socketio implements Socket.IO clients and servers that can run standalone or integrated with a variety of Python web frameworks.
primary_category: "application-engineering"
subcategory: "realtime-communication"
tags: ["open-source"]
external_ids: {pypi_package: "python-socketio"}
links:
  official_site: "https://python-socketio.readthedocs.io/"
  documentation: null
  repository: https://code.miguelgrinberg.com/miguelgrinberg/python-socketio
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
  note: "Listed on the PyPI registry at version 5.19.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.19.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-07-15"},{"major":"1","status":"eol","released_at":"2016-01-17","snapshot_path":"knowledge/versions/tech-python-socketio/1.md","migration_url":"https://pypi.org/pypi/python-socketio/json"},{"major":"2","status":"eol","released_at":"2018-06-28","snapshot_path":"knowledge/versions/tech-python-socketio/2.md","migration_url":"https://pypi.org/pypi/python-socketio/json"},{"major":"3","status":"eol","released_at":"2018-12-22","snapshot_path":"knowledge/versions/tech-python-socketio/3.md","migration_url":"https://pypi.org/pypi/python-socketio/json"},{"major":"4","status":"unknown","released_at":"2019-03-09"},{"major":"5","status":"current","released_at":"2020-12-07"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Socket.IO server and client for Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:requests
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:websocket-client
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:aiohttp
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists python-socketio version 5.19.0 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/python-socketio/json", "source_tier": "tier2_registry_advisory", "version_scope": "5.19.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 28,474,783 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com).", "source_url": "https://pypistats.org/packages/python-socketio", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms python-socketio module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/python-socketio/json","source_tier":"tier2_registry_advisory","version_scope":"5.19.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:python-socketio: versions.tracked_majors (source: https://pypi.org/pypi/python-socketio/json).'
    source_url: https://pypi.org/pypi/python-socketio/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship integrates_with tech:requests for tech:python-socketio: PyPI extra "client" of python-socketio@5.20.0 optionally pulls in requests>=2.21.0 (source: https://pypi.org/pypi/python-socketio/json).'
    source_url: https://pypi.org/pypi/python-socketio/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship integrates_with tech:websocket-client for tech:python-socketio: PyPI extra "client" of python-socketio@5.20.0 optionally pulls in websocket-client>=0.54.0 (source: https://pypi.org/pypi/python-socketio/json).'
    source_url: https://pypi.org/pypi/python-socketio/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship integrates_with tech:aiohttp for tech:python-socketio: PyPI extra "asyncio-client" of python-socketio@5.20.0 optionally pulls in aiohttp>=3.4 (source: https://pypi.org/pypi/python-socketio/json).'
    source_url: https://pypi.org/pypi/python-socketio/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: registry draft applied to tech:python-socketio: maintainer.name, maintainer.type, maintainer.url (source: https://python-socketio.readthedocs.io/en/stable/).'
    source_url: https://python-socketio.readthedocs.io/en/stable/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/python-socketio/json). pypi releases: major 0 last published 2016-01-16; major 2 first published 2018-06-28; zero publishes since || pypi releases: ma…'
    source_url: https://pypi.org/pypi/python-socketio/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-010
    claim: 'Staging draft evidence: summary enriched from official page (source: https://python-socketio.readthedocs.io/). Official docs: ''This projects implements Socket.IO clients and servers that can run standalone or integrated with a variety of Python web framewor…'
    source_url: https://python-socketio.readthedocs.io/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "python-socketio"
  install_command: "pip install python-socketio"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Miguel Grinberg
  type: individual
  url: https://github.com/miguelgrinberg
---

# python-socketio

## Overview
Socket.IO server and client for Python.

## When to use
- You are working on a pypi project and need: Socket.IO server and client for Python.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install python-socketio
```

## Configuration and usage
See the upstream documentation at https://python-socketio.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 5.19.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists python-socketio version 5.19.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/python-socketio/json | 2026-12-12 |
| `ev-002` | Demand evidence: 28,474,783 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com). | pypistats.org/packages/python-socketio | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
