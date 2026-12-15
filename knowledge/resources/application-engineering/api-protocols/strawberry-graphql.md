---
schema_version: "2.0.0"
id: "tech:strawberry-graphql"
record_revision: 3
kind: "library"
name: "Strawberry GraphQL"
aliases: []
summary: "Modern GraphQL library for Python leveraging type hints to define schemas elegantly."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: [open-source]
external_ids: {pypi_package: "strawberry-graphql", github_repo: "sponsors/strawberry-graphql"}
links:
  official_site: "https://strawberry.rocks/"
  documentation: "https://strawberry.rocks/docs"
  repository: "https://github.com/sponsors/strawberry-graphql"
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
  note: "Listed on the PyPI registry at version 0.345.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.345.3", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2019-03-01"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Modern GraphQL library for Python leveraging type hints to define schemas elegantly."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:graphql-core
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:python-dateutil
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:packaging
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:aiohttp
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: tech:protobuf
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-009"]
  - target_id: tech:python-multipart
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-010"]
  - target_id: tech:django
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-011"]
  - target_id: tech:asgiref
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-012"]
  - target_id: tech:typer
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-013"]
  - target_id: tech:pygments
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-014"]
  - target_id: tech:rich
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-015"]
  - target_id: tech:uvicorn
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-016"]
  - target_id: tech:websockets
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-017"]
  - target_id: tech:fastapi
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-018"]
  - target_id: tech:flask
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-019"]
  - target_id: tech:pydantic
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-020"]
  - target_id: tech:pyinstrument
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-021"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official strawberry-graphql/strawberry LICENSE file sets out the license terms for Strawberry GraphQL.", source_url: "https://github.com/strawberry-graphql/strawberry/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official strawberry-graphql/strawberry repository contains the Strawberry GraphQL source code and README documentation.", source_url: "https://github.com/strawberry-graphql/strawberry", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official strawberry-graphql/strawberry pyproject.toml describes the Strawberry GraphQL package configuration.", source_url: "https://github.com/strawberry-graphql/strawberry/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official strawberry-graphql/strawberry releases page publishes the Strawberry GraphQL release history, including the 0.x line."
    source_url: "https://github.com/strawberry-graphql/strawberry/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official strawberry-graphql/strawberry pyproject.toml lists graphql-core in its dependency declarations for Strawberry GraphQL."
    source_url: "https://github.com/strawberry-graphql/strawberry/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official strawberry-graphql/strawberry pyproject.toml lists python-dateutil in its dependency declarations for Strawberry GraphQL."
    source_url: "https://github.com/strawberry-graphql/strawberry/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official strawberry-graphql/strawberry pyproject.toml lists packaging in its dependency declarations for Strawberry GraphQL."
    source_url: "https://github.com/strawberry-graphql/strawberry/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official strawberry-graphql/strawberry pyproject.toml lists aiohttp in its dependency declarations for Strawberry GraphQL."
    source_url: "https://github.com/strawberry-graphql/strawberry/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official strawberry-graphql/strawberry pyproject.toml lists protobuf in its dependency declarations for Strawberry GraphQL."
    source_url: "https://github.com/strawberry-graphql/strawberry/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official strawberry-graphql/strawberry pyproject.toml lists python-multipart in its dependency declarations for Strawberry GraphQL."
    source_url: "https://github.com/strawberry-graphql/strawberry/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official strawberry-graphql/strawberry pyproject.toml lists django in its dependency declarations for Strawberry GraphQL."
    source_url: "https://github.com/strawberry-graphql/strawberry/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official strawberry-graphql/strawberry pyproject.toml lists asgiref in its dependency declarations for Strawberry GraphQL."
    source_url: "https://github.com/strawberry-graphql/strawberry/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official strawberry-graphql/strawberry pyproject.toml lists typer in its dependency declarations for Strawberry GraphQL."
    source_url: "https://github.com/strawberry-graphql/strawberry/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official strawberry-graphql/strawberry pyproject.toml lists pygments in its dependency declarations for Strawberry GraphQL."
    source_url: "https://github.com/strawberry-graphql/strawberry/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official strawberry-graphql/strawberry pyproject.toml lists rich in its dependency declarations for Strawberry GraphQL."
    source_url: "https://github.com/strawberry-graphql/strawberry/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official strawberry-graphql/strawberry pyproject.toml lists uvicorn in its dependency declarations for Strawberry GraphQL."
    source_url: "https://github.com/strawberry-graphql/strawberry/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official strawberry-graphql/strawberry pyproject.toml lists websockets in its dependency declarations for Strawberry GraphQL."
    source_url: "https://github.com/strawberry-graphql/strawberry/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official strawberry-graphql/strawberry pyproject.toml lists fastapi in its dependency declarations for Strawberry GraphQL."
    source_url: "https://github.com/strawberry-graphql/strawberry/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official strawberry-graphql/strawberry pyproject.toml lists flask in its dependency declarations for Strawberry GraphQL."
    source_url: "https://github.com/strawberry-graphql/strawberry/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official strawberry-graphql/strawberry pyproject.toml lists pydantic in its dependency declarations for Strawberry GraphQL."
    source_url: "https://github.com/strawberry-graphql/strawberry/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official strawberry-graphql/strawberry pyproject.toml lists pyinstrument in its dependency declarations for Strawberry GraphQL."
    source_url: "https://github.com/strawberry-graphql/strawberry/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "strawberry-graphql"
  install_command: "pip install strawberry-graphql"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Patrick Arminio
  type: unknown
---

# Strawberry GraphQL

## Overview
Modern GraphQL library for Python leveraging type hints to define schemas elegantly.

## When to use
- You are working on a pypi project and need: Modern GraphQL library for Python leveraging type hints to define schemas elegantly.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install strawberry-graphql
```

## Configuration and usage
See the upstream documentation at https://strawberry.rocks/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.345.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists strawberry-graphql version 0.345.3 under license MIT (accessed 2026-12-12). | pypi.org/pypi/strawberry-graphql/json | 2026-12-12 |
| `ev-002` | Demand evidence: 7,030,113 PyPI downloads last month (pypistats.org). | pypistats.org/packages/strawberry-graphql | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
