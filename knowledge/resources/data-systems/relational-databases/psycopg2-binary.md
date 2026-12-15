---
schema_version: "2.0.0"
id: "tech:psycopg2-binary"
record_revision: 3
kind: "library"
name: "psycopg2-binary"
aliases: []
summary: "psycopg2 - Python-PostgreSQL Database Adapter."
primary_category: "data-systems"
subcategory: "relational-databases"
tags: ["open-source"]
external_ids: {pypi_package: "psycopg2-binary", github_repo: "psycopg/psycopg2"}
links:
  official_site: "https://www.psycopg.org/docs/"
  documentation: https://www.psycopg.org/
  repository: "https://github.com/psycopg/psycopg2"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "LGPL-2.0-only", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "LGPL-2.0-only licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 2.9.13 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.9.13", lts: null, tracked_majors: [{major: "2", status: "current", released_at: "2018-01-29"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: psycopg2 - Python-PostgreSQL Database Adapter."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept LGPL-2.0-only terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:postgresql
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "psycopg2-binary is a Python PostgreSQL adapter installed from PyPI."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:psycopg"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "psycopg2-binary and psycopg are both Python PostgreSQL adapters; psycopg2-binary ships prebuilt wheels for psycopg2 while psycopg is the successor package."
    status: "conditional"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official psycopg/psycopg2 LICENSE file states GNU Lesser General Public License terms for psycopg2.", source_url: "https://raw.githubusercontent.com/psycopg/psycopg2/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official psycopg/psycopg2 release 2.9.13 confirms psycopg2-binary version 2.9.13.", source_url: "https://github.com/psycopg/psycopg2/releases/tag/2.9.13", source_tier: "tier1_official_primary", version_scope: "2.9.13", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official psycopg/psycopg2 repository presents psycopg2-binary: the psycopg2 Python-PostgreSQL database adapter.", source_url: "https://github.com/psycopg/psycopg2", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official psycopg2-binary documentation describes the psycopg2 Python-PostgreSQL database adapter."
    source_url: "https://www.psycopg.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official psycopg/psycopg2 repository is the canonical source repository for psycopg2-binary."
    source_url: "https://github.com/psycopg/psycopg2"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official psycopg2 README describes psycopg2 as the most popular PostgreSQL database adapter for Python."
    source_url: "https://raw.githubusercontent.com/psycopg/psycopg2/HEAD/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "psycopg2-binary"
  install_command: "pip install psycopg2-binary"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Daniele Varrazzo
  type: unknown
---

# psycopg2-binary

## Overview
psycopg2 - Python-PostgreSQL Database Adapter.

## When to use
- You are working on a pypi project and need: psycopg2 - Python-PostgreSQL Database Adapter.

## When to avoid
- Your license policy cannot accept LGPL-2.0-only terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install psycopg2-binary
```

## Configuration and usage
See the upstream documentation at https://www.psycopg.org/docs/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.9.13 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists psycopg2-binary version 2.9.13 under license LGPL-2.0-only (accessed 2026-12-12). | pypi.org/pypi/psycopg2-binary/json | 2026-12-12 |
| `ev-002` | Demand evidence: 236,376,317 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/psycopg2-binary | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
