---
schema_version: "2.0.0"
id: "tech:jsonschema"
record_revision: 3
kind: "library"
name: "jsonschema"
aliases: []
summary: "An implementation of JSON Schema validation for Python."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "jsonschema", github_repo: "python-jsonschema/jsonschema"}
links:
  official_site: "https://python-jsonschema.readthedocs.io/"
  documentation: "https://github.com/python-jsonschema/jsonschema/blob/HEAD/README.rst"
  repository: "https://github.com/python-jsonschema/jsonschema"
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
  note: "Listed on the PyPI registry at version 4.26.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.26.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2012-01-16"},{"major":"1","status":"eol","released_at":"2013-02-25","snapshot_path":"knowledge/versions/tech-jsonschema/1.md","migration_url":"https://pypi.org/pypi/jsonschema/json"},{"major":"2","status":"eol","released_at":"2013-05-21","snapshot_path":"knowledge/versions/tech-jsonschema/2.md","migration_url":"https://pypi.org/pypi/jsonschema/json"},{"major":"3","status":"eol","released_at":"2019-02-24","snapshot_path":"knowledge/versions/tech-jsonschema/3.md","migration_url":"https://pypi.org/pypi/jsonschema/json"},{"major":"4","status":"current","released_at":"2021-09-29"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: An implementation of JSON Schema validation for Python."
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
  - target_id: tech:jsonpointer
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:rfc3339-validator
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official python-jsonschema/jsonschema COPYING file states MIT license terms for the project.", source_url: "https://raw.githubusercontent.com/python-jsonschema/jsonschema/HEAD/COPYING", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official python-jsonschema/jsonschema repository is the project repository presenting the jsonschema source.", source_url: "https://github.com/python-jsonschema/jsonschema", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official python-jsonschema/jsonschema release v4.26.0 publishes version 4.26.0 of the project.", source_url: "https://github.com/python-jsonschema/jsonschema/releases/tag/v4.26.0", source_tier: "tier1_official_primary", version_scope: "4.26.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official python-jsonschema/jsonschema releases page publishes the 4.x release history used for tracked majors."
    source_url: "https://github.com/python-jsonschema/jsonschema/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official python-jsonschema/jsonschema repository presents the jsonschema project maintained in that repository."
    source_url: "https://github.com/python-jsonschema/jsonschema"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official python-jsonschema/jsonschema pyproject.toml manifest at HEAD lists attrs in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/python-jsonschema/jsonschema/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official python-jsonschema/jsonschema pyproject.toml manifest at HEAD lists jsonpointer in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/python-jsonschema/jsonschema/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official python-jsonschema/jsonschema pyproject.toml manifest at HEAD lists rfc3339-validator in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/python-jsonschema/jsonschema/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official python-jsonschema/jsonschema releases page lists versioned releases of the jsonschema project."
    source_url: "https://github.com/python-jsonschema/jsonschema/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "jsonschema"
  install_command: "pip install jsonschema"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: python-jsonschema
  type: company
  url: https://github.com/python-jsonschema
---

# jsonschema

## Overview
An implementation of JSON Schema validation for Python.

## When to use
- You are working on a pypi project and need: An implementation of JSON Schema validation for Python.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install jsonschema
```

## Configuration and usage
See the upstream documentation at https://python-jsonschema.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.26.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists jsonschema version 4.26.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/jsonschema/json | 2026-12-12 |
| `ev-002` | Demand evidence: 732,368,435 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/jsonschema | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
