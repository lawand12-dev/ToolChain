---
schema_version: "2.0.0"
id: "tech:wcmatch"
record_revision: 3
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "The wcmatch pyproject.toml at tag 13.0 declares requires-python >=3.11."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:glob"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "wcmatch and node-glob both match wildcard patterns; wcmatch is a Python library with path-centric glob translation while Glob is a JavaScript implementation."
    status: "conditional"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official facelessuser/wcmatch LICENSE.md file contains the MIT License text for wcmatch.", source_url: "https://raw.githubusercontent.com/facelessuser/wcmatch/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official facelessuser/wcmatch release 13.0 is the wcmatch 13.0 release recorded for this package.", source_url: "https://github.com/facelessuser/wcmatch/releases/tag/13.0", source_tier: "tier1_official_primary", version_scope: "13.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml at tag 13.0 declares name wcmatch, license MIT and requires-python >=3.11.", source_url: "https://raw.githubusercontent.com/facelessuser/wcmatch/13.0/pyproject.toml", source_tier: "tier1_official_primary", version_scope: "13.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official pyproject.toml at tag 13.0 takes the wcmatch version dynamically from wcmatch/__meta__.py via the hatch version source."
    source_url: "https://raw.githubusercontent.com/facelessuser/wcmatch/13.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "13.0"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official pyproject.toml at tag 13.0 lists Isaac Muse as the wcmatch author."
    source_url: "https://raw.githubusercontent.com/facelessuser/wcmatch/13.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "13.0"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official pyproject.toml at tag 13.0 lists bracex>=3.2.3 as a wcmatch dependency."
    source_url: "https://raw.githubusercontent.com/facelessuser/wcmatch/13.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "13.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official facelessuser/wcmatch releases page lists the 13.x release history for this package."
    source_url: "https://github.com/facelessuser/wcmatch/releases"
    source_tier: "tier1_official_primary"
    version_scope: "13.x"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official isaacs/node-glob repository describes Glob as a JavaScript glob implementation matching the patterns the shell uses."
    source_url: "https://github.com/isaacs/node-glob"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
