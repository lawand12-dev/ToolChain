---
schema_version: "2.0.0"
id: "tech:hyperframe"
record_revision: 3
kind: "library"
name: "hyperframe"
aliases: []
summary: hyperframe is a pure-Python HTTP/2 framing library containing the framing code used in the hyper project, capable of decoding a binary stream.
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "hyperframe", github_repo: "python-hyper/hyperframe"}
links:
  official_site: "https://python-hyper.org/"
  documentation: "https://github.com/python-hyper/hyperframe/blob/HEAD/README.rst"
  repository: "https://github.com/python-hyper/hyperframe"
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
  note: "Listed on the PyPI registry at version 6.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.1.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2015-04-13"},{"major":"2","status":"eol","released_at":"2015-09-21","snapshot_path":"knowledge/versions/tech-hyperframe/2.md","migration_url":"https://pypi.org/pypi/hyperframe/json"},{"major":"3","status":"eol","released_at":"2016-01-08","snapshot_path":"knowledge/versions/tech-hyperframe/3.md","migration_url":"https://pypi.org/pypi/hyperframe/json"},{"major":"4","status":"eol","released_at":"2016-04-13","snapshot_path":"knowledge/versions/tech-hyperframe/4.md","migration_url":"https://pypi.org/pypi/hyperframe/json"},{"major":"5","status":"eol","released_at":"2017-03-07","snapshot_path":"knowledge/versions/tech-hyperframe/5.md","migration_url":"https://pypi.org/pypi/hyperframe/json"},{"major":"6","status":"current","released_at":"2020-09-06"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Pure-Python HTTP/2 framing."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:hyper
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "hyperframe is a Python library, so it requires Python."
    status: "verified"
    evidence_ids: ["ev-009"]
  - target_id: "tech:hpack"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "hyperframe framing is paired with hpack header encoding in Python HTTP/2 implementations."
    status: "conditional"
    evidence_ids: ["ev-010"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official python-hyper/hyperframe LICENSE states MIT license terms for hyperframe.", source_url: "https://raw.githubusercontent.com/python-hyper/hyperframe/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official python-hyper/hyperframe README describes hyperframe and its usage.", source_url: "https://raw.githubusercontent.com/python-hyper/hyperframe/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official python-hyper/hyperframe pyproject.toml declares the hyperframe package metadata.", source_url: "https://raw.githubusercontent.com/python-hyper/hyperframe/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official python-hyper/hyperframe releases page publishes the 6.x release history used for tracked majors."
    source_url: "https://github.com/python-hyper/hyperframe/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official python-hyper/hyperframe repository contains the hyperframe source code."
    source_url: "https://github.com/python-hyper/hyperframe"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official python-hyper/hyperframe release v6.1.0 publishes hyperframe version 6.1.0."
    source_url: "https://github.com/python-hyper/hyperframe/releases/tag/v6.1.0"
    source_tier: "tier1_official_primary"
    version_scope: "6.1.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official hyperframe README describes hyperframe as pure-Python HTTP/2 framing used directly by the hyper project."
    source_url: "https://raw.githubusercontent.com/python-hyper/hyperframe/HEAD/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/python-hyper/hyperframe). README.rst heading: ''hyperframe: Pure-Python HTTP/2 framing'' and ''This library contains the HTTP/2 framing code used in the hyper project. It p…'
    source_url: https://github.com/python-hyper/hyperframe
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-009"
    claim: "Official Python documentation describes the Python programming language."
    source_url: "https://docs.python.org/3/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official python-hyper/hpack repository contains pure-Python HTTP/2 header encoding code."
    source_url: "https://github.com/python-hyper/hpack"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "hyperframe"
  install_command: "pip install hyperframe"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: python-hyper
  type: company
  url: https://github.com/python-hyper
---

# hyperframe

## Overview
Pure-Python HTTP/2 framing.

## When to use
- You are working on a pypi project and need: Pure-Python HTTP/2 framing.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install hyperframe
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
- Latest stable recorded at creation: 6.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists hyperframe version 6.1.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/hyperframe/json | 2026-12-12 |
| `ev-002` | Demand evidence: 205,731,846 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/hyperframe | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
