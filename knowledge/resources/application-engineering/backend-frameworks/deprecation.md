---
schema_version: "2.0.0"
id: "tech:deprecation"
record_revision: 3
kind: "library"
name: "deprecation"
aliases: []
summary: "A library to handle automated deprecations."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "deprecation", github_repo: "briancurtin/deprecation"}
links:
  official_site: null
  documentation: "https://deprecation.readthedocs.io/en/latest/"
  repository: "https://github.com/briancurtin/deprecation"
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
  note: "Listed on the PyPI registry at version 2.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.1.0", lts: null, tracked_majors: [{major: "1", status: "unknown", released_at: "2017-01-23"}, {major: "2", status: "current", released_at: "2018-02-21"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A library to handle automated deprecations."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "deprecation is a Python library that emits DeprecationWarning messages."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:pytest"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "deprecation warnings emitted by deprecation can be asserted and filtered in pytest runs."
    status: "conditional"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official briancurtin/deprecation LICENSE contains the license text for deprecation.", source_url: "https://raw.githubusercontent.com/briancurtin/deprecation/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official briancurtin/deprecation release 2.1.0 confirms latest stable deprecation version 2.1.0.", source_url: "https://github.com/briancurtin/deprecation/releases/tag/2.1.0", source_tier: "tier1_official_primary", version_scope: "2.1.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official briancurtin/deprecation setup.py declares distribution name deprecation.", source_url: "https://raw.githubusercontent.com/briancurtin/deprecation/HEAD/setup.py", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official briancurtin/deprecation repository hosts the deprecation source code."
    source_url: "https://github.com/briancurtin/deprecation"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official briancurtin/deprecation setup.py declares install_requires packaging for deprecation."
    source_url: "https://raw.githubusercontent.com/briancurtin/deprecation/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "deprecation"
  install_command: "pip install deprecation"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Brian Curtin
  type: unknown
---

# deprecation

## Overview
A library to handle automated deprecations.

## When to use
- You are working on a pypi project and need: A library to handle automated deprecations.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install deprecation
```

## Configuration and usage
See the upstream documentation at http://deprecation.readthedocs.io/en/latest/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists deprecation version 2.1.0 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/deprecation/json | 2026-12-12 |
| `ev-002` | Demand evidence: 76,575,941 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/deprecation | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
