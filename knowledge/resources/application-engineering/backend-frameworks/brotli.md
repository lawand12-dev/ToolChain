---
schema_version: "2.0.0"
id: "tech:brotli"
record_revision: 3
kind: "library"
name: "brotli"
aliases: []
summary: "Python bindings for the Brotli compression library."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["python"]
external_ids: {pypi_package: "brotli", github_repo: "google/brotli"}
links:
  official_site: null
  documentation: "https://github.com/google/brotli/blob/HEAD/README.md"
  repository: "https://github.com/google/brotli"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "README states Brotli is open-sourced under the MIT License; no price stated."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 1.2.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.2.1", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2016-10-12"}, {major: "1", status: "current", released_at: "2017-11-13"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Python bindings for the Brotli compression library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:nginx
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: "tech:zstandard"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Brotli and Zstandard are both generic lossless compression algorithms with different speed and ratio trade-offs."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-008"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The brotli PyPI package provides Brotli compression for Python projects."
    status: "verified"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in google/brotli sets out the license terms for brotli.", source_url: "https://raw.githubusercontent.com/google/brotli/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "1.2.1", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official README in google/brotli describes Brotli as a generic-purpose lossless compression algorithm.", source_url: "https://raw.githubusercontent.com/google/brotli/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official LICENSE file in google/brotli sets out the copyright and permission terms for Brotli.", source_url: "https://raw.githubusercontent.com/google/brotli/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: README states Brotli is open-sourced under the MIT License; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/google/brotli", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official pyproject.toml in google/brotli at HEAD lists the Python package build configuration.", source_url: "https://raw.githubusercontent.com/google/brotli/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: "1.2.1", observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official google/brotli repository is the project home of brotli."
    source_url: "https://github.com/google/brotli"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official NGINX documentation describes the ngx_brotli module enabling Brotli compression in NGINX Plus."
    source_url: "https://docs.nginx.com/nginx/admin-guide/dynamic-modules/brotli/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official python-zstandard documentation is the project home of the zstandard Python bindings."
    source_url: "https://python-zstandard.readthedocs.io/en/latest/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official Python site is the project home of Python."
    source_url: "https://www.python.org"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "brotli"
  install_command: "pip install brotli"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: The Brotli Authors
  type: unknown
---

# brotli

## Overview
Python bindings for the Brotli compression library.

## When to use
- You are working on a pypi project and need: Python bindings for the Brotli compression library.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install brotli
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.2.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists brotli version 1.2.1 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/brotli/json | 2026-12-12 |
| `ev-002` | Demand evidence: 125,646,094 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/brotli | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
