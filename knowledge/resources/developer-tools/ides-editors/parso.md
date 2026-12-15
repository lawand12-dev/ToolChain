---
schema_version: "2.0.0"
id: "tech:parso"
record_revision: 3
kind: "library"
name: "parso"
aliases: []
summary: Parso is a Python parser that supports error recovery and round-trip parsing for different Python versions, and can list multiple syntax errors in a Python file.
primary_category: "developer-tools"
subcategory: "ides-editors"
tags: ["open-source"]
external_ids: {pypi_package: "parso", github_repo: "davidhalter/parso"}
links:
  official_site: null
  documentation: https://parso.readthedocs.org/en/latest/
  repository: "https://github.com/davidhalter/parso"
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
  note: "Listed on the PyPI registry at version 0.8.8 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.8.8", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2017-05-20"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A Python Parser."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:docopt
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: "tech:jedi"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Jedi uses parso for fast Python parsing in autocompletion and refactoring tools."
    status: "verified"
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official davidhalter/parso LICENSE.txt file states that all contributions towards parso are MIT licensed.", source_url: "https://raw.githubusercontent.com/davidhalter/parso/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official davidhalter/parso release v0.8.8 confirms parso version 0.8.8.", source_url: "https://github.com/davidhalter/parso/releases/tag/v0.8.8", source_tier: "tier1_official_primary", version_scope: "0.8.8", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official davidhalter/parso repository presents parso: a Python parser supporting error recovery and round-trip parsing for different Python versions.", source_url: "https://github.com/davidhalter/parso", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official parso documentation describes a Python parser supporting error recovery and round-trip parsing for different Python versions."
    source_url: "https://parso.readthedocs.org/en/latest/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official davidhalter/parso repository is the canonical source repository for parso."
    source_url: "https://github.com/davidhalter/parso"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official parso repository presents parso as a Python parser supporting error recovery and round-trip parsing."
    source_url: "https://github.com/davidhalter/parso"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official parso documentation describes parso as a Python parser for editors and refactoring tools."
    source_url: "https://parso.readthedocs.org/en/latest/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/davidhalter/parso). README (repository page excerpt): ''Parso is a Python parser that supports error recovery and round-trip parsing for different Python versions (in mul…'
    source_url: https://github.com/davidhalter/parso
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "parso"
  install_command: "pip install parso"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: David Halter
  type: unknown
---

# parso

## Overview
A Python Parser.

## When to use
- You are working on a pypi project and need: A Python Parser.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install parso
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
- Latest stable recorded at creation: 0.8.8 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists parso version 0.8.8 under license MIT (accessed 2026-12-12). | pypi.org/pypi/parso/json | 2026-12-12 |
| `ev-002` | Demand evidence: 121,776,777 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/parso | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
