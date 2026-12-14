---
schema_version: "2.0.0"
id: "tech:pint"
record_revision: 2
kind: "library"
name: "Pint"
aliases: []
summary: Pint is a Python package to define, operate and manipulate physical quantities, allowing arithmetic operations between them and conversions between units.
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "Pint", github_repo: "hgrecco/pint"}
links:
  official_site: "https://pint.readthedocs.io/"
  documentation: null
  repository: "https://github.com/hgrecco/pint"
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
  note: "Listed on the PyPI registry at version 0.26.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.26.2", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2012-07-26"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Physical quantities module."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:platformdirs
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:dask
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:xarray
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:docutils
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:ipython
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:numba
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:pygments
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists Pint version 0.26.2 under license BSD-3-Clause (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/Pint/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.26.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 10,412,795 PyPI downloads last month (pypistats.org); named in 2026 quant-finance library roundups (dataloopr.com).", "source_url": "https://pypistats.org/packages/pint", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms Pint module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/Pint/json","source_tier":"tier2_registry_advisory","version_scope":"0.26.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:pint: versions.tracked_majors (source: https://pypi.org/pypi/Pint/json).'
    source_url: https://pypi.org/pypi/Pint/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:pint: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/hgrecco/pint).'
    source_url: https://github.com/hgrecco/pint
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:platformdirs for tech:pint: PyPI requires_dist of Pint@0.26.2: platformdirs>=2.1.0 (source: https://pypi.org/pypi/Pint/json).'
    source_url: https://pypi.org/pypi/Pint/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:dask for tech:pint: PyPI requires_dist of Pint@0.26.2: dask<2025.3.0; extra == "all" (source: https://pypi.org/pypi/Pint/json).'
    source_url: https://pypi.org/pypi/Pint/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:matplotlib for tech:pint: PyPI requires_dist of Pint@0.26.2: matplotlib; extra == "all" (source: https://pypi.org/pypi/Pint/json).'
    source_url: https://pypi.org/pypi/Pint/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:pint: PyPI requires_dist of Pint@0.26.2: numpy>=2.0.0; extra == "all" (source: https://pypi.org/pypi/Pint/json).'
    source_url: https://pypi.org/pypi/Pint/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:scipy for tech:pint: PyPI requires_dist of Pint@0.26.2: scipy; extra == "all" (source: https://pypi.org/pypi/Pint/json).'
    source_url: https://pypi.org/pypi/Pint/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:xarray for tech:pint: PyPI requires_dist of Pint@0.26.2: xarray; extra == "all" (source: https://pypi.org/pypi/Pint/json).'
    source_url: https://pypi.org/pypi/Pint/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:pint: PyPI requires_dist of Pint@0.26.2: pytest; extra == "codspeed" (source: https://pypi.org/pypi/Pint/json).'
    source_url: https://pypi.org/pypi/Pint/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:pint: PyPI requires_dist of Pint@0.26.2: pytest-cov; extra == "codspeed" (source: https://pypi.org/pypi/Pint/json).'
    source_url: https://pypi.org/pypi/Pint/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:docutils for tech:pint: PyPI requires_dist of Pint@0.26.2: docutils; extra == "docs" (source: https://pypi.org/pypi/Pint/json).'
    source_url: https://pypi.org/pypi/Pint/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:ipython for tech:pint: PyPI requires_dist of Pint@0.26.2: ipython<=8.12; extra == "docs" (source: https://pypi.org/pypi/Pint/json).'
    source_url: https://pypi.org/pypi/Pint/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:numba for tech:pint: PyPI requires_dist of Pint@0.26.2: numba>=0.59; extra == "docs" (source: https://pypi.org/pypi/Pint/json).'
    source_url: https://pypi.org/pypi/Pint/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:pygments for tech:pint: PyPI requires_dist of Pint@0.26.2: pygments>=2.4; extra == "docs" (source: https://pypi.org/pypi/Pint/json).'
    source_url: https://pypi.org/pypi/Pint/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:pint: PyPI requires_dist of Pint@0.26.2: sphinx<8.2,>=6; extra == "docs" (source: https://pypi.org/pypi/Pint/json).'
    source_url: https://pypi.org/pypi/Pint/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/hgrecco/pint). README.rst: ''Pint is a Python package to define, operate and manipulate physical quantities: the product of a numerical value and a unit of measurement. I…'
    source_url: https://github.com/hgrecco/pint
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "Pint"
  install_command: "pip install Pint"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: hgrecco
  type: unknown
  url: https://github.com/hgrecco
---

# Pint

## Overview
Physical quantities module.

## When to use
- You are working on a pypi project and need: Physical quantities module.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install Pint
```

## Configuration and usage
See the upstream documentation at https://pint.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.26.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists Pint version 0.26.2 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/Pint/json | 2026-12-12 |
| `ev-002` | Demand evidence: 10,412,795 PyPI downloads last month (pypistats.org); named in 2026 quant-finance library roundups (dataloopr.com). | pypistats.org/packages/pint | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
