---
schema_version: "2.0.0"
id: "tech:cython"
record_revision: 1
kind: "developer_tool"
name: "Cython"
aliases: []
summary: "The Cython compiler for writing C extensions in the Python language."
primary_category: "foundations"
subcategory: "compilers-toolchains"
tags: ["python"]
external_ids: {pypi_package: "cython", github_repo: "cython/cython"}
links:
  official_site: "https://cython.readthedocs.io/"
  documentation: https://cython.org
  repository: "https://github.com/cython/cython"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Repo states Apache-2.0; README says Cython itself is licensed under the permissive Apache License; no price stated."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 3.3.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.3.2", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2007-08-31"}, {major: "3", status: "current", released_at: "2023-07-17"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: The Cython compiler for writing C extensions in the Python language."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:numpy
    relation: works_with
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:setuptools
    relation: works_with
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists cython version 3.3.2 (accessed 2026-12-12); license terms were not captured as SPDX in this record.", "source_url": "https://pypi.org/pypi/cython/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.3.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 93,107,001 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/cython", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "LICENSE file text in the project repository identifies Apache-2.0 terms (accessed 2026-12-12).", "source_url": "https://raw.githubusercontent.com/cython/cython/HEAD/LICENSE.txt", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: Repo states Apache-2.0; README says Cython itself is licensed under the permissive Apache License; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/cython/cython", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:cython: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/cython/json).'
    source_url: https://pypi.org/pypi/cython/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:cython: links.documentation (source: https://github.com/cython/cython).'
    source_url: https://github.com/cython/cython
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:numpy for tech:cython: Official Cython documentation ''Working with NumPy'' tutorial (Context.dev highlight of the official readthedocs URL; the clean Craft landing capture contained only navigation/TOC…'
    source_url: https://cython.readthedocs.io/en/latest/src/tutorial/numpy.html
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:setuptools for tech:cython: Official Cython documentation ''Cython for NumPy users'' (Context.dev highlight of the official readthedocs URL, snippet truncated mid-word by compact mode): ''Cython supports…'
    source_url: https://cython.readthedocs.io/en/latest/src/userguide/numpy_tutorial.html
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/cython/cython). README for cython/cython describes “The Cython compiler for writing C extensions in the Python language.”; install tokens seen: pip.'
    source_url: https://github.com/cython/cython
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
maintainer:
  name: Robert Bradshaw, Stefan Behnel, David Woods, Greg Ewing, et al.
  type: unknown
spec:
  interface: cli
  install_methods:
    - pip
  primary_workflows:
    - python_to_c_compilation
    - c_extension_building
  config_files: []
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# Cython

## Overview
The Cython compiler for writing C extensions in the Python language.

## When to use
- You are working on a pypi project and need: The Cython compiler for writing C extensions in the Python language.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install cython
```

## Configuration and usage
See the upstream documentation at https://cython.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.3.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists cython version 3.3.2 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/cython/json | 2026-12-12 |
| `ev-002` | Demand evidence: 93,107,001 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/cython | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
