---
schema_version: "2.0.0"
id: "tech:cyclopts"
record_revision: 3
kind: "library"
name: "cyclopts"
aliases: []
summary: "Intuitive, easy CLIs based on type hints."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {pypi_package: "cyclopts", github_repo: "BrianPugh/cyclopts"}
links:
  official_site: null
  documentation: "https://cyclopts.readthedocs.io/en/latest/"
  repository: "https://github.com/BrianPugh/cyclopts"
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
  note: "Listed on the PyPI registry at version 5.7.5 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.7.5","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2023-11-03"},{"major":"1","status":"unknown","released_at":"2023-12-05"},{"major":"2","status":"unknown","released_at":"2024-01-15"},{"major":"3","status":"unknown","released_at":"2024-11-09"},{"major":"4","status":"unknown","released_at":"2025-10-20"},{"major":"5","status":"current","released_at":"2026-09-23"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Intuitive, easy CLIs based on type hints."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:attrs
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:docstring-parser
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:rich-rst
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:rich
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:coverage
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pexpect
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:pytest-mock
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:pytest-timeout
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:toml
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:trio
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:gitpython
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:markdown
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in the BrianPugh/cyclopts repository states the license terms governing cyclopts.", source_url: "https://github.com/BrianPugh/cyclopts/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "5.7.5", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official BrianPugh/cyclopts README documents cyclopts installation, usage, and project features.", source_url: "https://github.com/BrianPugh/cyclopts/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml manifest in the BrianPugh/cyclopts repository defines the cyclopts package build and metadata for version 5.7.5.", source_url: "https://github.com/BrianPugh/cyclopts/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: "5.7.5", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official BrianPugh/cyclopts repository presents the cyclopts source code, documentation, and project history."
    source_url: "https://github.com/BrianPugh/cyclopts"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official pyproject.toml manifest in the BrianPugh/cyclopts repository lists attrs as a cyclopts dependency."
    source_url: "https://github.com/BrianPugh/cyclopts/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official pyproject.toml manifest in the BrianPugh/cyclopts repository lists docstring-parser as a cyclopts dependency."
    source_url: "https://github.com/BrianPugh/cyclopts/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official pyproject.toml manifest in the BrianPugh/cyclopts repository lists rich-rst as a cyclopts dependency."
    source_url: "https://github.com/BrianPugh/cyclopts/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official pyproject.toml manifest in the BrianPugh/cyclopts repository lists rich as a cyclopts dependency."
    source_url: "https://github.com/BrianPugh/cyclopts/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official pyproject.toml manifest in the BrianPugh/cyclopts repository lists coverage as a cyclopts dependency."
    source_url: "https://github.com/BrianPugh/cyclopts/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official pyproject.toml manifest in the BrianPugh/cyclopts repository lists pexpect as a cyclopts dependency."
    source_url: "https://github.com/BrianPugh/cyclopts/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official pyproject.toml manifest in the BrianPugh/cyclopts repository lists pydantic as a cyclopts dependency."
    source_url: "https://github.com/BrianPugh/cyclopts/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official pyproject.toml manifest in the BrianPugh/cyclopts repository lists pytest-cov as a cyclopts dependency."
    source_url: "https://github.com/BrianPugh/cyclopts/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official pyproject.toml manifest in the BrianPugh/cyclopts repository lists pytest-mock as a cyclopts dependency."
    source_url: "https://github.com/BrianPugh/cyclopts/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official pyproject.toml manifest in the BrianPugh/cyclopts repository lists pytest-timeout as a cyclopts dependency."
    source_url: "https://github.com/BrianPugh/cyclopts/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official pyproject.toml manifest in the BrianPugh/cyclopts repository lists pytest as a cyclopts dependency."
    source_url: "https://github.com/BrianPugh/cyclopts/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official pyproject.toml manifest in the BrianPugh/cyclopts repository lists pyyaml as a cyclopts dependency."
    source_url: "https://github.com/BrianPugh/cyclopts/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official pyproject.toml manifest in the BrianPugh/cyclopts repository lists toml as a cyclopts dependency."
    source_url: "https://github.com/BrianPugh/cyclopts/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official pyproject.toml manifest in the BrianPugh/cyclopts repository lists trio as a cyclopts dependency."
    source_url: "https://github.com/BrianPugh/cyclopts/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official pyproject.toml manifest in the BrianPugh/cyclopts repository lists gitpython as a cyclopts dependency."
    source_url: "https://github.com/BrianPugh/cyclopts/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official pyproject.toml manifest in the BrianPugh/cyclopts repository lists sphinx as a cyclopts dependency."
    source_url: "https://github.com/BrianPugh/cyclopts/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official pyproject.toml manifest in the BrianPugh/cyclopts repository lists markdown as a cyclopts dependency."
    source_url: "https://github.com/BrianPugh/cyclopts/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official BrianPugh/cyclopts releases page publishes the 5.x release history used for tracked majors of cyclopts."
    source_url: "https://github.com/BrianPugh/cyclopts/releases"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "cyclopts"
  install_command: "pip install cyclopts"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Brian Pugh
  type: unknown
---

# cyclopts

## Overview
Intuitive, easy CLIs based on type hints.

## When to use
- You are working on a pypi project and need: Intuitive, easy CLIs based on type hints.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install cyclopts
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
- Latest stable recorded at creation: 5.7.5 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists cyclopts version 5.7.5 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/cyclopts/json | 2026-12-12 |
| `ev-002` | Demand evidence: 132,012,348 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/cyclopts | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
