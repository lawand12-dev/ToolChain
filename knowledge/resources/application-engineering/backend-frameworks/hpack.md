---
schema_version: "2.0.0"
id: "tech:hpack"
record_revision: 3
kind: "library"
name: "hpack"
aliases: []
summary: hpack is a pure-Python HTTP/2 header encoding (HPACK) logic module for use in Python programs that implement HTTP/2.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "hpack", github_repo: "python-hyper/hpack"}
links:
  official_site: "https://python-hyper.org/"
  documentation: "https://github.com/python-hyper/hpack/blob/HEAD/README.rst"
  repository: "https://github.com/python-hyper/hpack"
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
  note: "Listed on the PyPI registry at version 4.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.2.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2015-04-13"},{"major":"2","status":"eol","released_at":"2015-10-12","snapshot_path":"knowledge/versions/tech-hpack/2.md","migration_url":"https://pypi.org/pypi/hpack/json"},{"major":"3","status":"eol","released_at":"2017-03-29","snapshot_path":"knowledge/versions/tech-hpack/3.md","migration_url":"https://pypi.org/pypi/hpack/json"},{"major":"4","status":"current","released_at":"2020-08-30"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Pure-Python HPACK header encoding."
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
    evidence_ids: ["ev-007"]
  - target_id: "tech:h2"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "hpack supplies HPACK header compression for pure-Python HTTP/2 protocol implementations such as h2."
    status: "conditional"
    evidence_ids: ["ev-009"]
  - target_id: "tech:hyperframe"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "hpack header encoding complements hyperframe framing in Python HTTP/2 stacks."
    status: "conditional"
    evidence_ids: ["ev-010"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official python-hyper/hpack LICENSE states MIT license terms for hpack.", source_url: "https://raw.githubusercontent.com/python-hyper/hpack/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official python-hyper/hpack README describes hpack and its usage.", source_url: "https://raw.githubusercontent.com/python-hyper/hpack/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official python-hyper/hpack pyproject.toml declares the hpack package metadata.", source_url: "https://raw.githubusercontent.com/python-hyper/hpack/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official python-hyper/hpack releases page publishes the 4.x release history used for tracked majors."
    source_url: "https://github.com/python-hyper/hpack/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official python-hyper/hpack repository contains the hpack source code."
    source_url: "https://github.com/python-hyper/hpack"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official python-hyper/hpack release v4.2.0 publishes hpack version 4.2.0."
    source_url: "https://github.com/python-hyper/hpack/releases/tag/v4.2.0"
    source_tier: "tier1_official_primary"
    version_scope: "4.2.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official hpack README describes hpack as pure-Python HTTP/2 header encoding for Python programs."
    source_url: "https://raw.githubusercontent.com/python-hyper/hpack/HEAD/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/python-hyper/hpack). README.rst heading: ''hpack: HTTP/2 Header Encoding for Python'' and ''This module contains a pure-Python HTTP/2 header encoding (HPACK) logic for use…'
    source_url: https://github.com/python-hyper/hpack
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-009"
    claim: "Official python-hyper/h2 repository contains a pure-Python HTTP/2 protocol implementation."
    source_url: "https://github.com/python-hyper/h2"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official python-hyper/hyperframe repository contains pure-Python HTTP/2 framing code."
    source_url: "https://github.com/python-hyper/hyperframe"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "hpack"
  install_command: "pip install hpack"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: python-hyper
  type: company
  url: https://github.com/python-hyper
---

# hpack

## Overview
Pure-Python HPACK header encoding.

## When to use
- You are working on a pypi project and need: Pure-Python HPACK header encoding.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install hpack
```

## Configuration and usage
See the upstream documentation at https://python-hyper.org/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists hpack version 4.2.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/hpack/json | 2026-12-12 |
| `ev-002` | Demand evidence: 207,018,375 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/hpack | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
