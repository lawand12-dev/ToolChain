---
schema_version: "2.0.0"
id: "tech:google-auth"
record_revision: 2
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
  documentation: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
  - {"id": "ev-001", "claim": "PyPI registry lists google-auth version 2.63.5 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/google-auth/json", "source_tier": "tier2_registry_advisory", "version_scope": "2.63.5", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: ~438M PyPI downloads in 30 days to 2026-12-01.", "source_url": "https://pythonresources.com/top-packages/", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "integrates_with tie to tech:gcp documented: google-auth is the Google authentication library for Python providing Application Default Credentials and Google Compute Engine credentials to authenticate to Google APIs.", "source_url": "https://google-auth.readthedocs.io/en/stable/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"PyPI registry confirms google-auth module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/google-auth/json","source_tier":"tier2_registry_advisory","version_scope":"2.63.5","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:google-auth: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/google-auth/json).'
    source_url: https://pypi.org/pypi/google-auth/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:cryptography for tech:google-auth: PyPI requires_dist of google-auth@2.63.5: cryptography>=38.0.3; python_version < "3.14" (source: https://pypi.org/pypi/google-auth/json).'
    source_url: https://pypi.org/pypi/google-auth/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:aiohttp for tech:google-auth: PyPI requires_dist of google-auth@2.63.5: aiohttp<4.0.0,>=3.8.0; python_version < "3.14" and extra == "aiohttp" (source: https://pypi.org/pypi/google-auth/json).'
    source_url: https://pypi.org/pypi/google-auth/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:google-auth: PyPI requires_dist of google-auth@2.63.5: requests<3.0.0,>=2.30.0; extra == "aiohttp" (source: https://pypi.org/pypi/google-auth/json).'
    source_url: https://pypi.org/pypi/google-auth/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pyjwt for tech:google-auth: PyPI requires_dist of google-auth@2.63.5: pyjwt>=2.0; extra == "pyjwt" (source: https://pypi.org/pypi/google-auth/json).'
    source_url: https://pypi.org/pypi/google-auth/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:grpc for tech:google-auth: PyPI requires_dist of google-auth@2.63.5: grpcio<2.0.0,>=1.59.0; python_version < "3.14" and extra == "testing" (source: https://pypi.org/pypi/google-auth/json).'
    source_url: https://pypi.org/pypi/google-auth/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:flask for tech:google-auth: PyPI requires_dist of google-auth@2.63.5: flask; extra == "testing" (source: https://pypi.org/pypi/google-auth/json).'
    source_url: https://pypi.org/pypi/google-auth/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:google-auth: PyPI requires_dist of google-auth@2.63.5: pytest; extra == "testing" (source: https://pypi.org/pypi/google-auth/json).'
    source_url: https://pypi.org/pypi/google-auth/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:google-auth: PyPI requires_dist of google-auth@2.63.5: pytest-cov; extra == "testing" (source: https://pypi.org/pypi/google-auth/json).'
    source_url: https://pypi.org/pypi/google-auth/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:responses for tech:google-auth: PyPI requires_dist of google-auth@2.63.5: responses; extra == "testing" (source: https://pypi.org/pypi/google-auth/json).'
    source_url: https://pypi.org/pypi/google-auth/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:urllib3 for tech:google-auth: PyPI requires_dist of google-auth@2.63.5: urllib3<3.0.0,>=1.26.15; extra == "testing" (source: https://pypi.org/pypi/google-auth/json).'
    source_url: https://pypi.org/pypi/google-auth/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:google-auth: PyPI requires_dist of google-auth@2.63.5: packaging>=20.0; extra == "testing" (source: https://pypi.org/pypi/google-auth/json).'
    source_url: https://pypi.org/pypi/google-auth/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:pytest-asyncio for tech:google-auth: PyPI requires_dist of google-auth@2.63.5: pytest-asyncio; extra == "testing" (source: https://pypi.org/pypi/google-auth/json).'
    source_url: https://pypi.org/pypi/google-auth/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/google-auth/json). pypi releases: major 0 last published 2017-03-29; major 2 first published 2021-08-03; zero publishes since'
    source_url: https://pypi.org/pypi/google-auth/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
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
