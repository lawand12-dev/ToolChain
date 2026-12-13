---
schema_version: "2.0.0"
id: "tech:msal"
record_revision: 2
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
  - {"id": "ev-001", "claim": "PyPI registry lists msal version 1.40.0 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/msal/json", "source_tier": "tier2_registry_advisory", "version_scope": "1.40.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 182,598,953 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/msal", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms msal module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/msal/json","source_tier":"tier2_registry_advisory","version_scope":"1.40.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:msal: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/msal/json).'
    source_url: https://pypi.org/pypi/msal/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:msal: links.documentation (source: https://github.com/AzureAD/microsoft-authentication-library-for-python).'
    source_url: https://github.com/AzureAD/microsoft-authentication-library-for-python
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:msal: PyPI requires_dist of msal@1.40.0: requests<3,>=2.0.0 (source: https://pypi.org/pypi/msal/json).'
    source_url: https://pypi.org/pypi/msal/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pyjwt for tech:msal: PyPI requires_dist of msal@1.40.0: PyJWT[crypto]<3,>=1.7.1 (source: https://pypi.org/pypi/msal/json).'
    source_url: https://pypi.org/pypi/msal/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:cryptography for tech:msal: PyPI requires_dist of msal@1.40.0: cryptography<54,>=2.5 (source: https://pypi.org/pypi/msal/json).'
    source_url: https://pypi.org/pypi/msal/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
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
