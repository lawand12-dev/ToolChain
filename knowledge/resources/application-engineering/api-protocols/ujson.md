---
schema_version: "2.0.0"
id: "tech:ujson"
record_revision: 3
kind: "library"
name: "ujson"
aliases: []
summary: "Ultra fast JSON encoder and decoder for Python."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "ujson", github_repo: "ultrajson/ultrajson"}
links:
  official_site: null
  documentation: https://pypi.org/project/ujson/
  repository: "https://github.com/ultrajson/ultrajson"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause AND TCL", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause AND TCL licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 6.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.1.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2011-06-16"},{"major":"2","status":"eol","released_at":"2020-03-07","snapshot_path":"knowledge/versions/tech-ujson/2.md","migration_url":"https://pypi.org/pypi/ujson/json"},{"major":"3","status":"eol","released_at":"2020-06-03","snapshot_path":"knowledge/versions/tech-ujson/3.md","migration_url":"https://pypi.org/pypi/ujson/json"},{"major":"4","status":"eol","released_at":"2020-10-07","snapshot_path":"knowledge/versions/tech-ujson/4.md","migration_url":"https://pypi.org/pypi/ujson/json"},{"major":"5","status":"unknown","released_at":"2021-12-16"},{"major":"6","status":"current","released_at":"2026-09-04"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Ultra fast JSON encoder and decoder for Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause AND TCL terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: "tech:orjson"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "ujson and orjson are both fast Python JSON libraries; ujson is a C encoder/decoder with Python bindings while orjson also serializes dataclasses and datetimes."
    status: "conditional"
    evidence_ids: ["ev-004"]
  - target_id: "tech:jsonschema"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Python JSON Schema validation consumes JSON documents that encoders such as ujson produce."
    status: "conditional"
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official ultrajson/ultrajson release 6.1.0 confirms latest stable version 6.1.0.", source_url: "https://github.com/ultrajson/ultrajson/releases/tag/6.1.0", source_tier: "tier1_official_primary", version_scope: "6.1.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official ultrajson/ultrajson LICENSE.txt states BSD-style redistribution terms for UltraJSON.", source_url: "https://raw.githubusercontent.com/ultrajson/ultrajson/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml at HEAD lists ujson described as an ultra fast JSON encoder and decoder for Python, with license BSD-3-Clause AND TCL.", source_url: "https://raw.githubusercontent.com/ultrajson/ultrajson/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official ultrajson/ultrajson repository contains the ujson source code."
    source_url: "https://github.com/ultrajson/ultrajson"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official ultrajson/ultrajson releases page publishes the 6.x release history."
    source_url: "https://github.com/ultrajson/ultrajson/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official ultrajson/ultrajson source tree at 6.1.0 contains the 6.1.0 release tree."
    source_url: "https://github.com/ultrajson/ultrajson/tree/6.1.0"
    source_tier: "tier1_official_primary"
    version_scope: "6.1.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official README describes UltraJSON as an ultra fast JSON encoder and decoder written in pure C with bindings for Python."
    source_url: "https://raw.githubusercontent.com/ultrajson/ultrajson/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "ujson"
  install_command: "pip install ujson"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Jonas Tarnstrom
  type: unknown
---

# ujson

## Overview
Ultra fast JSON encoder and decoder for Python.

## When to use
- You are working on a pypi project and need: Ultra fast JSON encoder and decoder for Python.

## When to avoid
- Your license policy cannot accept BSD-3-Clause AND TCL terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install ujson
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 6.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists ujson version 6.1.0 under license BSD-3-Clause AND TCL (accessed 2026-12-12). | pypi.org/pypi/ujson/json | 2026-12-12 |
| `ev-002` | Demand evidence: 27,490,641 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com). | pypistats.org/packages/ujson | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
