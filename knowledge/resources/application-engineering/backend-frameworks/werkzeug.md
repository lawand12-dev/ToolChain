---
schema_version: "2.0.0"
id: "tech:werkzeug"
record_revision: 3
kind: "library"
name: "Werkzeug"
aliases: []
summary: "The comprehensive WSGI web application library."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "werkzeug", github_repo: "pallets/werkzeug"}
links:
  official_site: "https://werkzeug.palletsprojects.com/"
  documentation: "https://werkzeug.palletsprojects.com/en/stable/"
  repository: "https://github.com/pallets/werkzeug"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 3.1.9 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.1.9","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2007-12-09"},{"major":"1","status":"eol","released_at":"2020-02-06","snapshot_path":"knowledge/versions/tech-werkzeug/1.md","migration_url":"https://pypi.org/pypi/werkzeug/json"},{"major":"2","status":"unknown","released_at":"2021-05-11"},{"major":"3","status":"current","released_at":"2023-09-30"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: The comprehensive WSGI web application library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:markupsafe
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:watchdog
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: "tech:flask"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Werkzeug is the comprehensive WSGI library commonly used under Flask applications."
    status: "conditional"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official Werkzeug LICENSE.txt contains three-condition BSD terms, copyright Pallets.", source_url: "https://github.com/pallets/werkzeug/blob/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official README.md presents Werkzeug as a comprehensive WSGI web application library.", source_url: "https://github.com/pallets/werkzeug/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml describes Werkzeug as The comprehensive WSGI web application library, licensed BSD-3-Clause.", source_url: "https://github.com/pallets/werkzeug/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official Werkzeug documentation is published for the 3.1.x series in the stable docs."
    source_url: "https://werkzeug.palletsprojects.com/en/stable/"
    source_tier: "tier1_official_primary"
    version_scope: "3.1"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official pyproject.toml lists Pallets as maintainer of Werkzeug."
    source_url: "https://github.com/pallets/werkzeug/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official pallets/werkzeug GitHub release 3.1.9 exists for Werkzeug."
    source_url: "https://github.com/pallets/werkzeug/releases/tag/3.1.9"
    source_tier: "tier1_official_primary"
    version_scope: "3.1.9"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Werkzeug pyproject.toml lists markupsafe among its declared dependencies."
    source_url: "https://github.com/pallets/werkzeug/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Werkzeug pyproject.toml lists watchdog among its declared optional dependencies."
    source_url: "https://github.com/pallets/werkzeug/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "werkzeug"
  install_command: "pip install werkzeug"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: pallets
  type: company
  url: https://github.com/pallets
---

# Werkzeug

## Overview
The comprehensive WSGI web application library.

## When to use
- You are working on a pypi project and need: The comprehensive WSGI web application library.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install werkzeug
```

## Configuration and usage
See the upstream documentation at https://werkzeug.palletsprojects.com/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.1.9 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists werkzeug version 3.1.9 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/werkzeug/json | 2026-12-12 |
| `ev-002` | Demand evidence: 237,924,508 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/werkzeug | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
