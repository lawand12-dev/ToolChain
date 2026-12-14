---
schema_version: "2.0.0"
id: "tech:wcmatch"
record_revision: 2
kind: "library"
name: "wcmatch"
aliases: []
summary: Wildcard Match (wcmatch) translates glob patterns to regular expressions for iterating and matching file systems, providing enhanced fnmatch, glob and pathlib libraries following Bash features.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "wcmatch", github_repo: "facelessuser/wcmatch"}
links:
  official_site: null
  documentation: https://facelessuser.github.io/wcmatch/
  repository: "https://github.com/facelessuser/wcmatch"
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
  note: "Listed on the PyPI registry at version 13.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"13.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2018-06-06"},{"major":"2","status":"eol","released_at":"2018-08-25","snapshot_path":"knowledge/versions/tech-wcmatch/2.md","migration_url":"https://pypi.org/pypi/wcmatch/json"},{"major":"3","status":"eol","released_at":"2019-04-28","snapshot_path":"knowledge/versions/tech-wcmatch/3.md","migration_url":"https://pypi.org/pypi/wcmatch/json"},{"major":"4","status":"eol","released_at":"2019-05-04","snapshot_path":"knowledge/versions/tech-wcmatch/4.md","migration_url":"https://pypi.org/pypi/wcmatch/json"},{"major":"5","status":"eol","released_at":"2019-10-12","snapshot_path":"knowledge/versions/tech-wcmatch/5.md","migration_url":"https://pypi.org/pypi/wcmatch/json"},{"major":"6","status":"eol","released_at":"2020-03-15","snapshot_path":"knowledge/versions/tech-wcmatch/6.md","migration_url":"https://pypi.org/pypi/wcmatch/json"},{"major":"7","status":"eol","released_at":"2020-07-27","snapshot_path":"knowledge/versions/tech-wcmatch/7.md","migration_url":"https://pypi.org/pypi/wcmatch/json"},{"major":"8","status":"unknown","released_at":"2021-01-21"},{"major":"9","status":"unknown","released_at":"2024-08-03"},{"major":"10","status":"unknown","released_at":"2024-09-26"},{"major":"11","status":"unknown","released_at":"2026-07-10"},{"major":"12","status":"unknown","released_at":"2026-11-03"},{"major":"13","status":"current","released_at":"2026-12-01"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Wildcard/glob file name matcher."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:bracex
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists wcmatch version 13.0 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/wcmatch/json", "source_tier": "tier2_registry_advisory", "version_scope": "13.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 64,116,536 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/wcmatch", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms wcmatch module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/wcmatch/json","source_tier":"tier2_registry_advisory","version_scope":"13.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:wcmatch: versions.tracked_majors (source: https://pypi.org/pypi/wcmatch/json).'
    source_url: https://pypi.org/pypi/wcmatch/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:wcmatch: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/facelessuser/wcmatch).'
    source_url: https://github.com/facelessuser/wcmatch
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:bracex for tech:wcmatch: PyPI requires_dist of wcmatch@13.0: bracex>=3.2.3 (source: https://pypi.org/pypi/wcmatch/json).'
    source_url: https://pypi.org/pypi/wcmatch/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/wcmatch/json). pypi releases: major 1 last published 2018-06-18; major 5 first published 2019-10-12; zero publishes since || pypi releases: major 2 la…'
    source_url: https://pypi.org/pypi/wcmatch/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/facelessuser/wcmatch). README Overview: ''Wildcard Match translates the more simple, path-centric syntax of glob patterns to regular expression for the purpose of iterati…'
    source_url: https://github.com/facelessuser/wcmatch
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "wcmatch"
  install_command: "pip install wcmatch"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: facelessuser
  type: unknown
  url: https://github.com/facelessuser
---

# wcmatch

## Overview
Wildcard/glob file name matcher.

## When to use
- You are working on a pypi project and need: Wildcard/glob file name matcher.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install wcmatch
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
- Latest stable recorded at creation: 13.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists wcmatch version 13.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/wcmatch/json | 2026-12-12 |
| `ev-002` | Demand evidence: 64,116,536 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/wcmatch | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
