---
schema_version: "2.0.0"
id: "tech:sympy"
record_revision: 3
kind: "library"
name: "sympy"
aliases: []
summary: "Computer algebra system (CAS) in Python."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "sympy", github_repo: "sympy/sympy"}
links:
  official_site: "https://sympy.org"
  documentation: "https://docs.sympy.org/latest/tutorial/index.html"
  repository: "https://github.com/sympy/sympy"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD License", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD License licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 1.14.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.14.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2008-04-26"}, {major: "1", status: "current", released_at: "2016-03-09"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Computer algebra system (CAS) in Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: "tech:numpy"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "SymPy integrates with the Python scientific stack, including NumPy arrays in numerical workflows."
    status: "conditional"
    evidence_ids: ["ev-006"]
  - target_id: "tech:scipy"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "SymPy sits in the Python scientific ecosystem alongside SciPy for symbolic and numerical computing."
    status: "conditional"
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official SymPy LICENSE file states the redistribution terms for SymPy.", source_url: "https://raw.githubusercontent.com/sympy/sympy/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official sympy/sympy release sympy-1.14.0 confirms SymPy version 1.14.0.", source_url: "https://github.com/sympy/sympy/releases/tag/sympy-1.14.0", source_tier: "tier1_official_primary", version_scope: "1.14.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official SymPy pyproject.toml at HEAD declares the SymPy package build configuration.", source_url: "https://raw.githubusercontent.com/sympy/sympy/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official sympy/sympy repository publishes the SymPy source code."
    source_url: "https://github.com/sympy/sympy"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official SymPy README.md describes SymPy as a computer algebra system written in pure Python."
    source_url: "https://raw.githubusercontent.com/sympy/sympy/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official NumPy repository describes NumPy as a foundational Python array library for numerical computing."
    source_url: "https://github.com/numpy/numpy"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official SciPy repository describes SciPy as a Python scientific-computing library built on NumPy."
    source_url: "https://github.com/scipy/scipy"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "sympy"
  install_command: "pip install sympy"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: SymPy development team
  type: unknown
---

# sympy

## Overview
Computer algebra system (CAS) in Python.

## When to use
- You are working on a pypi project and need: Computer algebra system (CAS) in Python.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install sympy
```

## Configuration and usage
See the upstream documentation at https://sympy.org; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.14.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists sympy version 1.14.0 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/sympy/json | 2026-12-12 |
| `ev-002` | Demand evidence: 184,788,595 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/sympy | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
