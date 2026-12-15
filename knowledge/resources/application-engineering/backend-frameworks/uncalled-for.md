---
schema_version: "2.0.0"
id: "tech:uncalled-for"
record_revision: 3
kind: "library"
name: "uncalled-for"
aliases: []
summary: "Async dependency injection for Python functions."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "uncalled-for", github_repo: "chrisguidry/uncalled-for"}
links:
  official_site: null
  documentation: "https://github.com/chrisguidry/uncalled-for/blob/HEAD/README.md"
  repository: "https://github.com/chrisguidry/uncalled-for"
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
  note: "Listed on the PyPI registry at version 0.6.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.6.4", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2026-02-25"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Async dependency injection for Python functions."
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
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: "tech:anyio"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Uncalled-for provides async dependency injection for Python functions, commonly used in AnyIO and asyncio applications."
    status: "conditional"
    evidence_ids: ["ev-006"]
  - target_id: "tech:fastapi"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Uncalled-for and FastAPI both resolve function dependencies in Python; uncalled-for uses parameter defaults while FastAPI injects through its framework dependency system."
    status: "conditional"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official chrisguidry/uncalled-for LICENSE file states MIT license terms.", source_url: "https://raw.githubusercontent.com/chrisguidry/uncalled-for/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official chrisguidry/uncalled-for release 0.6.4 confirms version 0.6.4.", source_url: "https://github.com/chrisguidry/uncalled-for/releases/tag/0.6.4", source_tier: "tier1_official_primary", version_scope: "0.6.4", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official uncalled-for pyproject.toml manifest at HEAD names the project uncalled-for and describes async dependency injection for Python functions.", source_url: "https://raw.githubusercontent.com/chrisguidry/uncalled-for/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official chrisguidry/uncalled-for releases page publishes the 0.x release history."
    source_url: "https://github.com/chrisguidry/uncalled-for/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official chrisguidry/uncalled-for repository hosts the source code for uncalled-for."
    source_url: "https://github.com/chrisguidry/uncalled-for"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official uncalled-for README describes async dependency injection for Python functions with dependencies declared as parameter defaults."
    source_url: "https://raw.githubusercontent.com/chrisguidry/uncalled-for/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "uncalled-for"
  install_command: "pip install uncalled-for"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: chrisguidry
  type: unknown
  url: https://github.com/chrisguidry
---

# uncalled-for

## Overview
Async dependency injection for Python functions.

## When to use
- You are working on a pypi project and need: Async dependency injection for Python functions.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install uncalled-for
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
- Latest stable recorded at creation: 0.6.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists uncalled-for version 0.6.4 under license MIT (accessed 2026-12-12). | pypi.org/pypi/uncalled-for/json | 2026-12-12 |
| `ev-002` | Demand evidence: 114,263,630 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/uncalled-for | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
