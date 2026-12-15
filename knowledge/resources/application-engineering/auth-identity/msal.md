---
schema_version: "2.0.0"
id: "tech:msal"
record_revision: 3
kind: "library"
name: "msal"
aliases: []
summary: "The Microsoft Authentication Library (MSAL) for Python library enables your app to access the Microsoft Cloud by supporting authentication of users with Microsoft Azure Active Directory accounts (AAD) and Microsoft Accounts (MSA) using industry standard…"
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source"]
external_ids: {pypi_package: "msal", github_repo: "AzureAD/microsoft-authentication-library-for-python"}
links:
  official_site: "https://msal-python.readthedocs.io/"
  documentation: https://stackoverflow.com/questions/tagged/azure-ad-msal+python
  repository: "https://github.com/AzureAD/microsoft-authentication-library-for-python"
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
  note: "Listed on the PyPI registry at version 1.40.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.40.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2018-12-12"}, {major: "1", status: "current", released_at: "2019-11-01"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: The Microsoft Authentication Library (MSAL) for Python library enables your app to access the Microsoft Cloud by supporting authentication of users with Microsoft Azure Active Directory accounts (AAD) and…"
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pyjwt
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:cryptography
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official msal LICENSE at tag v1.40.0 states MIT license terms for msal 1.40.0.", source_url: "https://github.com/AzureAD/microsoft-authentication-library-for-python/blob/v1.40.0/LICENSE", source_tier: "tier1_official_primary", version_scope: "1.40.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official AzureAD/microsoft-authentication-library-for-python GitHub repository page shows 980 stars, demand evidence for msal.", source_url: "https://github.com/AzureAD/microsoft-authentication-library-for-python", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official msal setup.cfg at tag v1.40.0 is the package manifest for msal 1.40.0.", source_url: "https://github.com/AzureAD/microsoft-authentication-library-for-python/blob/v1.40.0/setup.cfg", source_tier: "tier1_official_primary", version_scope: "1.40.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official AzureAD/microsoft-authentication-library-for-python releases page publishes the release history used for tracked majors and the Microsoft maintainer project."
    source_url: "https://github.com/AzureAD/microsoft-authentication-library-for-python/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official AzureAD/microsoft-authentication-library-for-python repository contains the MSAL Python source and documentation."
    source_url: "https://github.com/AzureAD/microsoft-authentication-library-for-python"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official msal setup.cfg at tag v1.40.0 lists requests>=2.0.0,<3 as a dependency."
    source_url: "https://github.com/AzureAD/microsoft-authentication-library-for-python/blob/v1.40.0/setup.cfg"
    source_tier: "tier1_official_primary"
    version_scope: "1.40.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official msal setup.cfg at tag v1.40.0 lists PyJWT[crypto]>=1.7.1,<3 as a dependency."
    source_url: "https://github.com/AzureAD/microsoft-authentication-library-for-python/blob/v1.40.0/setup.cfg"
    source_tier: "tier1_official_primary"
    version_scope: "1.40.0"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official msal setup.cfg at tag v1.40.0 lists cryptography>=2.5,<54 as a dependency."
    source_url: "https://github.com/AzureAD/microsoft-authentication-library-for-python/blob/v1.40.0/setup.cfg"
    source_tier: "tier1_official_primary"
    version_scope: "1.40.0"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "msal"
  install_command: "pip install msal"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Microsoft Corporation
  type: unknown
---

# msal

## Overview
The Microsoft Authentication Library (MSAL) for Python library enables your app to access the Microsoft Cloud by supporting authentication of users with Microsoft Azure Active Directory accounts (AAD) and Microsoft Accounts (MSA) using industry standard OAuth2 and OpenID Connect.

## When to use
- You are working on a pypi project and need: The Microsoft Authentication Library (MSAL) for Python library enables your app to access the Microsoft Cloud by supporting authentication of users with Microsoft Azure Active Directory accounts (AAD) and Microsoft Accounts (MSA) using industry standard OAuth2 and OpenID Connect.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install msal
```

## Configuration and usage
See the upstream documentation at https://msal-python.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.40.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists msal version 1.40.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/msal/json | 2026-12-12 |
| `ev-002` | Demand evidence: 182,598,953 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/msal | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
