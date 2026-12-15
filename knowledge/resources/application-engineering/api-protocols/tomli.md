---
schema_version: "2.0.0"
id: "tech:tomli"
record_revision: 3
kind: "library"
name: "tomli"
aliases: []
summary: Tomli is a Python library for parsing TOML documents, providing a TOML v1.1.0-compatible backport of the standard library tomllib module for older Pythons.
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "tomli", github_repo: "hukkin/tomli"}
links:
  official_site: null
  documentation: "https://github.com/hukkin/tomli/blob/HEAD/README.md"
  repository: "https://github.com/hukkin/tomli"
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
  note: "Listed on the PyPI registry at version 2.5.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.5.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2021-05-27"}, {major: "1", status: "unknown", released_at: "2021-06-08"}, {major: "2", status: "current", released_at: "2021-12-13"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A lil' TOML parser."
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
    evidence_ids: ["ev-006"]
  - target_id: "tech:toml"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Tomli and the toml package both parse TOML in Python; Tomli focuses on a small standards-compliant parser API."
    status: "conditional"
    evidence_ids: ["ev-006"]
  - target_id: "tech:tomli-w"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Tomli reads TOML documents and Tomli-W writes them, forming a read and write pair for Python TOML handling."
    status: "conditional"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official hukkin/tomli LICENSE file states MIT license terms.", source_url: "https://raw.githubusercontent.com/hukkin/tomli/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official hukkin/tomli release 2.5.0 confirms version 2.5.0.", source_url: "https://github.com/hukkin/tomli/releases/tag/2.5.0", source_tier: "tier1_official_primary", version_scope: "2.5.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official tomli pyproject.toml manifest at HEAD names the project tomli, version 2.5.0, requiring Python >=3.8.", source_url: "https://raw.githubusercontent.com/hukkin/tomli/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: "2.5.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official hukkin/tomli releases page publishes the 2.x release history."
    source_url: "https://github.com/hukkin/tomli/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official hukkin/tomli repository hosts the source code for tomli."
    source_url: "https://github.com/hukkin/tomli"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official tomli README documents Tomli as a Python TOML parser."
    source_url: "https://raw.githubusercontent.com/hukkin/tomli/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/hukkin/tomli). README: ''> A lil'' TOML parser''; ''Tomli is a Python library for parsing TOML.''; ''Tomli provides a TOML v1.1.0 compatible backport'' of tomllib for older Pyt…'
    source_url: https://github.com/hukkin/tomli
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "tomli"
  install_command: "pip install tomli"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: hukkin
  type: unknown
  url: https://github.com/hukkin
---

# tomli

## Overview
A lil' TOML parser.

## When to use
- You are working on a pypi project and need: A lil' TOML parser.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install tomli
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
- Latest stable recorded at creation: 2.5.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists tomli version 2.5.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/tomli/json | 2026-12-12 |
| `ev-002` | Demand evidence: 259,883,402 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/tomli | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
