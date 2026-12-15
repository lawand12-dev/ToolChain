---
schema_version: "2.0.0"
id: "tech:durationpy"
record_revision: 3
kind: "library"
name: "durationpy"
aliases: []
summary: "Module for converting between datetime.timedelta and Go's Duration strings."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "durationpy", github_repo: "icholy/durationpy"}
links:
  official_site: null
  documentation: "https://github.com/icholy/durationpy/blob/HEAD/README.md"
  repository: "https://github.com/icholy/durationpy"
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
  note: "Listed on the PyPI registry at version 0.12 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.12", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2017-01-23"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Module for converting between datetime.timedelta and Go's Duration strings."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:go
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "durationpy runs in Python to convert datetime.timedelta values to and from Go duration strings."
    status: "verified"
    evidence_ids: ["ev-007"]
  - target_id: "tech:python-dateutil"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both handle date and time in Python, while durationpy specifically converts Go duration strings and dateutil parses date representations."
    status: "conditional"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official durationpy LICENSE file contains the permission grant for the durationpy software, and its pyproject.toml records MIT license metadata.", source_url: "https://raw.githubusercontent.com/icholy/durationpy/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "0.12", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official durationpy README describes a module for converting between datetime.timedelta and Go duration strings.", source_url: "https://github.com/icholy/durationpy/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official durationpy pyproject.toml defines the durationpy package with MIT license metadata.", source_url: "https://raw.githubusercontent.com/icholy/durationpy/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official icholy/durationpy releases page publishes the project versioned release history."
    source_url: "https://github.com/icholy/durationpy/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official icholy/durationpy repository publishes the durationpy source code."
    source_url: "https://github.com/icholy/durationpy"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official durationpy README describes converting between Python datetime.timedelta values and Go duration strings."
    source_url: "https://raw.githubusercontent.com/icholy/durationpy/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Python website is the home of the Python programming language."
    source_url: "https://www.python.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official dateutil/dateutil repository publishes the python-dateutil source code."
    source_url: "https://github.com/dateutil/dateutil"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "durationpy"
  install_command: "pip install durationpy"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: icholy
  type: unknown
  url: https://github.com/icholy
---

# durationpy

## Overview
Module for converting between datetime.timedelta and Go's Duration strings.

## When to use
- You are working on a pypi project and need: Module for converting between datetime.timedelta and Go's Duration strings.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install durationpy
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
- Latest stable recorded at creation: 0.12 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists durationpy version 0.12 under license MIT (accessed 2026-12-12). | pypi.org/pypi/durationpy/json | 2026-12-12 |
| `ev-002` | Demand evidence: 67,297,245 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/durationpy | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
