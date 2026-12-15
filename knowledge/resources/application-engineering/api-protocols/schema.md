---
schema_version: "2.0.0"
id: "tech:schema"
record_revision: 3
kind: "library"
name: "schema"
aliases: []
summary: schema is a library for validating Python data structures, such as those obtained from config-files, forms, external services or command-line parsing.
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "schema", github_repo: "keleshev/schema"}
links:
  official_site: null
  documentation: "https://github.com/keleshev/schema/blob/HEAD/README.rst"
  repository: "https://github.com/keleshev/schema"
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
  note: "Listed on the PyPI registry at version 0.7.8 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.7.8", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2012-08-22"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Simple data validation library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: "tech:pydantic"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both validate data in Python; schema validates arbitrary Python data structures while Pydantic validates typed models with runtime parsing."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
  - target_id: "tech:jsonschema"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both validate data in Python; jsonschema validates JSON documents against JSON Schema while schema validates native Python structures."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official schema setup.py at HEAD declares an MIT license for the schema package.", source_url: "https://raw.githubusercontent.com/keleshev/schema/HEAD/setup.py", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official keleshev/schema release v0.7.8 confirms schema version 0.7.8.", source_url: "https://github.com/keleshev/schema/releases/tag/v0.7.8", source_tier: "tier1_official_primary", version_scope: "0.7.8", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official schema pyproject.toml at HEAD declares the schema package build configuration.", source_url: "https://raw.githubusercontent.com/keleshev/schema/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official keleshev/schema repository publishes the schema source code."
    source_url: "https://github.com/keleshev/schema"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official schema README.rst describes schema as a library for validating Python data structures."
    source_url: "https://raw.githubusercontent.com/keleshev/schema/HEAD/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/keleshev/schema). README.rst: ''schema is a library for validating Python data structures, such as those obtained from config-files, forms, external services or command-l…'
    source_url: https://github.com/keleshev/schema
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official Pydantic repository describes Pydantic as Python data validation using type hints with runtime parsing and JSON Schema generation."
    source_url: "https://github.com/pydantic/pydantic"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official jsonschema repository describes jsonschema as an implementation of JSON Schema validation for Python."
    source_url: "https://github.com/python-jsonschema/jsonschema"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "schema"
  install_command: "pip install schema"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Vladimir Keleshev
  type: unknown
---

# schema

## Overview
Simple data validation library.

## When to use
- You are working on a pypi project and need: Simple data validation library.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install schema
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
- Latest stable recorded at creation: 0.7.8 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists schema version 0.7.8 under license MIT (accessed 2026-12-12). | pypi.org/pypi/schema/json | 2026-12-12 |
| `ev-002` | Demand evidence: 22,813,256 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com). | pypistats.org/packages/schema | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
