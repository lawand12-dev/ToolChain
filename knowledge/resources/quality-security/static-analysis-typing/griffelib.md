---
schema_version: "2.0.0"
id: "tech:griffelib"
record_revision: 3
kind: "library"
name: "griffelib"
aliases: []
summary: Griffe extracts signatures for entire Python programs, generating API documentation or finding breaking changes in your API from the structure, frame and skeleton of a project.
primary_category: "quality-security"
subcategory: "static-analysis-typing"
tags: ["open-source"]
external_ids: {pypi_package: "griffelib", github_repo: "mkdocstrings/griffe"}
links:
  official_site: "https://mkdocstrings.github.io/griffe"
  documentation: "https://github.com/mkdocstrings/griffe/blob/HEAD/README.md"
  repository: "https://github.com/mkdocstrings/griffe"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "ISC", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "ISC licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 2.4.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.4.1", lts: null, tracked_majors: [{major: "2", status: "current", released_at: "2026-02-09"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Signatures for entire Python programs."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:platformdirs
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:wheel
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: "tech:mkdocs-material"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Griffe extracts Python signatures for documentation sites built with MkDocs, including Material for MkDocs."
    status: "conditional"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official mkdocstrings/griffe LICENSE at HEAD states ISC terms for griffelib.", source_url: "https://raw.githubusercontent.com/mkdocstrings/griffe/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official mkdocstrings/griffe release 2.4.1 confirms griffelib version 2.4.1.", source_url: "https://github.com/mkdocstrings/griffe/releases/tag/2.4.1", source_tier: "tier1_official_primary", version_scope: "2.4.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official mkdocstrings/griffe packages/griffelib/pyproject.toml manifest at HEAD identifies the griffelib package.", source_url: "https://raw.githubusercontent.com/mkdocstrings/griffe/HEAD/packages/griffelib/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official mkdocstrings/griffe releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/mkdocstrings/griffe/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official mkdocstrings/griffe repository is published under the mkdocstrings GitHub account and hosts the griffelib source."
    source_url: "https://github.com/mkdocstrings/griffe"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official mkdocstrings/griffe packages/griffelib/pyproject.toml manifest at HEAD lists platformdirs for the griffelib package."
    source_url: "https://raw.githubusercontent.com/mkdocstrings/griffe/HEAD/packages/griffelib/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official mkdocstrings/griffe packages/griffelib/pyproject.toml manifest at HEAD lists wheel for the griffelib package."
    source_url: "https://raw.githubusercontent.com/mkdocstrings/griffe/HEAD/packages/griffelib/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/mkdocstrings/griffe). README: ''Signatures for entire Python programs. Extract the structure, the frame, the skeleton of your project, to generate API documentation or fi…'
    source_url: https://github.com/mkdocstrings/griffe
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-009"
    claim: "Official Material for MkDocs documentation describes a Material Design theme and plugin set for MkDocs."
    source_url: "https://squidfunk.github.io/mkdocs-material/getting-started/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "griffelib"
  install_command: "pip install griffelib"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: mkdocstrings
  type: company
  url: https://github.com/mkdocstrings
---

# griffelib

## Overview
Signatures for entire Python programs.

## When to use
- You are working on a pypi project and need: Signatures for entire Python programs.

## When to avoid
- Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install griffelib
```

## Configuration and usage
See the upstream documentation at https://mkdocstrings.github.io/griffe; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.4.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists griffelib version 2.4.1 under license ISC (accessed 2026-12-12). | pypi.org/pypi/griffelib/json | 2026-12-12 |
| `ev-002` | Demand evidence: 151,217,581 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/griffelib | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
