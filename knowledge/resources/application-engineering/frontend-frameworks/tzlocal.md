---
schema_version: "2.0.0"
id: "tech:tzlocal"
record_revision: 3
kind: "library"
name: "tzlocal"
aliases: []
summary: tzlocal is a Python module that returns the IANA time zone name for your local time zone, or a tzinfo object with local timezone information, on Unix and Windows.
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "tzlocal", github_repo: "regebro/tzlocal"}
links:
  official_site: null
  documentation: "https://github.com/regebro/tzlocal/blob/HEAD/README.rst"
  repository: "https://github.com/regebro/tzlocal"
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
  note: "Listed on the PyPI registry at version 5.4.5 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.4.5","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2012-09-11"},{"major":"1","status":"eol","released_at":"2013-05-29","snapshot_path":"knowledge/versions/tech-tzlocal/1.md","migration_url":"https://pypi.org/pypi/tzlocal/json"},{"major":"2","status":"eol","released_at":"2019-07-23","snapshot_path":"knowledge/versions/tech-tzlocal/2.md","migration_url":"https://pypi.org/pypi/tzlocal/json"},{"major":"3","status":"eol","released_at":"2021-08-13","snapshot_path":"knowledge/versions/tech-tzlocal/3.md","migration_url":"https://pypi.org/pypi/tzlocal/json"},{"major":"4","status":"unknown","released_at":"2021-10-18"},{"major":"5","status":"current","released_at":"2023-05-14"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: tzinfo object for the local timezone."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: "tech:pytz"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "tzlocal README discusses pytz compatibility through pytz_deprecation_shim since version 3.0."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: tech:python-dateutil
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: "Both help with timezone handling in Python; tzlocal finds the local timezone while dateutil provides parsing and timezone utilities."
    status: "conditional"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official tzlocal LICENSE.txt contains MIT license permission text, copyright Lennart Regebro.", source_url: "https://github.com/regebro/tzlocal/blob/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official README.rst notes that with tzlocal 3.0 returned objects changed from pytz to zoneinfo.", source_url: "https://github.com/regebro/tzlocal/blob/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml names tzlocal, described as tzinfo object for the local timezone, licensed MIT.", source_url: "https://github.com/regebro/tzlocal/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official README.rst notes tzlocal 4.0 adds get_localzone_name() to get only the timezone name."
    source_url: "https://github.com/regebro/tzlocal/blob/HEAD/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official pyproject.toml lists Lennart Regebro as author of tzlocal."
    source_url: "https://github.com/regebro/tzlocal/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official regebro/tzlocal GitHub release 5.4.5 exists for tzlocal."
    source_url: "https://github.com/regebro/tzlocal/releases/tag/5.4.5"
    source_tier: "tier1_official_primary"
    version_scope: "5.4.5"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official pyproject.toml describes tzlocal as a tzinfo object for the local timezone in Python."
    source_url: "https://github.com/regebro/tzlocal/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/regebro/tzlocal). README.rst: ''This Python module returns the IANA time zone name for your local time zone or a tzinfo object with the local timezone information, under…'
    source_url: https://github.com/regebro/tzlocal
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "tzlocal"
  install_command: "pip install tzlocal"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: regebro
  type: unknown
  url: https://github.com/regebro
---

# tzlocal

## Overview
tzinfo object for the local timezone.

## When to use
- You are working on a pypi project and need: tzinfo object for the local timezone.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install tzlocal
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
- Latest stable recorded at creation: 5.4.5 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists tzlocal version 5.4.5 under license MIT (accessed 2026-12-12). | pypi.org/pypi/tzlocal/json | 2026-12-12 |
| `ev-002` | Demand evidence: 194,290,782 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/tzlocal | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
