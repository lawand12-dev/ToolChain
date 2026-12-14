---
schema_version: "2.0.0"
id: "tech:threadpoolctl"
record_revision: 2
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
  documentation: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
  - {"id": "ev-001", "claim": "PyPI registry lists threadpoolctl version 3.8.0 under license BSD-3-Clause (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/threadpoolctl/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.8.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 254,396,188 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/threadpoolctl", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms threadpoolctl module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/threadpoolctl/json","source_tier":"tier2_registry_advisory","version_scope":"3.8.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:threadpoolctl: versions.tracked_majors (source: https://pypi.org/pypi/threadpoolctl/json).'
    source_url: https://pypi.org/pypi/threadpoolctl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:threadpoolctl: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/joblib/threadpoolctl).'
    source_url: https://github.com/joblib/threadpoolctl
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/threadpoolctl/json). pypi releases: major 1 last published 2019-09-12; major 3 first published 2021-10-01; zero publishes since'
    source_url: https://pypi.org/pypi/threadpoolctl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:python for tech:threadpoolctl: README heading ''# Thread-pool Controls'' + ''Python helpers to limit the number of threads used in the threadpool-backed of common native libraries used for scientific…'
    source_url: https://raw.githubusercontent.com/joblib/threadpoolctl/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:numpy for tech:threadpoolctl: README: ''Get a JSON description of thread-pools initialized when importing python packages such as numpy or scipy for instance:'' + ''python -m threadpoolctl -i numpy…'
    source_url: https://raw.githubusercontent.com/joblib/threadpoolctl/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: relationship works_with tech:scipy for tech:threadpoolctl: README: ''Get a JSON description of thread-pools initialized when importing python packages such as numpy or scipy for instance:'' + ''python -m threadpoolctl -i numpy…'
    source_url: https://raw.githubusercontent.com/joblib/threadpoolctl/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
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
