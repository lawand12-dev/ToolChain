---
schema_version: "2.0.0"
id: "tech:mashumaro"
record_revision: 2
kind: "library"
name: "mashumaro"
aliases: []
summary: "Fast and well tested serialization library."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "mashumaro", github_repo: "Fatal1ty/mashumaro"}
links:
  official_site: "https://mashumaro.io"
  documentation: null
  repository: "https://github.com/Fatal1ty/mashumaro"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 3.23 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.23","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2018-09-11"},{"major":"1","status":"eol","released_at":"2018-11-27","snapshot_path":"knowledge/versions/tech-mashumaro/1.md","migration_url":"https://pypi.org/pypi/mashumaro/json"},{"major":"2","status":"unknown","released_at":"2021-03-02"},{"major":"3","status":"current","released_at":"2022-02-09"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Fast and well tested serialization library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:orjson
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:msgpack
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:tomli-w
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:tomli
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists mashumaro version 3.23 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/mashumaro/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.23", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 30,077,328 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com).", "source_url": "https://pypistats.org/packages/mashumaro", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms mashumaro module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/mashumaro/json","source_tier":"tier2_registry_advisory","version_scope":"3.23","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:mashumaro: versions.tracked_majors (source: https://pypi.org/pypi/mashumaro/json).'
    source_url: https://pypi.org/pypi/mashumaro/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:mashumaro: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/Fatal1ty/mashumaro).'
    source_url: https://github.com/Fatal1ty/mashumaro
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:orjson for tech:mashumaro: PyPI requires_dist of mashumaro@3.23: orjson; extra == "orjson" (source: https://pypi.org/pypi/mashumaro/json).'
    source_url: https://pypi.org/pypi/mashumaro/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:msgpack for tech:mashumaro: PyPI requires_dist of mashumaro@3.23: msgpack>=0.5.6; extra == "msgpack" (source: https://pypi.org/pypi/mashumaro/json).'
    source_url: https://pypi.org/pypi/mashumaro/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:mashumaro: PyPI requires_dist of mashumaro@3.23: pyyaml>=3.13; extra == "yaml" (source: https://pypi.org/pypi/mashumaro/json).'
    source_url: https://pypi.org/pypi/mashumaro/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:tomli-w for tech:mashumaro: PyPI requires_dist of mashumaro@3.23: tomli-w>=1.0; extra == "toml" (source: https://pypi.org/pypi/mashumaro/json).'
    source_url: https://pypi.org/pypi/mashumaro/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:tomli for tech:mashumaro: PyPI requires_dist of mashumaro@3.23: tomli>=1.1.0; python_version < "3.11" and extra == "toml" (source: https://pypi.org/pypi/mashumaro/json).'
    source_url: https://pypi.org/pypi/mashumaro/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/mashumaro/json). pypi releases: major 0 last published 2018-11-26; major 2 first published 2021-03-02; zero publishes since || pypi releases: major 1…'
    source_url: https://pypi.org/pypi/mashumaro/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "mashumaro"
  install_command: "pip install mashumaro"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Fatal1ty
  type: unknown
  url: https://github.com/Fatal1ty
---

# mashumaro

## Overview
Fast and well tested serialization library.

## When to use
- You are working on a pypi project and need: Fast and well tested serialization library.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install mashumaro
```

## Configuration and usage
See the upstream documentation at https://mashumaro.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.23 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists mashumaro version 3.23 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/mashumaro/json | 2026-12-12 |
| `ev-002` | Demand evidence: 30,077,328 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com). | pypistats.org/packages/mashumaro | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
