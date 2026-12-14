---
schema_version: "2.0.0"
id: "tech:cattrs"
record_revision: 2
kind: "library"
name: "cattrs"
aliases: []
summary: "Composable complex class support for attrs and dataclasses."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "cattrs", github_repo: "python-attrs/cattrs"}
links:
  official_site: "https://catt.rs/en/stable/"
  documentation: https://catt.rs
  repository: "https://github.com/python-attrs/cattrs"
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
  note: "Listed on the PyPI registry at version 26.2.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"26.2.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2017-12-11"},{"major":"1","status":"eol","released_at":"2020-01-03","snapshot_path":"knowledge/versions/tech-cattrs/1.md","migration_url":"https://pypi.org/pypi/cattrs/json"},{"major":"22","status":"eol","released_at":"2022-04-03","snapshot_path":"knowledge/versions/tech-cattrs/22.md","migration_url":"https://pypi.org/pypi/cattrs/json"},{"major":"23","status":"eol","released_at":"2023-05-30","snapshot_path":"knowledge/versions/tech-cattrs/23.md","migration_url":"https://pypi.org/pypi/cattrs/json"},{"major":"24","status":"unknown","released_at":"2024-08-28"},{"major":"25","status":"unknown","released_at":"2025-05-31"},{"major":"26","status":"current","released_at":"2026-02-18"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Composable complex class support for attrs and dataclasses."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:attrs
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pymongo
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:cbor2
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:msgpack
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:orjson
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:tomlkit
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:tomli-w
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:tomli
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:ujson
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists cattrs version 26.2.1 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/cattrs/json", "source_tier": "tier2_registry_advisory", "version_scope": "26.2.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 35,460,058 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com).", "source_url": "https://pypistats.org/packages/cattrs", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms cattrs module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/cattrs/json","source_tier":"tier2_registry_advisory","version_scope":"26.2.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:cattrs: versions.tracked_majors (source: https://pypi.org/pypi/cattrs/json).'
    source_url: https://pypi.org/pypi/cattrs/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:cattrs: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/python-attrs/cattrs).'
    source_url: https://github.com/python-attrs/cattrs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:attrs for tech:cattrs: PyPI requires_dist of cattrs@26.2.1: attrs>=25.4.0 (source: https://pypi.org/pypi/cattrs/json).'
    source_url: https://pypi.org/pypi/cattrs/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pymongo for tech:cattrs: PyPI requires_dist of cattrs@26.2.1: pymongo>=4.4.0; extra == "bson" (source: https://pypi.org/pypi/cattrs/json).'
    source_url: https://pypi.org/pypi/cattrs/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:cbor2 for tech:cattrs: PyPI requires_dist of cattrs@26.2.1: cbor2>=5.4.6; extra == "cbor2" (source: https://pypi.org/pypi/cattrs/json).'
    source_url: https://pypi.org/pypi/cattrs/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:msgpack for tech:cattrs: PyPI requires_dist of cattrs@26.2.1: msgpack>=1.0.5; extra == "msgpack" (source: https://pypi.org/pypi/cattrs/json).'
    source_url: https://pypi.org/pypi/cattrs/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:orjson for tech:cattrs: PyPI requires_dist of cattrs@26.2.1: orjson>=3.11.3; implementation_name == "cpython" and extra == "orjson" (source: https://pypi.org/pypi/cattrs/json).'
    source_url: https://pypi.org/pypi/cattrs/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:cattrs: PyPI requires_dist of cattrs@26.2.1: pyyaml>=6.0; extra == "pyyaml" (source: https://pypi.org/pypi/cattrs/json).'
    source_url: https://pypi.org/pypi/cattrs/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:tomlkit for tech:cattrs: PyPI requires_dist of cattrs@26.2.1: tomlkit>=0.11.8; extra == "tomlkit" (source: https://pypi.org/pypi/cattrs/json).'
    source_url: https://pypi.org/pypi/cattrs/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:tomli-w for tech:cattrs: PyPI requires_dist of cattrs@26.2.1: tomli-w>=1.1.0; extra == "tomllib" (source: https://pypi.org/pypi/cattrs/json).'
    source_url: https://pypi.org/pypi/cattrs/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:tomli for tech:cattrs: PyPI requires_dist of cattrs@26.2.1: tomli>=1.1.0; python_version < "3.11" and extra == "tomllib" (source: https://pypi.org/pypi/cattrs/json).'
    source_url: https://pypi.org/pypi/cattrs/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:ujson for tech:cattrs: PyPI requires_dist of cattrs@26.2.1: ujson>=5.10.0; extra == "ujson" (source: https://pypi.org/pypi/cattrs/json).'
    source_url: https://pypi.org/pypi/cattrs/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/cattrs/json). pypi releases: major 0 last published 2020-04-20; major 22 first published 2022-04-03; zero publishes since || pypi releases: major 1 la…'
    source_url: https://pypi.org/pypi/cattrs/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "cattrs"
  install_command: "pip install cattrs"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: python-attrs
  type: company
  url: https://github.com/python-attrs
---

# cattrs

## Overview
Composable complex class support for attrs and dataclasses.

## When to use
- You are working on a pypi project and need: Composable complex class support for attrs and dataclasses.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install cattrs
```

## Configuration and usage
See the upstream documentation at https://catt.rs/en/stable/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 26.2.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists cattrs version 26.2.1 under license MIT (accessed 2026-12-12). | pypi.org/pypi/cattrs/json | 2026-12-12 |
| `ev-002` | Demand evidence: 35,460,058 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com). | pypistats.org/packages/cattrs | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
