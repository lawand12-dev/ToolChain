---
schema_version: "2.0.0"
id: "tech:google-api-python-client"
record_revision: 3
kind: "library"
name: "google-api-python-client"
aliases: []
summary: The Google API Python client library is for Google's discovery based APIs and is considered complete and in maintenance mode.
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["open-source"]
external_ids: {pypi_package: "google-api-python-client", github_repo: "googleapis/google-api-python-client"}
links:
  official_site: null
  documentation: https://googleapis.github.io/google-api-python-client/docs/
  repository: "https://github.com/googleapis/google-api-python-client"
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
  note: "Listed on the PyPI registry at version 2.204.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.204.1", lts: null, tracked_majors: [{major: "1", status: "unknown", released_at: "2012-09-12"}, {major: "2", status: "current", released_at: "2021-03-03"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Google API Client Library for Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:httplib2
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:google-auth
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:uritemplate
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official googleapis/google-api-python-client LICENSE at tag v2.204.1 states Apache-2.0 license terms for google-api-python-client 2.204.1.", source_url: "https://github.com/googleapis/google-api-python-client/blob/v2.204.1/LICENSE", source_tier: "tier1_official_primary", version_scope: "2.204.1", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official googleapis/google-api-python-client GitHub repository page shows 8,997 stars, demand evidence for google-api-python-client.", source_url: "https://github.com/googleapis/google-api-python-client", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official google-api-python-client setup.py at tag v2.204.1 is the package manifest for google-api-python-client 2.204.1.", source_url: "https://github.com/googleapis/google-api-python-client/blob/v2.204.1/setup.py", source_tier: "tier1_official_primary", version_scope: "2.204.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official googleapis/google-api-python-client releases page publishes the release history used for tracked majors and the Google maintainer project."
    source_url: "https://github.com/googleapis/google-api-python-client/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official googleapis/google-api-python-client repository contains the Google API Python client source and documentation."
    source_url: "https://github.com/googleapis/google-api-python-client"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official google-api-python-client setup.py at tag v2.204.1 lists httplib2>=0.19.0,<1.0.0 as a dependency."
    source_url: "https://github.com/googleapis/google-api-python-client/blob/v2.204.1/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: "2.204.1"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official google-api-python-client setup.py at tag v2.204.1 lists google-auth>=1.32.0,<3.0.0 as a dependency."
    source_url: "https://github.com/googleapis/google-api-python-client/blob/v2.204.1/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: "2.204.1"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official google-api-python-client setup.py at tag v2.204.1 lists uritemplate>=3.0.1,<5 as a dependency."
    source_url: "https://github.com/googleapis/google-api-python-client/blob/v2.204.1/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: "2.204.1"
    observed_at: "2026-12-15"
  - id: ev-009
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/googleapis/google-api-python-client). README: ''This is the Google API Python client library for Google''s discovery based APIs.'' and ''This library is considered complete…'
    source_url: https://github.com/googleapis/google-api-python-client
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "google-api-python-client"
  install_command: "pip install google-api-python-client"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Google LLC
  type: unknown
---

# google-api-python-client

## Overview
Google API Client Library for Python.

## When to use
- You are working on a pypi project and need: Google API Client Library for Python.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install google-api-python-client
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
- Latest stable recorded at creation: 2.204.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists google-api-python-client version 2.204.1 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/google-api-python-client/json | 2026-12-12 |
| `ev-002` | Demand evidence: 130,665,462 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/google-api-python-client | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
