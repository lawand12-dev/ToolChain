---
schema_version: "2.0.0"
id: "tech:deltalake"
record_revision: 4
kind: "library"
name: "deltalake"
aliases: []
summary: "Native Delta Lake Python binding based on delta-rs with Pandas integration."
primary_category: "data-systems"
subcategory: "lakehouse-formats"
tags: ["open-source"]
external_ids: {pypi_package: "deltalake", github_repo: "delta-io/delta-rs"}
links:
  official_site: "https://delta-io.github.io/delta-rs/"
  documentation: "https://github.com/delta-io/delta-rs/blob/HEAD/README.md"
  repository: "https://github.com/delta-io/delta-rs"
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
  note: "Listed on the PyPI registry at version 1.7.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.7.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2020-11-01"}, {major: "1", status: "current", released_at: "2025-05-28"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Native Delta Lake Python binding based on delta-rs with Pandas integration."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:deprecated
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:arrow
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official delta-io/delta-rs LICENSE.txt at python-v1.7.0 states Apache-2.0 license terms.", source_url: "https://github.com/delta-io/delta-rs/blob/python-v1.7.0/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: "1.7.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official delta-io/delta-rs releases page publishes versioned releases and release activity for deltalake.", source_url: "https://github.com/delta-io/delta-rs/releases", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official delta-io/delta-rs release python-v1.7.0 confirms latest stable version 1.7.0.", source_url: "https://github.com/delta-io/delta-rs/releases/tag/python-v1.7.0", source_tier: "tier1_official_primary", version_scope: "1.7.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official delta-io/delta-rs releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/delta-io/delta-rs/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official delta-io/delta-rs repository contains the deltalake source code and project documentation."
    source_url: "https://github.com/delta-io/delta-rs"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official delta-io/delta-rs python/pyproject.toml at python-v1.7.0 declares deprecated as a dependency of deltalake@1.7.0."
    source_url: "https://github.com/delta-io/delta-rs/blob/python-v1.7.0/python/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official delta-io/delta-rs python/pyproject.toml at python-v1.7.0 declares pandas as a dependency of deltalake@1.7.0."
    source_url: "https://github.com/delta-io/delta-rs/blob/python-v1.7.0/python/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official delta-io/delta-rs python/pyproject.toml at python-v1.7.0 declares pyarrow as a dependency of deltalake@1.7.0."
    source_url: "https://github.com/delta-io/delta-rs/blob/python-v1.7.0/python/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "deltalake"
  install_command: "pip install deltalake"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: delta-io
  type: company
  url: https://github.com/delta-io
---

# deltalake

## Overview
Native Delta Lake Python binding based on delta-rs with Pandas integration.

## When to use
- You are working on a pypi project and need: Native Delta Lake Python binding based on delta-rs with Pandas integration.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install deltalake
```

## Configuration and usage
See the upstream documentation at https://delta-io.github.io/delta-rs/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.7.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists deltalake version 1.7.0 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/deltalake/json | 2026-12-12 |
| `ev-002` | Demand evidence: 11,110,992 PyPI downloads last month (pypistats.org); named in agent-framework provider lists (docs.composio.dev). | pypistats.org/packages/deltalake | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
