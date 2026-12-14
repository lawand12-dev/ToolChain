---
schema_version: "2.0.0"
id: "tech:quantlib"
record_revision: 2
kind: "library"
name: "QuantLib"
aliases: []
summary: "Python bindings for the QuantLib library."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["python"]
external_ids: {pypi_package: "QuantLib"}
links:
  official_site: "https://www.quantlib.org"
  documentation: null
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "BSD-3-Clause"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Official site calls QuantLib a free/open-source library under a modified BSD license suitable for free and proprietary applications; no price stated."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 1.44 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.44", lts: null, tracked_majors: [{major: "1", status: "current", released_at: "2019-08-30"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Python bindings for the QuantLib library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:cpp
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists QuantLib version 1.44 (accessed 2026-12-12); license terms were not captured as SPDX in this record.", "source_url": "https://pypi.org/pypi/QuantLib/json", "source_tier": "tier2_registry_advisory", "version_scope": "1.44", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 618,482 PyPI downloads last month (pypistats.org); named in 2026 quant-finance library roundups (dataloopr.com).", "source_url": "https://pypistats.org/packages/quantlib", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "Official pricing page states: Official site calls QuantLib a free/open-source library under a modified BSD license suitable for free and proprietary applications; no price stated. (accessed 2026-12-12).", "source_url": "https://www.quantlib.org/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Registry metadata (PyPI) lists BSD-3-Clause for this package (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/QuantLib/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-005","claim":"PyPI registry confirms QuantLib module formats wheel (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/QuantLib/json","source_tier":"tier2_registry_advisory","version_scope":"1.44","observed_at":"2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:quantlib: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/QuantLib/json).'
    source_url: https://pypi.org/pypi/QuantLib/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:cpp for tech:quantlib: Official site: ''QuantLib is written in C++ with a clean object model, and is then exported to different languages such as C#, Java, Python, and R.'' [fetched via Context web-search…'
    source_url: https://www.quantlib.org/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "QuantLib"
  install_command: "pip install QuantLib"
  module_formats: ["wheel"]
maintainer:
  name: QuantLib Team
  type: unknown
---

# QuantLib

## Overview
Python bindings for the QuantLib library.

## When to use
- You are working on a pypi project and need: Python bindings for the QuantLib library.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install QuantLib
```

## Configuration and usage
See the upstream documentation at https://www.quantlib.org; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.44 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists QuantLib version 1.44 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/QuantLib/json | 2026-12-12 |
| `ev-002` | Demand evidence: 618,482 PyPI downloads last month (pypistats.org); named in 2026 quant-finance library roundups (dataloopr.com). | pypistats.org/packages/quantlib | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
