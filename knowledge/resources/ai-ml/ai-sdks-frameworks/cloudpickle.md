---
schema_version: "2.0.0"
id: "tech:cloudpickle"
record_revision: 3
kind: "library"
name: "cloudpickle"
aliases: []
summary: "Pickler class to extend the standard pickle.Pickler functionality."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "cloudpickle", github_repo: "cloudpipe/cloudpickle"}
links:
  official_site: null
  documentation: "https://github.com/cloudpipe/cloudpickle/blob/HEAD/README.md"
  repository: "https://github.com/cloudpipe/cloudpickle"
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
  note: "Listed on the PyPI registry at version 3.1.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.1.3","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-04-16"},{"major":"1","status":"eol","released_at":"2019-05-06","snapshot_path":"knowledge/versions/tech-cloudpickle/1.md","migration_url":"https://pypi.org/pypi/cloudpickle/json"},{"major":"2","status":"unknown","released_at":"2021-09-10"},{"major":"3","status":"current","released_at":"2023-10-16"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Pickler class to extend the standard pickle.Pickler functionality."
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
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: "tech:dask"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Dask uses cloudpickle to serialize Python functions and closures for distributed execution."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:spark"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "cloudpickle serializes Python closures for Spark compatibility in distributed Python workloads."
    status: "verified"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in the cloudpickle repository states BSD-3-Clause terms.", source_url: "https://github.com/cloudpipe/cloudpickle/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official cloudpickle repository README describes cloudpickle and its usage.", source_url: "https://github.com/cloudpipe/cloudpickle/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml manifest in the cloudpickle repository declares the cloudpickle package.", source_url: "https://github.com/cloudpipe/cloudpickle/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official cloudpipe/cloudpickle releases page publishes the 3.x release history used for tracked majors."
    source_url: "https://github.com/cloudpipe/cloudpickle/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official cloudpipe/cloudpickle releases page lists published cloudpickle releases."
    source_url: "https://github.com/cloudpipe/cloudpickle/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official cloudpipe/cloudpickle release v3.1.3 confirms cloudpickle version 3.1.3 published."
    source_url: "https://github.com/cloudpipe/cloudpickle/releases/tag/v3.1.3"
    source_tier: "tier1_official_primary"
    version_scope: "3.1.3"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official pyproject.toml manifest in the cloudpickle repository declares the cloudpickle package and its dependencies."
    source_url: "https://github.com/cloudpipe/cloudpickle/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "cloudpickle"
  install_command: "pip install cloudpickle"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: cloudpipe
  type: company
  url: https://github.com/cloudpipe
---

# cloudpickle

## Overview
Pickler class to extend the standard pickle.Pickler functionality.

## When to use
- You are working on a pypi project and need: Pickler class to extend the standard pickle.Pickler functionality.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install cloudpickle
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
- Latest stable recorded at creation: 3.1.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists cloudpickle version 3.1.3 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/cloudpickle/json | 2026-12-12 |
| `ev-002` | Demand evidence: 247,251,445 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/cloudpickle | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
