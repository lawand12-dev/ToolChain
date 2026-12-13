---
schema_version: "2.0.0"
id: "tech:narwhals"
record_revision: 2
kind: "library"
name: "narwhals"
aliases: []
summary: "Extremely lightweight compatibility layer between dataframe libraries."
primary_category: "data-systems"
subcategory: "data-integration"
tags: ["open-source"]
external_ids: {pypi_package: "narwhals", github_repo: "narwhals-dev/narwhals"}
links:
  official_site: "https://narwhals-dev.github.io/narwhals/"
  documentation: null
  repository: "https://github.com/narwhals-dev/narwhals"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 2.31.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.31.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2024-02-20"}, {major: "1", status: "unknown", released_at: "2024-07-07"}, {major: "2", status: "current", released_at: "2025-07-28"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Extremely lightweight compatibility layer between dataframe libraries."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:dask
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:duckdb
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:polars
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:arrow
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:sqlparse
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists narwhals version 2.31.0 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/narwhals/json", "source_tier": "tier2_registry_advisory", "version_scope": "2.31.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 186,404,790 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/narwhals", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms narwhals module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/narwhals/json","source_tier":"tier2_registry_advisory","version_scope":"2.31.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:narwhals: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/narwhals/json).'
    source_url: https://pypi.org/pypi/narwhals/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:dask for tech:narwhals: PyPI requires_dist of narwhals@2.31.0: dask[dataframe]>=2024.8; extra == "dask" (source: https://pypi.org/pypi/narwhals/json).'
    source_url: https://pypi.org/pypi/narwhals/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:duckdb for tech:narwhals: PyPI requires_dist of narwhals@2.31.0: duckdb>=1.1; extra == "duckdb" (source: https://pypi.org/pypi/narwhals/json).'
    source_url: https://pypi.org/pypi/narwhals/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:narwhals: PyPI requires_dist of narwhals@2.31.0: packaging>=21.3; extra == "ibis" (source: https://pypi.org/pypi/narwhals/json).'
    source_url: https://pypi.org/pypi/narwhals/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:narwhals: PyPI requires_dist of narwhals@2.31.0: pandas>=1.5.0; extra == "pandas" (source: https://pypi.org/pypi/narwhals/json).'
    source_url: https://pypi.org/pypi/narwhals/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:polars for tech:narwhals: PyPI requires_dist of narwhals@2.31.0: polars>=0.20.4; extra == "polars" (source: https://pypi.org/pypi/narwhals/json).'
    source_url: https://pypi.org/pypi/narwhals/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:arrow for tech:narwhals: PyPI requires_dist of narwhals@2.31.0: pyarrow>=13.0.0; extra == "pyarrow" (source: https://pypi.org/pypi/narwhals/json).'
    source_url: https://pypi.org/pypi/narwhals/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:sqlparse for tech:narwhals: PyPI requires_dist of narwhals@2.31.0: sqlparse>=0.5.5; extra == "sql" (source: https://pypi.org/pypi/narwhals/json).'
    source_url: https://pypi.org/pypi/narwhals/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "narwhals"
  install_command: "pip install narwhals"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Marco Gorelli
  type: unknown
---

# narwhals

## Overview
Extremely lightweight compatibility layer between dataframe libraries.

## When to use
- You are working on a pypi project and need: Extremely lightweight compatibility layer between dataframe libraries.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install narwhals
```

## Configuration and usage
See the upstream documentation at https://narwhals-dev.github.io/narwhals/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.31.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists narwhals version 2.31.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/narwhals/json | 2026-12-12 |
| `ev-002` | Demand evidence: 186,404,790 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/narwhals | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
