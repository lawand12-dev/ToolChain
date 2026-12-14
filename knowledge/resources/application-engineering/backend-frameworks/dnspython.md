---
schema_version: "2.0.0"
id: "tech:dnspython"
record_revision: 2
kind: "library"
name: "dnspython"
aliases: []
summary: "dnspython INTRODUCTION dnspython is a DNS toolkit for Python."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "dnspython", github_repo: "rthalley/dnspython"}
links:
  official_site: "https://dnspython.readthedocs.io/en/stable/"
  documentation: null
  repository: "https://github.com/rthalley/dnspython"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "ISC", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "ISC licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 2.9.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.9.2","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2013-07-22"},{"major":"2","status":"current","released_at":"2020-07-17"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: dnspython INTRODUCTION dnspython is a DNS toolkit for Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:coverage
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:hypercorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:ruff
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:cryptography
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:h2
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:trio
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists dnspython version 2.9.2 under license ISC (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/dnspython/json", "source_tier": "tier2_registry_advisory", "version_scope": "2.9.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 335,629,289 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/dnspython", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms dnspython module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/dnspython/json","source_tier":"tier2_registry_advisory","version_scope":"2.9.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:dnspython: maintainer.name, maintainer.type (source: https://pypi.org/pypi/dnspython/json).'
    source_url: https://pypi.org/pypi/dnspython/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:coverage for tech:dnspython: PyPI requires_dist of dnspython@2.9.2: coverage>=7.15; extra == "dev" (source: https://pypi.org/pypi/dnspython/json).'
    source_url: https://pypi.org/pypi/dnspython/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:hypercorn for tech:dnspython: PyPI requires_dist of dnspython@2.9.2: hypercorn>=0.18.0; extra == "dev" (source: https://pypi.org/pypi/dnspython/json).'
    source_url: https://pypi.org/pypi/dnspython/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:dnspython: PyPI requires_dist of dnspython@2.9.2: pytest>=9.1; extra == "dev" (source: https://pypi.org/pypi/dnspython/json).'
    source_url: https://pypi.org/pypi/dnspython/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:dnspython: PyPI requires_dist of dnspython@2.9.2: pytest-cov>=7.1; extra == "dev" (source: https://pypi.org/pypi/dnspython/json).'
    source_url: https://pypi.org/pypi/dnspython/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:ruff for tech:dnspython: PyPI requires_dist of dnspython@2.9.2: ruff>=0.16.0; extra == "dev" (source: https://pypi.org/pypi/dnspython/json).'
    source_url: https://pypi.org/pypi/dnspython/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:dnspython: PyPI requires_dist of dnspython@2.9.2: sphinx>=9.1.0; python_full_version >= "3.12" and extra == "dev" (source: https://pypi.org/pypi/dnspython/json).'
    source_url: https://pypi.org/pypi/dnspython/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:cryptography for tech:dnspython: PyPI requires_dist of dnspython@2.9.2: cryptography>=50; extra == "dnssec" (source: https://pypi.org/pypi/dnspython/json).'
    source_url: https://pypi.org/pypi/dnspython/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:h2 for tech:dnspython: PyPI requires_dist of dnspython@2.9.2: h2>=4.4; extra == "doh" (source: https://pypi.org/pypi/dnspython/json).'
    source_url: https://pypi.org/pypi/dnspython/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:trio for tech:dnspython: PyPI requires_dist of dnspython@2.9.2: trio>=0.34; extra == "trio" (source: https://pypi.org/pypi/dnspython/json).'
    source_url: https://pypi.org/pypi/dnspython/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/dnspython/json). pypi releases: major 1 last published 2018-12-08; major 2 first published 2020-06-20; zero publishes since'
    source_url: https://pypi.org/pypi/dnspython/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "dnspython"
  install_command: "pip install dnspython"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Bob Halley
  type: unknown
---

# dnspython

## Overview
dnspython INTRODUCTION dnspython is a DNS toolkit for Python.

## When to use
- You are working on a pypi project and need: dnspython INTRODUCTION dnspython is a DNS toolkit for Python.

## When to avoid
- Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install dnspython
```

## Configuration and usage
See the upstream documentation at https://dnspython.readthedocs.io/en/stable/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.9.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists dnspython version 2.9.2 under license ISC (accessed 2026-12-12). | pypi.org/pypi/dnspython/json | 2026-12-12 |
| `ev-002` | Demand evidence: 335,629,289 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/dnspython | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
