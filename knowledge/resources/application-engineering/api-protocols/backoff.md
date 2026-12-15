---
schema_version: "2.0.0"
id: "tech:backoff"
record_revision: 3
kind: "library"
name: "backoff"
aliases: []
summary: "Function decoration for backoff and retry."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "backoff", github_repo: "litl/backoff"}
links:
  official_site: null
  documentation: "https://backoff.readthedocs.io/en/latest/getting-started.html"
  repository: "https://github.com/litl/backoff"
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
  note: "Listed on the PyPI registry at version 2.2.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.2.1", lts: null, tracked_majors: [{"major": "2", "status": "current", "released_at": "2022-04-26"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Function decoration for backoff and retry."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:tenacity"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "backoff and tenacity both decorate functions with retry and backoff strategies."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
  - target_id: "tech:requests"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "backoff decorators can wrap HTTP calls made with requests to add retry behaviour."
    status: "conditional"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in litl/backoff states MIT license terms for backoff.", source_url: "https://raw.githubusercontent.com/litl/backoff/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "2.2.1", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official README in litl/backoff describes backoff as providing function decoration for backoff and retry.", source_url: "https://raw.githubusercontent.com/litl/backoff/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official litl/backoff releases page publishes the version release history for backoff.", source_url: "https://github.com/litl/backoff/releases", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official pyproject.toml in litl/backoff at HEAD lists the backoff package metadata.", source_url: "https://raw.githubusercontent.com/litl/backoff/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: "2.2.1", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official litl/backoff repository is the project home of backoff."
    source_url: "https://github.com/litl/backoff"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official backoff documentation states that backoff requires Python 3.10 or newer."
    source_url: "https://backoff.readthedocs.io/en/latest/getting-started.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Tenacity documentation is the project home of the tenacity retry library."
    source_url: "https://tenacity.readthedocs.io/en/latest/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official requests documentation is the project home of the requests HTTP library."
    source_url: "https://requests.readthedocs.io/en/latest/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "backoff"
  install_command: "pip install backoff"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Bob Green
  type: unknown
---

# backoff

## Overview
Function decoration for backoff and retry.

## When to use
- You are working on a pypi project and need: Function decoration for backoff and retry.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install backoff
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
- Latest stable recorded at creation: 2.2.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists backoff version 2.2.1 under license MIT (accessed 2026-12-12). | pypi.org/pypi/backoff/json | 2026-12-12 |
| `ev-002` | Demand evidence: 143,287,052 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/backoff | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
