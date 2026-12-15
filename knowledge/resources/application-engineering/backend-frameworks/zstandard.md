---
schema_version: "2.0.0"
id: "tech:zstandard"
record_revision: 3
kind: "library"
name: "zstandard"
aliases: []
summary: python-zstandard provides Python bindings for the Zstandard compression library, with a C extension and CFFI interface exposing a rich, Pythonic interface to the underlying C API.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "zstandard", github_repo: "indygreg/python-zstandard"}
links:
  official_site: "https://python-zstandard.readthedocs.io/en/latest/"
  documentation: "https://github.com/indygreg/python-zstandard/blob/HEAD/README.rst"
  repository: "https://github.com/indygreg/python-zstandard"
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
  note: "Listed on the PyPI registry at version 0.26.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.26.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2016-09-03"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Zstandard bindings for Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: "tech:brotli"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "python-zstandard and Brotli Python bindings both provide compression in Python; zstandard exposes the Zstandard format while Brotli exposes its own algorithm."
    status: "conditional"
    evidence_ids: ["ev-006"]
  - target_id: "tech:lz4"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "python-zstandard and python-lz4 both provide compressed frame formats in Python with different speed and ratio trade-offs."
    status: "conditional"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official indygreg/python-zstandard LICENSE file states BSD-3-Clause license terms.", source_url: "https://raw.githubusercontent.com/indygreg/python-zstandard/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official indygreg/python-zstandard release 0.26.0 confirms version 0.26.0.", source_url: "https://github.com/indygreg/python-zstandard/releases/tag/0.26.0", source_tier: "tier1_official_primary", version_scope: "0.26.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official zstandard pyproject.toml manifest at HEAD names the project zstandard and describes Zstandard bindings for Python.", source_url: "https://raw.githubusercontent.com/indygreg/python-zstandard/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official indygreg/python-zstandard releases page publishes the 0.x release history."
    source_url: "https://github.com/indygreg/python-zstandard/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official indygreg/python-zstandard repository hosts the source code for python-zstandard."
    source_url: "https://github.com/indygreg/python-zstandard"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official zstandard pyproject.toml manifest at HEAD describes Zstandard bindings for Python."
    source_url: "https://raw.githubusercontent.com/indygreg/python-zstandard/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/indygreg/python-zstandard). README.rst: ''This project provides Python bindings for interfacing with the Zstandard compression library. A C extension and CFFI interface a…'
    source_url: https://github.com/indygreg/python-zstandard
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "zstandard"
  install_command: "pip install zstandard"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: indygreg
  type: unknown
  url: https://github.com/indygreg
---

# zstandard

## Overview
Zstandard bindings for Python.

## When to use
- You are working on a pypi project and need: Zstandard bindings for Python.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install zstandard
```

## Configuration and usage
See the upstream documentation at https://python-zstandard.readthedocs.io/en/latest/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.26.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists zstandard version 0.26.0 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/zstandard/json | 2026-12-12 |
| `ev-002` | Demand evidence: 202,795,407 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/zstandard | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
