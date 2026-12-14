---
schema_version: "2.0.0"
id: "tech:truststore"
record_revision: 2
kind: "library"
name: "truststore"
aliases: []
summary: "Verify certificates using native system trust stores."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "truststore", github_repo: "sethmlarson/truststore"}
links:
  official_site: "https://truststore.readthedocs.io"
  documentation: null
  repository: "https://github.com/sethmlarson/truststore"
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
  note: "Listed on the PyPI registry at version 0.10.5 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.10.5", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2022-03-10"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Verify certificates using native system trust stores."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:aiohttp
    relation: works_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:requests
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:urllib3
    relation: works_with
    status: verified
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists truststore version 0.10.5 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/truststore/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.10.5", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 503,598,474 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/truststore", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms truststore module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/truststore/json","source_tier":"tier2_registry_advisory","version_scope":"0.10.5","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:truststore: versions.tracked_majors (source: https://pypi.org/pypi/truststore/json).'
    source_url: https://pypi.org/pypi/truststore/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:truststore: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/sethmlarson/truststore).'
    source_url: https://github.com/sethmlarson/truststore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:aiohttp for tech:truststore: README example: "Automatically works with urllib3, requests, aiohttp, and more" via truststore.inject_into_ssl() (source:…'
    source_url: https://raw.githubusercontent.com/sethmlarson/truststore/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:requests for tech:truststore: README example: "Automatically works with urllib3, requests, aiohttp, and more" via truststore.inject_into_ssl() (source:…'
    source_url: https://raw.githubusercontent.com/sethmlarson/truststore/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:urllib3 for tech:truststore: README example: "Automatically works with urllib3, requests, aiohttp, and more" via truststore.inject_into_ssl() (source:…'
    source_url: https://raw.githubusercontent.com/sethmlarson/truststore/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "truststore"
  install_command: "pip install truststore"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: sethmlarson
  type: unknown
  url: https://github.com/sethmlarson
---

# truststore

## Overview
Verify certificates using native system trust stores.

## When to use
- You are working on a pypi project and need: Verify certificates using native system trust stores.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install truststore
```

## Configuration and usage
See the upstream documentation at https://truststore.readthedocs.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.10.5 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists truststore version 0.10.5 under license MIT (accessed 2026-12-12). | pypi.org/pypi/truststore/json | 2026-12-12 |
| `ev-002` | Demand evidence: 503,598,474 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/truststore | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
