---
schema_version: "2.0.0"
id: "tech:google-auth"
record_revision: 3
kind: "library"
name: "google-auth"
aliases: []
summary: "Google authentication library for verifying tokens and accessing Google APIs."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: [open-source]
external_ids: {pypi_package: "google-auth", github_repo: "googleapis/google-cloud-python"}
links:
  official_site: null
  documentation: "https://google-auth.readthedocs.io/en/stable/"
  repository: "https://github.com/googleapis/google-cloud-python"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 2.63.5 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.63.5","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2016-10-10"},{"major":"1","status":"unknown","released_at":"2017-04-17"},{"major":"2","status":"current","released_at":"2021-08-17"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Google authentication library for verifying tokens and accessing Google APIs."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:gcp", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "google-auth is the Google authentication library for Python providing Application Default Credentials and Google Compute Engine credentials to authenticate to Google APIs.", "status": "verified", "evidence_ids": ["ev-003"]}
  - target_id: tech:cryptography
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pyjwt
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:grpc
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:flask
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:responses
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:urllib3
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:pytest-asyncio
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official googleapis/google-auth-library-python LICENSE file sets out the license terms for google-auth.", source_url: "https://github.com/googleapis/google-auth-library-python/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official googleapis/google-auth-library-python repository contains the google-auth source code and README documentation.", source_url: "https://github.com/googleapis/google-auth-library-python", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "integrates_with tie to tech:gcp documented: google-auth is the Google authentication library for Python providing Application Default Credentials and Google Compute Engine credentials to authenticate to Google APIs.", "source_url": "https://google-auth.readthedocs.io/en/stable/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official googleapis/google-auth-library-python setup.py describes the google-auth package configuration.", source_url: "https://github.com/googleapis/google-auth-library-python/blob/HEAD/setup.py", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official googleapis/google-auth-library-python releases page publishes the google-auth release history, including the 2.x line."
    source_url: "https://github.com/googleapis/google-auth-library-python/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official googleapis/google-auth-library-python setup.py lists cryptography in its dependency declarations for google-auth."
    source_url: "https://github.com/googleapis/google-auth-library-python/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official googleapis/google-auth-library-python setup.py lists aiohttp in its dependency declarations for google-auth."
    source_url: "https://github.com/googleapis/google-auth-library-python/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official googleapis/google-auth-library-python setup.py lists requests in its dependency declarations for google-auth."
    source_url: "https://github.com/googleapis/google-auth-library-python/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official googleapis/google-auth-library-python setup.py lists pyjwt in its dependency declarations for google-auth."
    source_url: "https://github.com/googleapis/google-auth-library-python/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official googleapis/google-auth-library-python setup.py lists grpcio in its dependency declarations for google-auth."
    source_url: "https://github.com/googleapis/google-auth-library-python/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official googleapis/google-auth-library-python setup.py lists flask in its dependency declarations for google-auth."
    source_url: "https://github.com/googleapis/google-auth-library-python/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official googleapis/google-auth-library-python setup.py lists pytest in its dependency declarations for google-auth."
    source_url: "https://github.com/googleapis/google-auth-library-python/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official googleapis/google-auth-library-python setup.py lists pytest-cov in its dependency declarations for google-auth."
    source_url: "https://github.com/googleapis/google-auth-library-python/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official googleapis/google-auth-library-python setup.py lists responses in its dependency declarations for google-auth."
    source_url: "https://github.com/googleapis/google-auth-library-python/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official googleapis/google-auth-library-python setup.py lists urllib3 in its dependency declarations for google-auth."
    source_url: "https://github.com/googleapis/google-auth-library-python/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official googleapis/google-auth-library-python setup.py lists packaging in its dependency declarations for google-auth."
    source_url: "https://github.com/googleapis/google-auth-library-python/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official googleapis/google-auth-library-python setup.py lists pytest-asyncio in its dependency declarations for google-auth."
    source_url: "https://github.com/googleapis/google-auth-library-python/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official googleapis/google-auth-library-python releases page lists versioned google-auth releases across its release history."
    source_url: "https://github.com/googleapis/google-auth-library-python/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "google-auth"
  install_command: "pip install google-auth"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Google Cloud Platform
  type: unknown
---

# google-auth

## Overview
Google authentication library for verifying tokens and accessing Google APIs.

## When to use
- You are working on a pypi project and need: Google authentication library for verifying tokens and accessing Google APIs.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install google-auth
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
- Latest stable recorded at creation: 2.63.5 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists google-auth version 2.63.5 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/google-auth/json | 2026-12-12 |
| `ev-002` | Demand evidence: ~438M PyPI downloads in 30 days to 2026-12-01. | pythonresources.com/top-packages/ | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
