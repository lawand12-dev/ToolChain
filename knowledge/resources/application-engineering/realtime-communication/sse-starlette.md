---
schema_version: "2.0.0"
id: "tech:sse-starlette"
record_revision: 3
kind: "library"
name: "sse-starlette"
aliases: []
summary: sse-starlette is a production-ready Server-Sent Events implementation for Starlette and FastAPI following the W3C SSE specification.
primary_category: "application-engineering"
subcategory: "realtime-communication"
tags: ["open-source"]
external_ids: {pypi_package: "sse-starlette", github_repo: "sysid/sse-starlette"}
links:
  official_site: null
  documentation: "https://github.com/sysid/sse-starlette/blob/HEAD/README.md"
  repository: "https://github.com/sysid/sse-starlette"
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
  note: "Listed on the PyPI registry at version 3.7.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.7.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2020-02-21"},{"major":"1","status":"eol","released_at":"2022-07-24","snapshot_path":"knowledge/versions/tech-sse-starlette/1.md","migration_url":"https://pypi.org/pypi/sse-starlette/json"},{"major":"2","status":"unknown","released_at":"2024-01-25"},{"major":"3","status":"current","released_at":"2025-07-26"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: SSE plugin for Starlette."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:anyio
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:granian
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: "tech:starlette"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "sse-starlette official pyproject describes it as an SSE plugin for Starlette."
    status: "verified"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official sse-starlette LICENSE file contains three-condition BSD redistribution terms, copyright sysid.", source_url: "https://github.com/sysid/sse-starlette/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official README.md presents production-ready Server-Sent Events for Starlette and FastAPI following the W3C SSE specification.", source_url: "https://github.com/sysid/sse-starlette/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml describes sse-starlette as an SSE plugin for Starlette, licensed BSD-3-Clause.", source_url: "https://github.com/sysid/sse-starlette/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official README.md links background material on Server-Sent Events at sysid.github.io."
    source_url: "https://github.com/sysid/sse-starlette/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official pyproject.toml lists sysid as author of sse-starlette."
    source_url: "https://github.com/sysid/sse-starlette/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official sysid/sse-starlette GitHub release v3.7.1 exists for sse-starlette."
    source_url: "https://github.com/sysid/sse-starlette/releases/tag/v3.7.1"
    source_tier: "tier1_official_primary"
    version_scope: "3.7.1"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official sse-starlette pyproject.toml lists anyio among its declared dependencies."
    source_url: "https://github.com/sysid/sse-starlette/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official sse-starlette pyproject.toml lists granian among its declared optional dependencies."
    source_url: "https://github.com/sysid/sse-starlette/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-009
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/sysid/sse-starlette). README: ''Production ready Server-Sent Events implementation for Starlette and FastAPI following the W3C SSE specification.'' (heading: ''Server-Sent…'
    source_url: https://github.com/sysid/sse-starlette
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "sse-starlette"
  install_command: "pip install sse-starlette"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: sysid
  type: unknown
  url: https://github.com/sysid
---

# sse-starlette

## Overview
SSE plugin for Starlette.

## When to use
- You are working on a pypi project and need: SSE plugin for Starlette.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install sse-starlette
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
- Latest stable recorded at creation: 3.7.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists sse-starlette version 3.7.1 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/sse-starlette/json | 2026-12-12 |
| `ev-002` | Demand evidence: 389,346,747 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/sse-starlette | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
