---
schema_version: "2.0.0"
id: "tech:ta-lib"
record_revision: 3
kind: "library"
name: "TA-Lib"
aliases: []
summary: "Python wrapper for TA-Lib, the technical analysis library."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["python"]
external_ids: {pypi_package: "TA-Lib", github_repo: "TA-Lib/ta-lib"}
links:
  official_site: null
  documentation: https://ta-lib.org/
  repository: "https://github.com/TA-Lib/ta-lib"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "BSD-3-Clause"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "License section: BSD 3-Clause, free for open-source and commercial use; no price stated."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 0.8.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.8.4", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2015-06-01"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Python wrapper for TA-Lib, the technical analysis library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:numpy
    relation: requires
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: "tech:pandas"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "TA-Lib technical-analysis indicators are applied to price series that Python workflows often hold in pandas DataFrames."
    status: "conditional"
    evidence_ids: ["ev-008"]
  - target_id: "tech:polars"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "TA-Lib indicators operate on numeric series, which Polars DataFrames also hold for expression-based processing."
    status: "conditional"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official TA-Lib/ta-lib release v0.8.4 confirms latest stable version 0.8.4.", source_url: "https://github.com/TA-Lib/ta-lib/releases/tag/v0.8.4", source_tier: "tier1_official_primary", version_scope: "0.8.4", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official TA-Lib/ta-lib LICENSE states BSD 3-Clause terms with three redistribution conditions.", source_url: "https://raw.githubusercontent.com/TA-Lib/ta-lib/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official VERSION file in the v0.8.4 release tree contains version 0.8.4.", source_url: "https://raw.githubusercontent.com/TA-Lib/ta-lib/v0.8.4/VERSION", source_tier: "tier1_official_primary", version_scope: "0.8.4", observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: License section: BSD 3-Clause, free for open-source and commercial use; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/TA-Lib/ta-lib", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official TA-Lib/ta-lib repository contains the TA-Lib source code.", source_url: "https://github.com/TA-Lib/ta-lib", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official TA-Lib/ta-lib releases page publishes the 0.x release history."
    source_url: "https://github.com/TA-Lib/ta-lib/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official documentation for ta-lib is published at https://ta-lib.org/."
    source_url: "https://ta-lib.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official README describes TA-Lib as implementing standard technical analysis algorithms used across the industry since 2001."
    source_url: "https://raw.githubusercontent.com/TA-Lib/ta-lib/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "TA-Lib"
  install_command: "pip install TA-Lib"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: TA-Lib
  type: company
  url: https://github.com/TA-Lib
---

# TA-Lib

## Overview
Python wrapper for TA-Lib, the technical analysis library.

## When to use
- You are working on a pypi project and need: Python wrapper for TA-Lib, the technical analysis library.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install TA-Lib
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
- Latest stable recorded at creation: 0.8.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists TA-Lib version 0.8.4 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/TA-Lib/json | 2026-12-12 |
| `ev-002` | Demand evidence: 746,337 PyPI downloads last month (pypistats.org); named in 2026 quant-finance library roundups (dataloopr.com). | pypistats.org/packages/ta-lib | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
