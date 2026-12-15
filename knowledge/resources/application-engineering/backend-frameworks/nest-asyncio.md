---
schema_version: "2.0.0"
id: "tech:nest-asyncio"
record_revision: 3
kind: "library"
name: "nest-asyncio"
aliases: []
summary: "Patch asyncio to allow nested event loops."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "nest-asyncio", github_repo: "erdewit/nest_asyncio"}
links:
  official_site: null
  documentation: "https://github.com/erdewit/nest_asyncio/blob/HEAD/README.rst"
  repository: "https://github.com/erdewit/nest_asyncio"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD License", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD License licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 1.6.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"1.6.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2018-09-07"},{"major":"1","status":"current","released_at":"2019-02-02"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Patch asyncio to allow nested event loops."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: requires
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: "tech:aiohttp"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "nest-asyncio lets asyncio code run inside aiohttp-managed event loops."
    status: "verified"
    evidence_ids: ["ev-006"]
  - target_id: "tech:django"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "nest-asyncio patches the event loop used by Django ASGI servers."
    status: "verified"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in the nest-asyncio repository states BSD terms.", source_url: "https://github.com/erdewit/nest_asyncio/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official nest-asyncio repository README describes nest-asyncio and its usage.", source_url: "https://github.com/erdewit/nest_asyncio/blob/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml manifest in the nest-asyncio repository declares the nest-asyncio package.", source_url: "https://github.com/erdewit/nest_asyncio/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official erdewit/nest_asyncio release v1.6.0 confirms nest-asyncio version 1.6.0 published."
    source_url: "https://github.com/erdewit/nest_asyncio/releases/tag/v1.6.0"
    source_tier: "tier1_official_primary"
    version_scope: "1.6.0"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official erdewit/nest_asyncio releases page lists published nest-asyncio releases."
    source_url: "https://github.com/erdewit/nest_asyncio/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official nest-asyncio documentation describes using nest-asyncio."
    source_url: "https://github.com/erdewit/nest_asyncio/blob/HEAD/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "nest-asyncio"
  install_command: "pip install nest-asyncio"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Ewald R. de Wit
  type: unknown
---

# nest-asyncio

## Overview
Patch asyncio to allow nested event loops.

## When to use
- You are working on a pypi project and need: Patch asyncio to allow nested event loops.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install nest-asyncio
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
- Latest stable recorded at creation: 1.6.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists nest-asyncio version 1.6.0 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/nest-asyncio/json | 2026-12-12 |
| `ev-002` | Demand evidence: 89,342,226 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/nest-asyncio | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
