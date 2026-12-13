---
schema_version: "2.0.0"
id: "tech:msrest"
record_revision: 2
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
  documentation: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
  - {"id": "ev-001", "claim": "PyPI registry lists msrest version 0.7.1 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/msrest/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.7.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 55,286,259 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/msrest", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms msrest module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/msrest/json","source_tier":"tier2_registry_advisory","version_scope":"0.7.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:msrest: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/msrest/json).'
    source_url: https://pypi.org/pypi/msrest/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:azure-core for tech:msrest: PyPI requires_dist of msrest@0.7.1: azure-core (>=1.24.0) (source: https://pypi.org/pypi/msrest/json).'
    source_url: https://pypi.org/pypi/msrest/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:isodate for tech:msrest: PyPI requires_dist of msrest@0.7.1: isodate (>=0.6.0) (source: https://pypi.org/pypi/msrest/json).'
    source_url: https://pypi.org/pypi/msrest/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:requests-oauthlib for tech:msrest: PyPI requires_dist of msrest@0.7.1: requests-oauthlib (>=0.5.0) (source: https://pypi.org/pypi/msrest/json).'
    source_url: https://pypi.org/pypi/msrest/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:msrest: PyPI requires_dist of msrest@0.7.1: requests (~=2.16) (source: https://pypi.org/pypi/msrest/json).'
    source_url: https://pypi.org/pypi/msrest/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:aiohttp for tech:msrest: PyPI requires_dist of msrest@0.7.1: aiohttp (>=3.0) ; (python_version>=''3.5'') and extra == ''async'' (source: https://pypi.org/pypi/msrest/json).'
    source_url: https://pypi.org/pypi/msrest/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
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
