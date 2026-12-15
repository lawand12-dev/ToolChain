---
schema_version: "2.0.0"
id: "tech:msrest"
record_revision: 3
kind: "library"
name: "msrest"
aliases: []
summary: "AutoRest swagger generator Python client runtime."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "msrest", github_repo: "Azure/msrest-for-python"}
links:
  official_site: null
  documentation: "https://github.com/Azure/msrest-for-python/blob/HEAD/README.rst"
  repository: "https://github.com/Azure/msrest-for-python"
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
  note: "Listed on the PyPI registry at version 0.7.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.7.1", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2016-02-19"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: AutoRest swagger generator Python client runtime."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:azure-core
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:isodate
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:requests-oauthlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official Azure/msrest-for-python LICENSE.md file states MIT license terms for the project.", source_url: "https://raw.githubusercontent.com/Azure/msrest-for-python/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official Azure/msrest-for-python repository is the project repository presenting the msrest source.", source_url: "https://github.com/Azure/msrest-for-python", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official Azure/msrest-for-python setup.py manifest at HEAD presents version 0.7.1.", source_url: "https://raw.githubusercontent.com/Azure/msrest-for-python/HEAD/setup.py", source_tier: "tier1_official_primary", version_scope: "0.7.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official Azure/msrest-for-python tags page lists version tags for the 0.x release line."
    source_url: "https://github.com/Azure/msrest-for-python/tags"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Azure/msrest-for-python setup.py manifest at HEAD lists azure-core in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/Azure/msrest-for-python/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Azure/msrest-for-python setup.py manifest at HEAD lists isodate in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/Azure/msrest-for-python/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Azure/msrest-for-python setup.py manifest at HEAD lists requests-oauthlib in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/Azure/msrest-for-python/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Azure/msrest-for-python setup.py manifest at HEAD lists requests in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/Azure/msrest-for-python/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official Azure/msrest-for-python setup.py manifest at HEAD lists aiohttp in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/Azure/msrest-for-python/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "msrest"
  install_command: "pip install msrest"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Microsoft Corporation
  type: unknown
---

# msrest

## Overview
AutoRest swagger generator Python client runtime.

## When to use
- You are working on a pypi project and need: AutoRest swagger generator Python client runtime.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install msrest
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
- Latest stable recorded at creation: 0.7.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists msrest version 0.7.1 under license MIT (accessed 2026-12-12). | pypi.org/pypi/msrest/json | 2026-12-12 |
| `ev-002` | Demand evidence: 55,286,259 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/msrest | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
