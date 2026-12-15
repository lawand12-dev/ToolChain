---
schema_version: "2.0.0"
id: "tech:fiona"
record_revision: 3
kind: "library"
name: "fiona"
aliases: []
summary: "Fiona reads and writes spatial data files."
primary_category: "data-systems"
subcategory: "data-integration"
tags: ["open-source"]
external_ids: {pypi_package: "fiona", github_repo: "Toblerity/Fiona"}
links:
  official_site: "https://fiona.readthedocs.io/"
  documentation: "https://fiona.readthedocs.io/en/latest/"
  repository: "https://github.com/Toblerity/Fiona"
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
  note: "Listed on the PyPI registry at version 1.10.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.10.1", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2011-12-21"}, {major: "1", status: "current", released_at: "2013-07-30"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Fiona reads and writes spatial data files."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:attrs
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:click-plugins
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:importlib-metadata
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pyparsing
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:shapely
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:boto3
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:fsspec
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:pytz
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official Toblerity/Fiona LICENSE.txt file sets out the license terms for fiona.", source_url: "https://github.com/Toblerity/Fiona/blob/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official Toblerity/Fiona repository contains the fiona source code and README documentation.", source_url: "https://github.com/Toblerity/Fiona", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official Toblerity/Fiona pyproject.toml describes the fiona package configuration.", source_url: "https://github.com/Toblerity/Fiona/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official Toblerity/Fiona pyproject.toml defines the fiona package configuration."
    source_url: "https://github.com/Toblerity/Fiona/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Toblerity/Fiona pyproject.toml lists attrs in its dependency declarations for fiona."
    source_url: "https://github.com/Toblerity/Fiona/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Toblerity/Fiona pyproject.toml lists click in its dependency declarations for fiona."
    source_url: "https://github.com/Toblerity/Fiona/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Toblerity/Fiona pyproject.toml at 1.10.1 lists click-plugins in its dependency declarations for fiona."
    source_url: "https://github.com/Toblerity/Fiona/blob/1.10.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.10.1"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Toblerity/Fiona pyproject.toml lists importlib-metadata in its dependency declarations for fiona."
    source_url: "https://github.com/Toblerity/Fiona/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official Toblerity/Fiona pyproject.toml lists pyparsing in its dependency declarations for fiona."
    source_url: "https://github.com/Toblerity/Fiona/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official Toblerity/Fiona pyproject.toml lists shapely in its dependency declarations for fiona."
    source_url: "https://github.com/Toblerity/Fiona/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official Toblerity/Fiona pyproject.toml lists boto3 in its dependency declarations for fiona."
    source_url: "https://github.com/Toblerity/Fiona/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official Toblerity/Fiona pyproject.toml lists aiohttp in its dependency declarations for fiona."
    source_url: "https://github.com/Toblerity/Fiona/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official Toblerity/Fiona pyproject.toml lists fsspec in its dependency declarations for fiona."
    source_url: "https://github.com/Toblerity/Fiona/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official Toblerity/Fiona pyproject.toml lists pytest in its dependency declarations for fiona."
    source_url: "https://github.com/Toblerity/Fiona/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official Toblerity/Fiona pyproject.toml lists pytest-cov in its dependency declarations for fiona."
    source_url: "https://github.com/Toblerity/Fiona/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official Toblerity/Fiona pyproject.toml lists pytz in its dependency declarations for fiona."
    source_url: "https://github.com/Toblerity/Fiona/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "fiona"
  install_command: "pip install fiona"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Sean Gillies
  type: unknown
---

# fiona

## Overview
Fiona reads and writes spatial data files.

## When to use
- You are working on a pypi project and need: Fiona reads and writes spatial data files.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install fiona
```

## Configuration and usage
See the upstream documentation at https://fiona.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.10.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists fiona version 1.10.1 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/fiona/json | 2026-12-12 |
| `ev-002` | Demand evidence: 3,564,885 PyPI downloads last month (pypistats.org); named in 2026 geospatial library roundups (docodehere.com, geoapify.com). | pypistats.org/packages/fiona | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
