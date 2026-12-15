---
schema_version: "2.0.0"
id: "tech:rich-rst"
record_revision: 3
kind: "library"
name: "rich-rst"
aliases: []
summary: "A beautiful reStructuredText renderer for rich."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source"]
external_ids: {pypi_package: "rich-rst", github_repo: "wasi-master/rich-rst"}
links:
  official_site: "https://rich-rst.readthedocs.io/en/latest/"
  documentation: "https://github.com/wasi-master/rich-rst/blob/HEAD/README.md"
  repository: "https://github.com/wasi-master/rich-rst"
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
  note: "Listed on the PyPI registry at version 2.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.2.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2021-09-06"},{"major":"1","status":"unknown","released_at":"2022-02-06"},{"major":"2","status":"current","released_at":"2026-05-16"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A beautiful reStructuredText renderer for rich."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:rich
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:pygments
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "rich-rst pyproject records the Python package rich-rst at version 2.2.0."
    status: "verified"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official rich-rst LICENSE file contains MIT license terms, copyright Wasi Master.", source_url: "https://github.com/wasi-master/rich-rst/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official README.md presents rich-rst with its logo and ReadTheDocs documentation badge.", source_url: "https://github.com/wasi-master/rich-rst/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml records rich-rst version 2.2.0, described as a reStructuredText renderer for rich, licensed MIT.", source_url: "https://github.com/wasi-master/rich-rst/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: "2.2.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official rich-rst CHANGELOG.md records the project releases."
    source_url: "https://github.com/wasi-master/rich-rst/blob/HEAD/CHANGELOG.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official pyproject.toml lists Wasi Master as author of rich-rst."
    source_url: "https://github.com/wasi-master/rich-rst/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official wasi-master/rich-rst GitHub release v2.2.0 exists for rich-rst."
    source_url: "https://github.com/wasi-master/rich-rst/releases/tag/v2.2.0"
    source_tier: "tier1_official_primary"
    version_scope: "2.2.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official rich-rst pyproject.toml lists rich among its declared dependencies."
    source_url: "https://github.com/wasi-master/rich-rst/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official rich-rst pyproject.toml lists pygments among its declared dependencies."
    source_url: "https://github.com/wasi-master/rich-rst/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "rich-rst"
  install_command: "pip install rich-rst"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: wasi-master
  type: unknown
  url: https://github.com/wasi-master
---

# rich-rst

## Overview
A beautiful reStructuredText renderer for rich.

## When to use
- You are working on a pypi project and need: A beautiful reStructuredText renderer for rich.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install rich-rst
```

## Configuration and usage
See the upstream documentation at https://rich-rst.readthedocs.io/en/latest/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists rich-rst version 2.2.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/rich-rst/json | 2026-12-12 |
| `ev-002` | Demand evidence: 120,464,558 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/rich-rst | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
