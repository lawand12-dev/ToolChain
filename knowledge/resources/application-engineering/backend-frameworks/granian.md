---
schema_version: "2.0.0"
id: "tech:granian"
record_revision: 3
kind: "library"
name: "granian"
aliases: []
summary: "A Rust HTTP server for Python applications."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "granian", github_repo: "sponsors/gi0baro"}
links:
  official_site: null
  documentation: "https://github.com/emmett-framework/granian/blob/HEAD/README.md"
  repository: "https://github.com/sponsors/gi0baro"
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
  note: "Listed on the PyPI registry at version 2.8.10 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.8.10", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2022-12-05"}, {major: "1", status: "unknown", released_at: "2024-01-28"}, {major: "2", status: "current", released_at: "2025-03-03"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A Rust HTTP server for Python applications."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:python-dotenv
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:watchfiles
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:uvloop
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official emmett-framework/granian LICENSE file is the license file published in the repository.", source_url: "https://raw.githubusercontent.com/emmett-framework/granian/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official emmett-framework/granian repository is the project repository presenting the granian source.", source_url: "https://github.com/emmett-framework/granian", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official emmett-framework/granian release v2.8.10 publishes version 2.8.10 of the project.", source_url: "https://github.com/emmett-framework/granian/releases/tag/v2.8.10", source_tier: "tier1_official_primary", version_scope: "2.8.10", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official emmett-framework/granian releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/emmett-framework/granian/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official emmett-framework/granian pyproject.toml manifest at HEAD lists click in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/emmett-framework/granian/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official emmett-framework/granian pyproject.toml manifest at HEAD lists python-dotenv in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/emmett-framework/granian/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official emmett-framework/granian pyproject.toml manifest at HEAD lists watchfiles in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/emmett-framework/granian/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official emmett-framework/granian pyproject.toml manifest at HEAD lists uvloop in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/emmett-framework/granian/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official emmett-framework/granian repository presents the granian project maintained in that repository."
    source_url: "https://github.com/emmett-framework/granian"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "granian"
  install_command: "pip install granian"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: emmett-framework
  type: company
  url: https://github.com/emmett-framework
---

# granian

## Overview
A Rust HTTP server for Python applications.

## When to use
- You are working on a pypi project and need: A Rust HTTP server for Python applications.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install granian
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
- Latest stable recorded at creation: 2.8.10 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists granian version 2.8.10 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/granian/json | 2026-12-12 |
| `ev-002` | Demand evidence: 13,032,743 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com). | pypistats.org/packages/granian | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
