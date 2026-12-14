---
schema_version: "2.0.0"
id: "tech:twisted"
record_revision: 1
kind: "framework"
name: "Twisted"
aliases: []
summary: "An asynchronous networking framework written in Python."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "Twisted", github_repo: "twisted/twisted"}
links:
  official_site: "https://docs.twisted.org/"
  documentation: https://twisted.org
  repository: "https://github.com/twisted/twisted"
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
  note: "Listed on the PyPI registry at version 26.10.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"26.10.0","lts":null,"tracked_majors":[{"major":"1","status":"unknown","released_at":null},{"major":"2","status":"eol","released_at":"2005-10-11","snapshot_path":"knowledge/versions/tech-twisted/2.md","migration_url":"https://pypi.org/pypi/Twisted/json"},{"major":"8","status":"unknown","released_at":null},{"major":"9","status":"eol","released_at":"2010-03-05","snapshot_path":"knowledge/versions/tech-twisted/9.md","migration_url":"https://pypi.org/pypi/Twisted/json"},{"major":"10","status":"eol","released_at":"2010-03-05","snapshot_path":"knowledge/versions/tech-twisted/10.md","migration_url":"https://pypi.org/pypi/Twisted/json"},{"major":"11","status":"eol","released_at":"2011-04-03","snapshot_path":"knowledge/versions/tech-twisted/11.md","migration_url":"https://pypi.org/pypi/Twisted/json"},{"major":"12","status":"eol","released_at":"2012-02-11","snapshot_path":"knowledge/versions/tech-twisted/12.md","migration_url":"https://pypi.org/pypi/Twisted/json"},{"major":"13","status":"eol","released_at":"2013-04-03","snapshot_path":"knowledge/versions/tech-twisted/13.md","migration_url":"https://pypi.org/pypi/Twisted/json"},{"major":"14","status":"eol","released_at":"2014-05-12","snapshot_path":"knowledge/versions/tech-twisted/14.md","migration_url":"https://pypi.org/pypi/Twisted/json"},{"major":"15","status":"eol","released_at":"2015-01-30","snapshot_path":"knowledge/versions/tech-twisted/15.md","migration_url":"https://pypi.org/pypi/Twisted/json"},{"major":"16","status":"eol","released_at":"2016-03-15","snapshot_path":"knowledge/versions/tech-twisted/16.md","migration_url":"https://pypi.org/pypi/Twisted/json"},{"major":"17","status":"eol","released_at":"2017-02-11","snapshot_path":"knowledge/versions/tech-twisted/17.md","migration_url":"https://pypi.org/pypi/Twisted/json"},{"major":"18","status":"eol","released_at":"2018-04-29","snapshot_path":"knowledge/versions/tech-twisted/18.md","migration_url":"https://pypi.org/pypi/Twisted/json"},{"major":"19","status":"eol","released_at":"2019-04-10","snapshot_path":"knowledge/versions/tech-twisted/19.md","migration_url":"https://pypi.org/pypi/Twisted/json"},{"major":"20","status":"eol","released_at":"2020-03-20","snapshot_path":"knowledge/versions/tech-twisted/20.md","migration_url":"https://pypi.org/pypi/Twisted/json"},{"major":"21","status":"eol","released_at":"2021-02-28","snapshot_path":"knowledge/versions/tech-twisted/21.md","migration_url":"https://pypi.org/pypi/Twisted/json"},{"major":"22","status":"eol","released_at":"2022-02-07","snapshot_path":"knowledge/versions/tech-twisted/22.md","migration_url":"https://pypi.org/pypi/Twisted/json"},{"major":"23","status":"eol","released_at":"2023-08-28","snapshot_path":"knowledge/versions/tech-twisted/23.md","migration_url":"https://pypi.org/pypi/Twisted/json"},{"major":"24","status":"unknown","released_at":"2024-03-01"},{"major":"25","status":"unknown","released_at":"2025-06-07"},{"major":"26","status":"current","released_at":"2026-05-11"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: An asynchronous networking framework written in Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:attrs
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:bcrypt
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:cryptography
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:h2
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: tech:httpx
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-009"]
  - target_id: tech:pyopenssl
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-010"]
  - target_id: tech:wsproto
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-011"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists Twisted version 26.10.0 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/Twisted/json", "source_tier": "tier2_registry_advisory", "version_scope": "26.10.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 13,662,914 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com).", "source_url": "https://pypistats.org/packages/twisted", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:twisted: versions.tracked_majors (source: https://pypi.org/pypi/Twisted/json).'
    source_url: https://pypi.org/pypi/Twisted/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:twisted: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/twisted/twisted).'
    source_url: https://github.com/twisted/twisted
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:attrs for tech:twisted: PyPI requires_dist of Twisted@26.10.0: attrs>=22.2.0 (source: https://pypi.org/pypi/Twisted/json).'
    source_url: https://pypi.org/pypi/Twisted/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship integrates_with tech:bcrypt for tech:twisted: PyPI extra "all-non-platform" of Twisted@26.10.0 optionally pulls in bcrypt>=3.2.1 (source: https://pypi.org/pypi/Twisted/json).'
    source_url: https://pypi.org/pypi/Twisted/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship integrates_with tech:cryptography for tech:twisted: PyPI extra "all-non-platform" of Twisted@26.10.0 optionally pulls in cryptography>=46 (source: https://pypi.org/pypi/Twisted/json).'
    source_url: https://pypi.org/pypi/Twisted/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship integrates_with tech:h2 for tech:twisted: PyPI extra "all-non-platform" of Twisted@26.10.0 optionally pulls in h2<5.0,>=3.2 (source: https://pypi.org/pypi/Twisted/json).'
    source_url: https://pypi.org/pypi/Twisted/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: relationship integrates_with tech:httpx for tech:twisted: PyPI extra "all-non-platform" of Twisted@26.10.0 optionally pulls in httpx[http2]>=0.27 (source: https://pypi.org/pypi/Twisted/json).'
    source_url: https://pypi.org/pypi/Twisted/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-010
    claim: 'Staging draft evidence: relationship integrates_with tech:pyopenssl for tech:twisted: PyPI extra "all-non-platform" of Twisted@26.10.0 optionally pulls in pyopenssl>=25.3.0 (source: https://pypi.org/pypi/Twisted/json).'
    source_url: https://pypi.org/pypi/Twisted/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-011
    claim: 'Staging draft evidence: relationship integrates_with tech:wsproto for tech:twisted: PyPI extra "all-non-platform" of Twisted@26.10.0 optionally pulls in wsproto>=1.2.0 (source: https://pypi.org/pypi/Twisted/json).'
    source_url: https://pypi.org/pypi/Twisted/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-012
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/twisted/twisted). README for twisted/twisted describes “An asynchronous networking framework written in Python.”; model/capabilities taken from README feature desc…'
    source_url: https://github.com/twisted/twisted
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-013
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/Twisted/json). pypi releases: major 2 last published 2005-10-11; major 9 first published 2010-03-05; zero publishes since || pypi releases: major 9 la…'
    source_url: https://pypi.org/pypi/Twisted/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: twisted
  type: company
  url: https://github.com/twisted
spec:
  domain: async_networking_framework
  primary_languages:
    - Python
  rendering_or_execution_model: Event-driven networking engine written in Python with reactor-based asynchronous protocols
  install_command: pip install Twisted
  routing_model: null
  deployment_targets: []
  built_in_capabilities:
    - async_networking
    - reactor
    - protocols
    - ssl
  starter_cli: null
---

# Twisted

## Overview
An asynchronous networking framework written in Python.

## When to use
- You are working on a pypi project and need: An asynchronous networking framework written in Python.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install Twisted
```

## Configuration and usage
See the upstream documentation at https://docs.twisted.org/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 26.10.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists Twisted version 26.10.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/Twisted/json | 2026-12-12 |
| `ev-002` | Demand evidence: 13,662,914 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com). | pypistats.org/packages/twisted | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
