---
schema_version: "2.0.0"
id: "tech:mashumaro"
record_revision: 3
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
  documentation: "https://github.com/Fatal1ty/mashumaro/blob/HEAD/README.md"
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - {id: "ev-001", claim: "Official Fatal1ty/mashumaro LICENSE file states Apache-2.0 license terms for mashumaro.", source_url: "https://github.com/Fatal1ty/mashumaro/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official Fatal1ty/mashumaro README presents mashumaro: Fast and well tested serialization library.", source_url: "https://github.com/Fatal1ty/mashumaro/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official Fatal1ty/mashumaro release v3.23 confirms version 3.23 of mashumaro.", source_url: "https://github.com/Fatal1ty/mashumaro/releases/tag/v3.23", source_tier: "tier1_official_primary", version_scope: "3.23", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official Fatal1ty/mashumaro releases page publishes the release history used for tracked majors of mashumaro."
    source_url: "https://github.com/Fatal1ty/mashumaro/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Fatal1ty/mashumaro repository presents mashumaro under the Fatal1ty account."
    source_url: "https://github.com/Fatal1ty/mashumaro"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Fatal1ty/mashumaro pyproject.toml lists orjson among the dependencies of mashumaro."
    source_url: "https://github.com/Fatal1ty/mashumaro/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Fatal1ty/mashumaro pyproject.toml lists msgpack among the dependencies of mashumaro."
    source_url: "https://github.com/Fatal1ty/mashumaro/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Fatal1ty/mashumaro pyproject.toml lists pyyaml among the dependencies of mashumaro."
    source_url: "https://github.com/Fatal1ty/mashumaro/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official Fatal1ty/mashumaro pyproject.toml lists tomli-w among the dependencies of mashumaro."
    source_url: "https://github.com/Fatal1ty/mashumaro/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official Fatal1ty/mashumaro pyproject.toml lists tomli among the dependencies of mashumaro."
    source_url: "https://github.com/Fatal1ty/mashumaro/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official Fatal1ty/mashumaro releases page lists published releases and their dates for mashumaro."
    source_url: "https://github.com/Fatal1ty/mashumaro/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
