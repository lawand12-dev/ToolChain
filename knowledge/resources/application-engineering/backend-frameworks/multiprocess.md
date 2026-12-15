---
schema_version: "2.0.0"
id: "tech:multiprocess"
record_revision: 3
kind: "library"
name: "multiprocess"
aliases: []
summary: "better multiprocessing and multithreading in Python."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "multiprocess", github_repo: "uqfoundation/multiprocess"}
links:
  official_site: null
  documentation: "https://multiprocess.readthedocs.io/en/latest/"
  repository: "https://github.com/uqfoundation/multiprocess"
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
  note: "Listed on the PyPI registry at version 0.70.19 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.70.19", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2015-06-20"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: better multiprocessing and multithreading in Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:dill
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:joblib"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "multiprocess forks stdlib multiprocessing with dill serialization, while joblib focuses on lightweight pipelining and caching of Python functions."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "multiprocess setup.py declares python_requires >=3.10 and builds on the standard Python multiprocessing module."
    status: "verified"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official multiprocess LICENSE file states BSD 3-clause license terms for multiprocess (California Institute of Technology / Uncertainty Quantification Foundation).", source_url: "https://raw.githubusercontent.com/uqfoundation/multiprocess/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official multiprocess repository contains the multiprocess package, a fork of Python multiprocessing extending it with dill-based serialization.", source_url: "https://github.com/uqfoundation/multiprocess", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official multiprocess setup.py declares name multiprocess, license BSD-3-Clause and python_requires >=3.10.", source_url: "https://raw.githubusercontent.com/uqfoundation/multiprocess/HEAD/setup.py", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official multiprocess README describes multiprocess as better multiprocessing and multithreading in Python."
    source_url: "https://raw.githubusercontent.com/uqfoundation/multiprocess/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official multiprocess setup.py declares install dependency dill>=0.4.1 for multiprocess."
    source_url: "https://raw.githubusercontent.com/uqfoundation/multiprocess/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official joblib GitHub repository describes joblib as lightweight pipelining with Python functions for parallel computing."
    source_url: "https://github.com/joblib/joblib"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "multiprocess"
  install_command: "pip install multiprocess"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Mike McKerns
  type: unknown
---

# multiprocess

## Overview
better multiprocessing and multithreading in Python.

## When to use
- You are working on a pypi project and need: better multiprocessing and multithreading in Python.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install multiprocess
```

## Configuration and usage
See the upstream documentation at http://multiprocess.rtfd.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.70.19 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists multiprocess version 0.70.19 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/multiprocess/json | 2026-12-12 |
| `ev-002` | Demand evidence: 84,989,479 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/multiprocess | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
