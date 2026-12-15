---
schema_version: "2.0.0"
id: "tech:jsonpointer"
record_revision: 3
kind: "library"
name: "jsonpointer"
aliases: []
summary: "Identify specific nodes in a JSON document (RFC 6901)."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "jsonpointer", github_repo: "stefankoegl/python-json-pointer"}
links:
  official_site: null
  documentation: https://python-json-pointer.readthedocs.org/
  repository: "https://github.com/stefankoegl/python-json-pointer"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 3.12 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.12","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-08-02"},{"major":"1","status":"eol","released_at":"2013-04-03","snapshot_path":"knowledge/versions/tech-jsonpointer/1.md","migration_url":"https://pypi.org/pypi/jsonpointer/json"},{"major":"2","status":"unknown","released_at":"2018-01-16"},{"major":"3","status":"current","released_at":"2024-06-10"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Identify specific nodes in a JSON document (RFC 6901)."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: "tech:jsonpatch"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "python-json-pointer resolves JSON Pointers (RFC 6901) in Python documents, while jsonpatch applies JSON Patch operations that use pointers to reach values."
    status: "conditional"
    evidence_ids: ["ev-008"]
  - target_id: "tech:jsonschema"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "JSON Schema documents identify subschemas with JSON Pointers that libraries such as python-json-pointer resolve."
    status: "conditional"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official stefankoegl/python-json-pointer LICENSE.txt file states the BSD-3-Clause license terms for jsonpointer.", source_url: "https://raw.githubusercontent.com/stefankoegl/python-json-pointer/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official stefankoegl/python-json-pointer README presents the jsonpointer project.", source_url: "https://raw.githubusercontent.com/stefankoegl/python-json-pointer/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official stefankoegl/python-json-pointer release v3.12 confirms jsonpointer version 3.12.", source_url: "https://github.com/stefankoegl/python-json-pointer/releases/tag/v3.12", source_tier: "tier1_official_primary", version_scope: "3.12", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official stefankoegl/python-json-pointer releases page publishes the versioned release history for jsonpointer."
    source_url: "https://github.com/stefankoegl/python-json-pointer/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "The official jsonpointer documentation site presents jsonpointer."
    source_url: "https://python-json-pointer.readthedocs.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official stefankoegl/python-json-pointer releases page lists versioned releases of jsonpointer."
    source_url: "https://github.com/stefankoegl/python-json-pointer/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official stefankoegl/python-json-pointer README presents the library as resolving JSON Pointers in Python."
    source_url: "https://raw.githubusercontent.com/stefankoegl/python-json-pointer/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official stefankoegl/python-json-patch repository presents jsonpatch."
    source_url: "https://github.com/stefankoegl/python-json-patch"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official python-jsonschema/jsonschema repository presents jsonschema."
    source_url: "https://github.com/python-jsonschema/jsonschema"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "jsonpointer"
  install_command: "pip install jsonpointer"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Stefan Kögl
  type: unknown
---

# jsonpointer

## Overview
Identify specific nodes in a JSON document (RFC 6901).

## When to use
- You are working on a pypi project and need: Identify specific nodes in a JSON document (RFC 6901).

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install jsonpointer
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
- Latest stable recorded at creation: 3.12 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists jsonpointer version 3.12 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/jsonpointer/json | 2026-12-12 |
| `ev-002` | Demand evidence: 170,978,368 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/jsonpointer | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
