---
schema_version: "2.0.0"
id: "tech:prettytable"
record_revision: 3
kind: "library"
name: "prettytable"
aliases: []
summary: "A simple Python library for easily displaying tabular data in a visually appealing ASCII table format."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source"]
external_ids: {pypi_package: "prettytable", github_repo: "prettytable/prettytable"}
links:
  official_site: null
  documentation: https://pypi.org/project/PrettyTable/
  repository: "https://github.com/prettytable/prettytable"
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
  note: "Listed on the PyPI registry at version 3.19.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.19.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2009-04-28"},{"major":"1","status":"eol","released_at":"2020-10-04","snapshot_path":"knowledge/versions/tech-prettytable/1.md","migration_url":"https://pypi.org/pypi/prettytable/json"},{"major":"2","status":"unknown","released_at":"2020-11-14"},{"major":"3","status":"current","released_at":"2022-01-06"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A simple Python library for easily displaying tabular data in a visually appealing ASCII table format."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:wcwidth
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official prettytable LICENSE at tag 3.19.0 states BSD license terms for prettytable 3.19.0.", source_url: "https://github.com/prettytable/prettytable/blob/3.19.0/LICENSE", source_tier: "tier1_official_primary", version_scope: "3.19.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official prettytable/prettytable GitHub repository page shows 1,804 stars, demand evidence for prettytable.", source_url: "https://github.com/prettytable/prettytable", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official prettytable pyproject.toml at tag 3.19.0 is the package manifest for prettytable 3.19.0.", source_url: "https://github.com/prettytable/prettytable/blob/3.19.0/pyproject.toml", source_tier: "tier1_official_primary", version_scope: "3.19.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official prettytable/prettytable releases page publishes the release history used for tracked majors and the project maintainer."
    source_url: "https://github.com/prettytable/prettytable/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official prettytable/prettytable repository contains the PrettyTable source and documentation."
    source_url: "https://github.com/prettytable/prettytable"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official prettytable pyproject.toml at tag 3.19.0 lists wcwidth>=0.3.5 as a dependency."
    source_url: "https://github.com/prettytable/prettytable/blob/3.19.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.19.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official prettytable pyproject.toml at tag 3.19.0 lists pytest-cov in the tests extra."
    source_url: "https://github.com/prettytable/prettytable/blob/3.19.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.19.0"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official prettytable pyproject.toml at tag 3.19.0 lists pytest>=9 in the tests extra."
    source_url: "https://github.com/prettytable/prettytable/blob/3.19.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.19.0"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official prettytable/prettytable releases page publishes the release history used for lifecycle status of tracked majors."
    source_url: "https://github.com/prettytable/prettytable/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "prettytable"
  install_command: "pip install prettytable"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Hugo van Kemenade
  type: unknown
---

# prettytable

## Overview
A simple Python library for easily displaying tabular data in a visually appealing ASCII table format.

## When to use
- You are working on a pypi project and need: A simple Python library for easily displaying tabular data in a visually appealing ASCII table format.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install prettytable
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
- Latest stable recorded at creation: 3.19.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists prettytable version 3.19.0 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/prettytable/json | 2026-12-12 |
| `ev-002` | Demand evidence: 52,464,249 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com). | pypistats.org/packages/prettytable | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
