---
schema_version: "2.0.0"
id: "tech:requests-file"
record_revision: 2
kind: "library"
name: "requests-file"
aliases: []
summary: Requests-File is a transport adapter for use with the Requests Python library to allow local filesystem access via file:// URLs.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "requests-file"}
links:
  official_site: "https://codeberg.org/dashea/requests-file"
  documentation: null
  repository: null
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
  note: "Listed on the PyPI registry at version 3.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.0.1","lts":null,"tracked_majors":[{"major":"0","status":"unknown","released_at":null},{"major":"1","status":"eol","released_at":"2015-03-10","snapshot_path":"knowledge/versions/tech-requests-file/1.md","migration_url":"https://pypi.org/pypi/requests-file/json"},{"major":"2","status":"unknown","released_at":"2024-01-29"},{"major":"3","status":"current","released_at":"2025-10-16"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: File transport adapter for Requests."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:requests
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists requests-file version 3.0.1 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/requests-file/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.0.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 75,294,299 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/requests-file", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms requests-file module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/requests-file/json","source_tier":"tier2_registry_advisory","version_scope":"3.0.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:requests-file: versions.tracked_majors (source: https://pypi.org/pypi/requests-file/json).'
    source_url: https://pypi.org/pypi/requests-file/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:requests-file: PyPI requires_dist of requests-file@3.0.1: requests>=1.0.0 (source: https://pypi.org/pypi/requests-file/json).'
    source_url: https://pypi.org/pypi/requests-file/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:requests-file: maintainer.name, maintainer.type, maintainer.url (source: https://codeberg.org/dashea/requests-file).'
    source_url: https://codeberg.org/dashea/requests-file
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/requests-file/json). pypi releases: major 1 last published 2020-04-25; major 2 first published 2024-01-29; zero publishes since'
    source_url: https://pypi.org/pypi/requests-file/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://codeberg.org/dashea/requests-file). Official Codeberg page: ''Requests-File is a transport adapter for use with the Requests Python library to allow local filesystem access via file…'
    source_url: https://codeberg.org/dashea/requests-file
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "requests-file"
  install_command: "pip install requests-file"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: David Shea
  type: individual
  url: https://codeberg.org/dashea
---

# requests-file

## Overview
File transport adapter for Requests.

## When to use
- You are working on a pypi project and need: File transport adapter for Requests.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install requests-file
```

## Configuration and usage
See the upstream documentation at https://codeberg.org/dashea/requests-file; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists requests-file version 3.0.1 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/requests-file/json | 2026-12-12 |
| `ev-002` | Demand evidence: 75,294,299 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/requests-file | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
