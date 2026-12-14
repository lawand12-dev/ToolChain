---
schema_version: "2.0.0"
id: "tech:taskiq"
record_revision: 2
kind: "library"
name: "taskiq"
aliases: []
summary: "Distributed task queue with full async support."
primary_category: "data-systems"
subcategory: "messaging-pipelines"
tags: ["open-source"]
external_ids: {pypi_package: "taskiq", github_repo: "taskiq-python/taskiq"}
links:
  official_site: "https://taskiq-python.github.io/"
  documentation: null
  repository: "https://github.com/taskiq-python/taskiq"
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
  note: "Listed on the PyPI registry at version 0.13.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.13.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2022-08-08"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Distributed task queue with full async support."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:aiohttp
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:anyio
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:pydantic
    relation: requires
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: tech:cbor2
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-009"]
  - target_id: tech:prometheus-client
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-010"]
  - target_id: tech:msgpack
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-011"]
  - target_id: tech:psutil
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-012"]
  - target_id: tech:orjson
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-013"]
  - target_id: tech:watchdog
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-014"]
  - target_id: tech:uvloop
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-015"]
  - target_id: tech:pyzmq
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-016"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists taskiq version 0.13.0 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/taskiq/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.13.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 2,371,765 PyPI downloads last month (pypistats.org); workflow territory surfaced via Context.dev web-search (docs.composio.dev providers list).", "source_url": "https://pypistats.org/packages/taskiq", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms taskiq module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/taskiq/json","source_tier":"tier2_registry_advisory","version_scope":"0.13.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:taskiq: versions.tracked_majors (source: https://pypi.org/pypi/taskiq/json).'
    source_url: https://pypi.org/pypi/taskiq/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:taskiq: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/taskiq-python/taskiq).'
    source_url: https://github.com/taskiq-python/taskiq
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:aiohttp for tech:taskiq: PyPI requires_dist of taskiq@0.13.0: aiohttp>=3 (source: https://pypi.org/pypi/taskiq/json).'
    source_url: https://pypi.org/pypi/taskiq/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:anyio for tech:taskiq: PyPI requires_dist of taskiq@0.13.0: anyio>=4 (source: https://pypi.org/pypi/taskiq/json).'
    source_url: https://pypi.org/pypi/taskiq/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:taskiq: PyPI requires_dist of taskiq@0.13.0: pydantic<3.0,>=2.5 (source: https://pypi.org/pypi/taskiq/json).'
    source_url: https://pypi.org/pypi/taskiq/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: relationship integrates_with tech:cbor2 for tech:taskiq: PyPI extra "cbor" of taskiq@0.13.0 optionally pulls in cbor2>=5 (source: https://pypi.org/pypi/taskiq/json).'
    source_url: https://pypi.org/pypi/taskiq/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-010
    claim: 'Staging draft evidence: relationship integrates_with tech:prometheus-client for tech:taskiq: PyPI extra "metrics" of taskiq@0.13.0 optionally pulls in prometheus-client>=0 (source: https://pypi.org/pypi/taskiq/json).'
    source_url: https://pypi.org/pypi/taskiq/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-011
    claim: 'Staging draft evidence: relationship integrates_with tech:msgpack for tech:taskiq: PyPI extra "msgpack" of taskiq@0.13.0 optionally pulls in msgpack>=1.0.7 (source: https://pypi.org/pypi/taskiq/json).'
    source_url: https://pypi.org/pypi/taskiq/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-012
    claim: 'Staging draft evidence: relationship integrates_with tech:psutil for tech:taskiq: PyPI extra "opentelemetry" of taskiq@0.13.0 optionally pulls in psutil>=7 (source: https://pypi.org/pypi/taskiq/json).'
    source_url: https://pypi.org/pypi/taskiq/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-013
    claim: 'Staging draft evidence: relationship integrates_with tech:orjson for tech:taskiq: PyPI extra "orjson" of taskiq@0.13.0 optionally pulls in orjson>=3 (source: https://pypi.org/pypi/taskiq/json).'
    source_url: https://pypi.org/pypi/taskiq/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-014
    claim: 'Staging draft evidence: relationship integrates_with tech:watchdog for tech:taskiq: PyPI extra "reload" of taskiq@0.13.0 optionally pulls in watchdog>=4 (source: https://pypi.org/pypi/taskiq/json).'
    source_url: https://pypi.org/pypi/taskiq/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-015
    claim: 'Staging draft evidence: relationship integrates_with tech:uvloop for tech:taskiq: PyPI extra "uv" of taskiq@0.13.0 optionally pulls in uvloop<1,>=0.16.0 (source: https://pypi.org/pypi/taskiq/json).'
    source_url: https://pypi.org/pypi/taskiq/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-016
    claim: 'Staging draft evidence: relationship integrates_with tech:pyzmq for tech:taskiq: PyPI extra "zmq" of taskiq@0.13.0 optionally pulls in pyzmq>=26 (source: https://pypi.org/pypi/taskiq/json).'
    source_url: https://pypi.org/pypi/taskiq/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "taskiq"
  install_command: "pip install taskiq"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: taskiq-python
  type: company
  url: https://github.com/taskiq-python
---

# taskiq

## Overview
Distributed task queue with full async support.

## When to use
- You are working on a pypi project and need: Distributed task queue with full async support.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install taskiq
```

## Configuration and usage
See the upstream documentation at https://taskiq-python.github.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.13.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists taskiq version 0.13.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/taskiq/json | 2026-12-12 |
| `ev-002` | Demand evidence: 2,371,765 PyPI downloads last month (pypistats.org); workflow territory surfaced via Context.dev web-search (docs.composio.dev providers list). | pypistats.org/packages/taskiq | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
