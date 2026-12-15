---
schema_version: "2.0.0"
id: "tech:requests-oauthlib"
record_revision: 3
kind: "library"
name: "requests-oauthlib"
aliases: []
summary: "OAuthlib authentication support for Requests."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source"]
external_ids: {pypi_package: "requests-oauthlib", github_repo: "requests/requests-oauthlib"}
links:
  official_site: null
  documentation: https://requests-oauthlib.readthedocs.org/
  repository: "https://github.com/requests/requests-oauthlib"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD License", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD License licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 2.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.0.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2012-11-23"},{"major":"1","status":"unknown","released_at":"2018-06-04"},{"major":"2","status":"current","released_at":"2024-03-22"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: OAuthlib authentication support for Requests."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:oauthlib
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:requests
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: "resource:oauth-2-specification"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "requests-oauthlib provides first-class OAuth library support for the Requests library."
    status: "verified"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official requests/requests-oauthlib LICENSE file states the ISC License under Copyright 2014 Kenneth Reitz.", source_url: "https://raw.githubusercontent.com/requests/requests-oauthlib/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official requests/requests-oauthlib release v2.0.0 is the requests-oauthlib 2.0.0 release recorded for this package.", source_url: "https://github.com/requests/requests-oauthlib/releases/tag/v2.0.0", source_tier: "tier1_official_primary", version_scope: "2.0.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official setup.py at tag v2.0.0 sets install_requires oauthlib>=3.0.0 and requests>=2.0.0, with description OAuthlib authentication support for Requests.", source_url: "https://raw.githubusercontent.com/requests/requests-oauthlib/v2.0.0/setup.py", source_tier: "tier1_official_primary", version_scope: "2.0.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official requests-oauthlib README states the project provides first-class OAuth library support for Requests."
    source_url: "https://raw.githubusercontent.com/requests/requests-oauthlib/HEAD/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official requests-oauthlib documentation is published at requests-oauthlib.readthedocs.io."
    source_url: "https://requests-oauthlib.readthedocs.io/en/latest/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official setup.py at tag v2.0.0 lists oauthlib>=3.0.0 in install_requires for requests-oauthlib."
    source_url: "https://raw.githubusercontent.com/requests/requests-oauthlib/v2.0.0/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: "2.0.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official setup.py at tag v2.0.0 lists requests>=2.0.0 in install_requires for requests-oauthlib."
    source_url: "https://raw.githubusercontent.com/requests/requests-oauthlib/v2.0.0/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: "2.0.0"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official requests/requests-oauthlib releases page lists the 2.x release history for this package."
    source_url: "https://github.com/requests/requests-oauthlib/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "requests-oauthlib"
  install_command: "pip install requests-oauthlib"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Kenneth Reitz
  type: unknown
---

# requests-oauthlib

## Overview
OAuthlib authentication support for Requests.

## When to use
- You are working on a pypi project and need: OAuthlib authentication support for Requests.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install requests-oauthlib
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
- Latest stable recorded at creation: 2.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists requests-oauthlib version 2.0.0 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/requests-oauthlib/json | 2026-12-12 |
| `ev-002` | Demand evidence: 268,453,827 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/requests-oauthlib | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
