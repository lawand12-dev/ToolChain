---
schema_version: "2.0.0"
id: "tech:openapi-pydantic"
record_revision: 3
kind: "library"
name: "openapi-pydantic"
aliases: []
summary: "Modern, type-safe OpenAPI schemas in Python using Pydantic 1.8+ and 2.x."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "openapi-pydantic", github_repo: "mike-oakley/openapi-pydantic"}
links:
  official_site: null
  documentation: "https://github.com/mike-oakley/openapi-pydantic/blob/HEAD/README.md"
  repository: "https://github.com/mike-oakley/openapi-pydantic"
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
  note: "Listed on the PyPI registry at version 0.6.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.6.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2023-05-21"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Modern, type-safe OpenAPI schemas in Python using Pydantic 1.8+ and 2.x."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "openapi-pydantic is used from Python code with Pydantic models."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:fastapi"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "openapi-pydantic models OpenAPI schemas alongside FastAPI services."
    status: "verified"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in the openapi-pydantic repository states MIT terms.", source_url: "https://github.com/mike-oakley/openapi-pydantic/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official openapi-pydantic repository README describes openapi-pydantic and its usage.", source_url: "https://github.com/mike-oakley/openapi-pydantic/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml manifest in the openapi-pydantic repository declares the openapi-pydantic package.", source_url: "https://github.com/mike-oakley/openapi-pydantic/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official mike-oakley/openapi-pydantic release v0.6.0 confirms openapi-pydantic version 0.6.0 published."
    source_url: "https://github.com/mike-oakley/openapi-pydantic/releases/tag/v0.6.0"
    source_tier: "tier1_official_primary"
    version_scope: "0.6.0"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official openapi-pydantic documentation describes using openapi-pydantic."
    source_url: "https://github.com/mike-oakley/openapi-pydantic/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official mike-oakley/openapi-pydantic releases page lists published openapi-pydantic releases."
    source_url: "https://github.com/mike-oakley/openapi-pydantic/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "openapi-pydantic"
  install_command: "pip install openapi-pydantic"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: mike-oakley
  type: unknown
  url: https://github.com/mike-oakley
---

# openapi-pydantic

## Overview
Modern, type-safe OpenAPI schemas in Python using Pydantic 1.8+ and 2.x.

## When to use
- You are working on a pypi project and need: Modern, type-safe OpenAPI schemas in Python using Pydantic 1.8+ and 2.x.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install openapi-pydantic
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
- Latest stable recorded at creation: 0.6.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists openapi-pydantic version 0.6.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/openapi-pydantic/json | 2026-12-12 |
| `ev-002` | Demand evidence: 106,659,604 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/openapi-pydantic | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
