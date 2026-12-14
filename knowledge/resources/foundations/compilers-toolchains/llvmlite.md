---
schema_version: "2.0.0"
id: "tech:llvmlite"
record_revision: 2
kind: "library"
name: "llvmlite"
aliases: []
summary: "lightweight wrapper around basic LLVM functionality."
primary_category: "foundations"
subcategory: "compilers-toolchains"
tags: ["open-source"]
external_ids: {pypi_package: "llvmlite", github_repo: "numba/llvmlite"}
links:
  official_site: null
  documentation: https://llvmlite.pydata.org/
  repository: "https://github.com/numba/llvmlite"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-2-Clause AND Apache-2.0 WITH LLVM-exception", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-2-Clause AND Apache-2.0 WITH LLVM-exception licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 0.50.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.50.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2014-12-17"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: lightweight wrapper around basic LLVM functionality."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-2-Clause AND Apache-2.0 WITH LLVM-exception terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:llvm
    relation: integrates_with
    status: conditional
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists llvmlite version 0.50.0 under license BSD-2-Clause AND Apache-2.0 WITH LLVM-exception (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/llvmlite/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.50.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 78,213,206 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/llvmlite", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms llvmlite module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/llvmlite/json","source_tier":"tier2_registry_advisory","version_scope":"0.50.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:llvmlite: versions.tracked_majors (source: https://pypi.org/pypi/llvmlite/json).'
    source_url: https://pypi.org/pypi/llvmlite/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:llvmlite: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/numba/llvmlite).'
    source_url: https://github.com/numba/llvmlite
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship integrates_with tech:llvm for tech:llvmlite: README approach: "A small C wrapper around the parts of the LLVM C++ API ... A ctypes Python wrapper around the C API" (source:…'
    source_url: https://raw.githubusercontent.com/numba/llvmlite/HEAD/README.rst
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "llvmlite"
  install_command: "pip install llvmlite"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: numba
  type: company
  url: https://github.com/numba
---

# llvmlite

## Overview
lightweight wrapper around basic LLVM functionality.

## When to use
- You are working on a pypi project and need: lightweight wrapper around basic LLVM functionality.

## When to avoid
- Your license policy cannot accept BSD-2-Clause AND Apache-2.0 WITH LLVM-exception terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install llvmlite
```

## Configuration and usage
See the upstream documentation at http://llvmlite.readthedocs.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.50.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists llvmlite version 0.50.0 under license BSD-2-Clause AND Apache-2.0 WITH LLVM-exception (accessed 2026-12-12). | pypi.org/pypi/llvmlite/json | 2026-12-12 |
| `ev-002` | Demand evidence: 78,213,206 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/llvmlite | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
