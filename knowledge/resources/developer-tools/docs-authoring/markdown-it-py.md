---
schema_version: "2.0.0"
id: "tech:markdown-it-py"
record_revision: 3
kind: "library"
name: "markdown-it-py"
aliases: []
summary: markdown-it-py is a Python port of the well-used markdown-it and some of its associated plugins.
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source"]
external_ids: {pypi_package: "markdown-it-py", github_repo: "executablebooks/markdown-it-py"}
links:
  official_site: "https://markdown-it-py.readthedocs.io"
  documentation: "https://markdown-it-py.readthedocs.io/en/stable/"
  repository: "https://github.com/executablebooks/markdown-it-py"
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
  note: "Listed on the PyPI registry at version 4.3.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.3.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2020-03-25"},{"major":"1","status":"eol","released_at":"2021-05-02","snapshot_path":"knowledge/versions/tech-markdown-it-py/1.md","migration_url":"https://pypi.org/pypi/markdown-it-py/json"},{"major":"2","status":"eol","released_at":"2021-12-03","snapshot_path":"knowledge/versions/tech-markdown-it-py/2.md","migration_url":"https://pypi.org/pypi/markdown-it-py/json"},{"major":"3","status":"eol","released_at":"2023-06-03","snapshot_path":"knowledge/versions/tech-markdown-it-py/3.md","migration_url":"https://pypi.org/pypi/markdown-it-py/json"},{"major":"4","status":"current","released_at":"2025-08-11"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Python port of markdown-it."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:psutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:markdown
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:mistune
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:coverage
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:linkify-it-py
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:mdit-py-plugins
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:pytest-timeout
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official executablebooks/markdown-it-py LICENSE file sets out the license terms for markdown-it-py.", source_url: "https://github.com/executablebooks/markdown-it-py/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official executablebooks/markdown-it-py repository contains the markdown-it-py source code and README documentation.", source_url: "https://github.com/executablebooks/markdown-it-py", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official executablebooks/markdown-it-py pyproject.toml describes the markdown-it-py package configuration.", source_url: "https://github.com/executablebooks/markdown-it-py/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official executablebooks/markdown-it-py releases page publishes the markdown-it-py release history, including the 4.x line."
    source_url: "https://github.com/executablebooks/markdown-it-py/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official executablebooks/markdown-it-py pyproject.toml defines the markdown-it-py package configuration."
    source_url: "https://github.com/executablebooks/markdown-it-py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official executablebooks/markdown-it-py pyproject.toml lists psutil in its dependency declarations for markdown-it-py."
    source_url: "https://github.com/executablebooks/markdown-it-py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official executablebooks/markdown-it-py pyproject.toml lists pytest in its dependency declarations for markdown-it-py."
    source_url: "https://github.com/executablebooks/markdown-it-py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official executablebooks/markdown-it-py pyproject.toml lists markdown in its dependency declarations for markdown-it-py."
    source_url: "https://github.com/executablebooks/markdown-it-py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official executablebooks/markdown-it-py pyproject.toml lists mistune in its dependency declarations for markdown-it-py."
    source_url: "https://github.com/executablebooks/markdown-it-py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official executablebooks/markdown-it-py pyproject.toml lists coverage in its dependency declarations for markdown-it-py."
    source_url: "https://github.com/executablebooks/markdown-it-py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official executablebooks/markdown-it-py pyproject.toml lists pytest-cov in its dependency declarations for markdown-it-py."
    source_url: "https://github.com/executablebooks/markdown-it-py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official executablebooks/markdown-it-py pyproject.toml lists linkify-it-py in its dependency declarations for markdown-it-py."
    source_url: "https://github.com/executablebooks/markdown-it-py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official executablebooks/markdown-it-py pyproject.toml lists mdit-py-plugins in its dependency declarations for markdown-it-py."
    source_url: "https://github.com/executablebooks/markdown-it-py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official executablebooks/markdown-it-py pyproject.toml lists pyyaml in its dependency declarations for markdown-it-py."
    source_url: "https://github.com/executablebooks/markdown-it-py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official executablebooks/markdown-it-py pyproject.toml lists sphinx in its dependency declarations for markdown-it-py."
    source_url: "https://github.com/executablebooks/markdown-it-py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official executablebooks/markdown-it-py pyproject.toml lists pytest-timeout in its dependency declarations for markdown-it-py."
    source_url: "https://github.com/executablebooks/markdown-it-py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official executablebooks/markdown-it-py pyproject.toml lists requests in its dependency declarations for markdown-it-py."
    source_url: "https://github.com/executablebooks/markdown-it-py/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official executablebooks/markdown-it-py releases page lists versioned markdown-it-py releases across its release history."
    source_url: "https://github.com/executablebooks/markdown-it-py/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: ev-019
    claim: 'Staging draft evidence: summary enriched from official page (source: https://markdown-it-py.readthedocs.io). Official docs: ''This is a Python port of the well used markdown-it, and some of its associated plugins.'''
    source_url: https://markdown-it-py.readthedocs.io
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "markdown-it-py"
  install_command: "pip install markdown-it-py"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: executablebooks
  type: company
  url: https://github.com/executablebooks
---

# markdown-it-py

## Overview
Python port of markdown-it.

## When to use
- You are working on a pypi project and need: Python port of markdown-it.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install markdown-it-py
```

## Configuration and usage
See the upstream documentation at https://markdown-it-py.readthedocs.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.3.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists markdown-it-py version 4.3.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/markdown-it-py/json | 2026-12-12 |
| `ev-002` | Demand evidence: 661,635,752 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/markdown-it-py | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
