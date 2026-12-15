---
schema_version: "2.0.0"
id: "tech:bleach"
record_revision: 3
kind: "library"
name: "bleach"
aliases: []
summary: "An easy safelist-based HTML-sanitizing tool."
primary_category: "quality-security"
subcategory: "appsec-scanning"
tags: ["python"]
external_ids: {pypi_package: "bleach", github_repo: "mozilla/bleach"}
links:
  official_site: null
  documentation: https://bleach.readthedocs.io/en/latest/
  repository: "https://github.com/mozilla/bleach"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "README states 'License: Apache License v2; see LICENSE file'; no price stated."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 6.4.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.4.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2010-02-23"},{"major":"1","status":"eol","released_at":"2011-02-06"},{"major":"2","status":"eol","released_at":"2017-03-08"},{"major":"3","status":"eol","released_at":"2018-10-03"},{"major":"4","status":"eol","released_at":"2021-08-03"},{"major":"5","status":"eol","released_at":"2022-04-07"},{"major":"6","status":"current","released_at":"2023-01-23"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: An easy safelist-based HTML-sanitizing tool."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:tinycss2
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Bleach is a Python package requiring Python >=3.10, per its setup.py."
    status: "verified"
    evidence_ids: ["ev-008"]
  - target_id: "tech:beautifulsoup4"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Bleach and Beautiful Soup both parse and manipulate HTML in Python; Bleach sanitizes against safelists while Beautiful Soup navigates parsed trees."
    status: "conditional"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official mozilla/bleach release v6.4.0 confirms bleach version 6.4.0.", source_url: "https://github.com/mozilla/bleach/releases/tag/v6.4.0", source_tier: "tier1_official_primary", version_scope: "6.4.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official Bleach documentation describes bleach as an HTML sanitizing library for Python.", source_url: "https://bleach.readthedocs.io/en/latest/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official mozilla/bleach LICENSE file states Apache License Version 2.0 terms for bleach.", source_url: "https://raw.githubusercontent.com/mozilla/bleach/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: README states 'License: Apache License v2; see LICENSE file'; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/mozilla/bleach", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official bleach setup.py declares the bleach package with the Apache Software License.", source_url: "https://raw.githubusercontent.com/mozilla/bleach/HEAD/setup.py", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official mozilla/bleach repository is the canonical source repository for bleach."
    source_url: "https://github.com/mozilla/bleach"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official mozilla/bleach releases page publishes the 6.x release history for bleach."
    source_url: "https://github.com/mozilla/bleach/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official bleach setup.py lists tinycss2>=1.1.0 in the css extra and requires Python >=3.10."
    source_url: "https://raw.githubusercontent.com/mozilla/bleach/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official mozilla/bleach repository presents bleach as an easy safelist-based HTML-sanitizing tool."
    source_url: "https://github.com/mozilla/bleach"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "bleach"
  install_command: "pip install bleach"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Will Kahn-Greene
  type: unknown
---

# bleach

## Overview
An easy safelist-based HTML-sanitizing tool.

## When to use
- You are working on a pypi project and need: An easy safelist-based HTML-sanitizing tool.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install bleach
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 6.4.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists bleach version 6.4.0 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/bleach/json | 2026-12-12 |
| `ev-002` | Demand evidence: 77,289,449 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/bleach | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
