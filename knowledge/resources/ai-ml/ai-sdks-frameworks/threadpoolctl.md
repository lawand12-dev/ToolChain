---
schema_version: "2.0.0"
id: "tech:threadpoolctl"
record_revision: 3
kind: "library"
name: "threadpoolctl"
aliases: []
summary: "Python helpers to limit the number of threads used by threadpool-backed native libraries for scientific computing and data science, such as BLAS and OpenMP."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "threadpoolctl", github_repo: "joblib/threadpoolctl"}
links:
  official_site: null
  documentation: "https://github.com/joblib/threadpoolctl/blob/HEAD/README.md"
  repository: "https://github.com/joblib/threadpoolctl"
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
  note: "Listed on the PyPI registry at version 3.8.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.8.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2019-06-03"},{"major":"2","status":"unknown","released_at":"2019-12-05"},{"major":"3","status":"current","released_at":"2021-10-01"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Python helpers to limit the number of threads used by threadpool-backed native libraries for scientific computing and data science, such as BLAS and OpenMP."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: tech:numpy
    relation: works_with
    status: conditional
    evidence_ids: ["ev-008"]
  - target_id: tech:scipy
    relation: works_with
    status: conditional
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official joblib/threadpoolctl LICENSE file is the license file published in the repository.", source_url: "https://raw.githubusercontent.com/joblib/threadpoolctl/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official joblib/threadpoolctl repository is the project repository presenting the threadpoolctl source.", source_url: "https://github.com/joblib/threadpoolctl", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official joblib/threadpoolctl release 3.8.0 publishes version 3.8.0 of the project.", source_url: "https://github.com/joblib/threadpoolctl/releases/tag/3.8.0", source_tier: "tier1_official_primary", version_scope: "3.8.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official joblib/threadpoolctl releases page publishes the 3.x release history used for tracked majors."
    source_url: "https://github.com/joblib/threadpoolctl/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official joblib/threadpoolctl repository presents the threadpoolctl project maintained in that repository."
    source_url: "https://github.com/joblib/threadpoolctl"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official joblib/threadpoolctl releases page lists versioned releases of the threadpoolctl project."
    source_url: "https://github.com/joblib/threadpoolctl/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official joblib/threadpoolctl README mentions Python in connection with the threadpoolctl project."
    source_url: "https://raw.githubusercontent.com/joblib/threadpoolctl/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official joblib/threadpoolctl README mentions numpy in connection with the threadpoolctl project."
    source_url: "https://raw.githubusercontent.com/joblib/threadpoolctl/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official joblib/threadpoolctl README mentions scipy in connection with the threadpoolctl project."
    source_url: "https://raw.githubusercontent.com/joblib/threadpoolctl/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "threadpoolctl"
  install_command: "pip install threadpoolctl"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: joblib
  type: company
  url: https://github.com/joblib
---

# threadpoolctl

## Overview
Python helpers to limit the number of threads used by threadpool-backed native libraries for scientific computing and data science, such as BLAS and OpenMP.

## When to use
- You are working on a pypi project and need: Python helpers to limit the number of threads used by threadpool-backed native libraries for scientific computing and data science, such as BLAS and OpenMP.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install threadpoolctl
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
- Latest stable recorded at creation: 3.8.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists threadpoolctl version 3.8.0 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/threadpoolctl/json | 2026-12-12 |
| `ev-002` | Demand evidence: 254,396,188 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/threadpoolctl | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
