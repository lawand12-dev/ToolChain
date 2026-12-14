---
schema_version: "2.0.0"
id: "tech:pypdf"
record_revision: 2
kind: "library"
name: "pypdf"
aliases: []
summary: "Pure-Python PDF library for merging, splitting, extracting text and forms."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: [open-source]
external_ids: {pypi_package: "pypdf", github_repo: "py-pdf/pypdf"}
links:
  official_site: "https://pypdf.readthedocs.io/en/latest/"
  documentation: null
  repository: "https://github.com/py-pdf/pypdf"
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
  note: "Listed on the PyPI registry at version 7.3.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.3.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2014-05-17"},{"major":"3","status":"unknown","released_at":"2022-12-23"},{"major":"4","status":"unknown","released_at":"2024-01-19"},{"major":"5","status":"unknown","released_at":"2024-09-17"},{"major":"6","status":"unknown","released_at":"2025-08-11"},{"major":"7","status":"current","released_at":"2026-11-06"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Pure-Python PDF library for merging, splitting, extracting text and forms."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:brotli
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:cryptography
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:pycryptodome
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:fonttools
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: tech:pillow
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists pypdf version 7.3.1 under license BSD-3-Clause (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/pypdf/json", "source_tier": "tier2_registry_advisory", "version_scope": "7.3.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 251,940,650 PyPI downloads last month (pypistats.org).", "source_url": "https://pypistats.org/packages/pypdf", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms pypdf module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/pypdf/json","source_tier":"tier2_registry_advisory","version_scope":"7.3.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:pypdf: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/pypdf/json).'
    source_url: https://pypi.org/pypi/pypdf/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship integrates_with tech:brotli for tech:pypdf: PyPI extra "brotli" of pypdf@7.3.1 optionally pulls in brotli>=1.2.0 (source: https://pypi.org/pypi/pypdf/json).'
    source_url: https://pypi.org/pypi/pypdf/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship integrates_with tech:cryptography for tech:pypdf: PyPI extra "crypto" of pypdf@7.3.1 optionally pulls in cryptography>=43 (source: https://pypi.org/pypi/pypdf/json).'
    source_url: https://pypi.org/pypi/pypdf/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship integrates_with tech:pycryptodome for tech:pypdf: PyPI extra "cryptodome" of pypdf@7.3.1 optionally pulls in pycryptodome (source: https://pypi.org/pypi/pypdf/json).'
    source_url: https://pypi.org/pypi/pypdf/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship integrates_with tech:fonttools for tech:pypdf: PyPI extra "fonts" of pypdf@7.3.1 optionally pulls in fonttools (source: https://pypi.org/pypi/pypdf/json).'
    source_url: https://pypi.org/pypi/pypdf/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: relationship integrates_with tech:pillow for tech:pypdf: PyPI extra "full" of pypdf@7.3.1 optionally pulls in pillow>=8.0.0 (source: https://pypi.org/pypi/pypdf/json).'
    source_url: https://pypi.org/pypi/pypdf/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-010
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/pypdf/json). pypi releases: major 1 last published 2014-05-17; major 3 first published 2022-12-23; zero publishes since'
    source_url: https://pypi.org/pypi/pypdf/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "pypdf"
  install_command: "pip install pypdf"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: stefan6419846
  type: unknown
---

# pypdf

## Overview
Pure-Python PDF library for merging, splitting, extracting text and forms.

## When to use
- You are working on a pypi project and need: Pure-Python PDF library for merging, splitting, extracting text and forms.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install pypdf
```

## Configuration and usage
See the upstream documentation at https://pypdf.readthedocs.io/en/latest/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 7.3.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pypdf version 7.3.1 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/pypdf/json | 2026-12-12 |
| `ev-002` | Demand evidence: 251,940,650 PyPI downloads last month (pypistats.org). | pypistats.org/packages/pypdf | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
