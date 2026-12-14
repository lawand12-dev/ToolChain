---
schema_version: "2.0.0"
id: "tech:requests-aws4auth"
record_revision: 2
kind: "library"
name: "requests-aws4auth"
aliases: []
summary: requests-aws4auth provides Amazon Web Services version 4 authentication for the Python Requests library, for all AWS services that support AWS auth v4.
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "requests-aws4auth", github_repo: "tedder/requests-aws4auth"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/tedder/requests-aws4auth"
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
  note: "Listed on the PyPI registry at version 1.4.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"1.4.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-03-07"},{"major":"1","status":"current","released_at":"2020-06-06"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: AWS4 authentication for Requests."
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
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:httpx
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists requests-aws4auth version 1.4.0 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/requests-aws4auth/json", "source_tier": "tier2_registry_advisory", "version_scope": "1.4.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 59,385,878 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/requests-aws4auth", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms requests-aws4auth module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/requests-aws4auth/json","source_tier":"tier2_registry_advisory","version_scope":"1.4.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:requests-aws4auth: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/requests-aws4auth/json).'
    source_url: https://pypi.org/pypi/requests-aws4auth/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:requests-aws4auth: PyPI requires_dist of requests-aws4auth@1.4.0: requests (source: https://pypi.org/pypi/requests-aws4auth/json).'
    source_url: https://pypi.org/pypi/requests-aws4auth/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship integrates_with tech:httpx for tech:requests-aws4auth: PyPI extra "httpx" of requests-aws4auth@1.4.0 optionally pulls in httpx (source: https://pypi.org/pypi/requests-aws4auth/json).'
    source_url: https://pypi.org/pypi/requests-aws4auth/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/requests-aws4auth/json). pypi releases: major 0 last published 2016-02-07; major 1 first published 2020-06-06; zero publishes since'
    source_url: https://pypi.org/pypi/requests-aws4auth/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/tedder/requests-aws4auth). README.rst: ''Amazon Web Services version 4 authentication for the Python Requests library.'' and ''Requests authentication for all AWS services…'
    source_url: https://github.com/tedder/requests-aws4auth
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "requests-aws4auth"
  install_command: "pip install requests-aws4auth"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Ted Timmons
  type: unknown
---

# requests-aws4auth

## Overview
AWS4 authentication for Requests.

## When to use
- You are working on a pypi project and need: AWS4 authentication for Requests.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install requests-aws4auth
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
- Latest stable recorded at creation: 1.4.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists requests-aws4auth version 1.4.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/requests-aws4auth/json | 2026-12-12 |
| `ev-002` | Demand evidence: 59,385,878 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/requests-aws4auth | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
