---
schema_version: "2.0.0"
id: "tech:clickhouse-driver"
record_revision: 2
kind: "library"
name: "clickhouse-driver"
aliases: []
summary: "Python driver with native interface for ClickHouse."
primary_category: "data-systems"
subcategory: "relational-databases"
tags: ["open-source"]
external_ids: {pypi_package: "clickhouse-driver", github_repo: "mymarilyn/clickhouse-driver"}
links:
  official_site: "https://clickhouse-driver.readthedocs.io"
  documentation: null
  repository: "https://github.com/mymarilyn/clickhouse-driver"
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
  note: "Listed on the PyPI registry at version 0.2.11 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.2.11", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2017-05-13"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Python driver with native interface for ClickHouse."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pytz
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:tzlocal
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:lz4
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:arrow
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists clickhouse-driver version 0.2.11 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/clickhouse-driver/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.2.11", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 12,759,224 PyPI downloads last month (pypistats.org); ORM/driver territory surfaced via Context.dev web-search (pythondataengineering.net ORM roundup).", "source_url": "https://pypistats.org/packages/clickhouse-driver", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms clickhouse-driver module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/clickhouse-driver/json","source_tier":"tier2_registry_advisory","version_scope":"0.2.11","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:clickhouse-driver: maintainer.name, maintainer.type (source: https://pypi.org/pypi/clickhouse-driver/json).'
    source_url: https://pypi.org/pypi/clickhouse-driver/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:pytz for tech:clickhouse-driver: PyPI requires_dist of clickhouse-driver@0.2.11: pytz (source: https://pypi.org/pypi/clickhouse-driver/json).'
    source_url: https://pypi.org/pypi/clickhouse-driver/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:tzlocal for tech:clickhouse-driver: PyPI requires_dist of clickhouse-driver@0.2.11: tzlocal (source: https://pypi.org/pypi/clickhouse-driver/json).'
    source_url: https://pypi.org/pypi/clickhouse-driver/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:lz4 for tech:clickhouse-driver: PyPI requires_dist of clickhouse-driver@0.2.11: lz4<=3.0.1; implementation_name == "pypy" and extra == "lz4" (source: https://pypi.org/pypi/clickhouse-driver/json).'
    source_url: https://pypi.org/pypi/clickhouse-driver/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:clickhouse-driver: PyPI requires_dist of clickhouse-driver@0.2.11: numpy>=1.12.0; extra == "numpy" (source: https://pypi.org/pypi/clickhouse-driver/json).'
    source_url: https://pypi.org/pypi/clickhouse-driver/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:clickhouse-driver: PyPI requires_dist of clickhouse-driver@0.2.11: pandas>=0.24.0; extra == "numpy" (source: https://pypi.org/pypi/clickhouse-driver/json).'
    source_url: https://pypi.org/pypi/clickhouse-driver/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:arrow for tech:clickhouse-driver: PyPI requires_dist of clickhouse-driver@0.2.11: pyarrow>=8.0.0; extra == "arrow" (source: https://pypi.org/pypi/clickhouse-driver/json).'
    source_url: https://pypi.org/pypi/clickhouse-driver/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "clickhouse-driver"
  install_command: "pip install clickhouse-driver"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Konstantin Lebedev
  type: unknown
---

# clickhouse-driver

## Overview
Python driver with native interface for ClickHouse.

## When to use
- You are working on a pypi project and need: Python driver with native interface for ClickHouse.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install clickhouse-driver
```

## Configuration and usage
See the upstream documentation at https://clickhouse-driver.readthedocs.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.2.11 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists clickhouse-driver version 0.2.11 under license MIT (accessed 2026-12-12). | pypi.org/pypi/clickhouse-driver/json | 2026-12-12 |
| `ev-002` | Demand evidence: 12,759,224 PyPI downloads last month (pypistats.org); ORM/driver territory surfaced via Context.dev web-search (pythondataengineering.net ORM roundup). | pypistats.org/packages/clickhouse-driver | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
