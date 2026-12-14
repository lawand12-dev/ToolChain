---
schema_version: "2.0.0"
id: "tech:keyring"
record_revision: 2
kind: "library"
name: "keyring"
aliases: []
summary: The Python keyring library provides easy access to the system keyring service from Python for applications needing safe password storage.
primary_category: "infrastructure-ops"
subcategory: "secrets-config"
tags: ["open-source"]
external_ids: {pypi_package: "keyring", github_repo: "jaraco/keyring"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/jaraco/keyring"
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
  note: "Listed on the PyPI registry at version 25.7.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"25.7.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2009-08-21"},{"major":"1","status":"eol","released_at":"2012-11-30","snapshot_path":"knowledge/versions/tech-keyring/1.md","migration_url":"https://pypi.org/pypi/keyring/json"},{"major":"2","status":"eol","released_at":"2013-08-18","snapshot_path":"knowledge/versions/tech-keyring/2.md","migration_url":"https://pypi.org/pypi/keyring/json"},{"major":"3","status":"eol","released_at":"2013-09-02","snapshot_path":"knowledge/versions/tech-keyring/3.md","migration_url":"https://pypi.org/pypi/keyring/json"},{"major":"4","status":"eol","released_at":"2014-07-31","snapshot_path":"knowledge/versions/tech-keyring/4.md","migration_url":"https://pypi.org/pypi/keyring/json"},{"major":"5","status":"eol","released_at":"2015-02-04","snapshot_path":"knowledge/versions/tech-keyring/5.md","migration_url":"https://pypi.org/pypi/keyring/json"},{"major":"6","status":"eol","released_at":"2016-01-05","snapshot_path":"knowledge/versions/tech-keyring/6.md","migration_url":"https://pypi.org/pypi/keyring/json"},{"major":"7","status":"eol","released_at":"2016-01-09","snapshot_path":"knowledge/versions/tech-keyring/7.md","migration_url":"https://pypi.org/pypi/keyring/json"},{"major":"8","status":"eol","released_at":"2016-01-22","snapshot_path":"knowledge/versions/tech-keyring/8.md","migration_url":"https://pypi.org/pypi/keyring/json"},{"major":"9","status":"eol","released_at":"2016-04-10","snapshot_path":"knowledge/versions/tech-keyring/9.md","migration_url":"https://pypi.org/pypi/keyring/json"},{"major":"10","status":"eol","released_at":"2016-10-20","snapshot_path":"knowledge/versions/tech-keyring/10.md","migration_url":"https://pypi.org/pypi/keyring/json"},{"major":"11","status":"eol","released_at":"2018-01-29","snapshot_path":"knowledge/versions/tech-keyring/11.md","migration_url":"https://pypi.org/pypi/keyring/json"},{"major":"12","status":"eol","released_at":"2018-03-19","snapshot_path":"knowledge/versions/tech-keyring/12.md","migration_url":"https://pypi.org/pypi/keyring/json"},{"major":"13","status":"eol","released_at":"2018-06-17","snapshot_path":"knowledge/versions/tech-keyring/13.md","migration_url":"https://pypi.org/pypi/keyring/json"},{"major":"15","status":"eol","released_at":"2018-09-07","snapshot_path":"knowledge/versions/tech-keyring/15.md","migration_url":"https://pypi.org/pypi/keyring/json"},{"major":"16","status":"eol","released_at":"2018-10-28","snapshot_path":"knowledge/versions/tech-keyring/16.md","migration_url":"https://pypi.org/pypi/keyring/json"},{"major":"17","status":"eol","released_at":"2018-11-30","snapshot_path":"knowledge/versions/tech-keyring/17.md","migration_url":"https://pypi.org/pypi/keyring/json"},{"major":"18","status":"eol","released_at":"2019-02-13","snapshot_path":"knowledge/versions/tech-keyring/18.md","migration_url":"https://pypi.org/pypi/keyring/json"},{"major":"19","status":"eol","released_at":"2019-03-22","snapshot_path":"knowledge/versions/tech-keyring/19.md","migration_url":"https://pypi.org/pypi/keyring/json"},{"major":"20","status":"eol","released_at":"2019-12-08","snapshot_path":"knowledge/versions/tech-keyring/20.md","migration_url":"https://pypi.org/pypi/keyring/json"},{"major":"21","status":"eol","released_at":"2019-12-24","snapshot_path":"knowledge/versions/tech-keyring/21.md","migration_url":"https://pypi.org/pypi/keyring/json"},{"major":"22","status":"eol","released_at":"2021-01-24","snapshot_path":"knowledge/versions/tech-keyring/22.md","migration_url":"https://pypi.org/pypi/keyring/json"},{"major":"23","status":"eol","released_at":"2021-03-06","snapshot_path":"knowledge/versions/tech-keyring/23.md","migration_url":"https://pypi.org/pypi/keyring/json"},{"major":"24","status":"unknown","released_at":"2023-06-20"},{"major":"25","status":"current","released_at":"2024-03-23"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Store and access your passwords safely."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:secretstorage
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:importlib-metadata
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists keyring version 25.7.0 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/keyring/json", "source_tier": "tier2_registry_advisory", "version_scope": "25.7.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 182,253,333 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/keyring", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms keyring module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/keyring/json","source_tier":"tier2_registry_advisory","version_scope":"25.7.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:keyring: versions.tracked_majors (source: https://pypi.org/pypi/keyring/json).'
    source_url: https://pypi.org/pypi/keyring/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:keyring: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/jaraco/keyring).'
    source_url: https://github.com/jaraco/keyring
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:secretstorage for tech:keyring: PyPI requires_dist of keyring@25.7.0: SecretStorage>=3.2; sys_platform == "linux" (source: https://pypi.org/pypi/keyring/json).'
    source_url: https://pypi.org/pypi/keyring/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:importlib-metadata for tech:keyring: PyPI requires_dist of keyring@25.7.0: importlib_metadata>=4.11.4; python_version < "3.12" (source: https://pypi.org/pypi/keyring/json).'
    source_url: https://pypi.org/pypi/keyring/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:keyring: PyPI requires_dist of keyring@25.7.0: pytest!=8.1.*,>=6; extra == "test" (source: https://pypi.org/pypi/keyring/json).'
    source_url: https://pypi.org/pypi/keyring/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:keyring: PyPI requires_dist of keyring@25.7.0: sphinx>=3.5; extra == "doc" (source: https://pypi.org/pypi/keyring/json).'
    source_url: https://pypi.org/pypi/keyring/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:keyring: PyPI requires_dist of keyring@25.7.0: pytest-cov; extra == "cover" (source: https://pypi.org/pypi/keyring/json).'
    source_url: https://pypi.org/pypi/keyring/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/keyring/json). pypi releases: major 0 last published 2012-11-29; major 4 first published 2014-07-31; zero publishes since || pypi releases: major 1 la…'
    source_url: https://pypi.org/pypi/keyring/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-012
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/jaraco/keyring). README.rst: ''The Python keyring library provides an easy way to access the system keyring service from python. It can be used in any application that ne…'
    source_url: https://github.com/jaraco/keyring
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "keyring"
  install_command: "pip install keyring"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: jaraco
  type: unknown
  url: https://github.com/jaraco
---

# keyring

## Overview
Store and access your passwords safely.

## When to use
- You are working on a pypi project and need: Store and access your passwords safely.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install keyring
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
- Latest stable recorded at creation: 25.7.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists keyring version 25.7.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/keyring/json | 2026-12-12 |
| `ev-002` | Demand evidence: 182,253,333 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/keyring | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
