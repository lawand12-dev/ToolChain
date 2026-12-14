---
schema_version: "2.0.0"
id: "tech:execnet"
record_revision: 2
kind: "library"
name: "execnet"
aliases: []
summary: execnet provides a share-nothing model with channel-send/receive communication for distributing execution across many Python interpreters across version, platform and network barriers.
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "execnet"}
links:
  official_site: "https://execnet.readthedocs.io/en/latest/"
  documentation: null
  repository: null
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
  note: "Listed on the PyPI registry at version 2.1.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.1.2","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2009-11-24"},{"major":"2","status":"current","released_at":"2023-07-07"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: execnet: rapid multi-Python deployment."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:tox
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists execnet version 2.1.2 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/execnet/json", "source_tier": "tier2_registry_advisory", "version_scope": "2.1.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 242,123,448 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/execnet", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms execnet module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/execnet/json","source_tier":"tier2_registry_advisory","version_scope":"2.1.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:execnet: maintainer.name, maintainer.type (source: https://pypi.org/pypi/execnet/json).'
    source_url: https://pypi.org/pypi/execnet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:execnet: PyPI requires_dist of execnet@2.1.2: pytest; extra == "testing" (source: https://pypi.org/pypi/execnet/json).'
    source_url: https://pypi.org/pypi/execnet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:tox for tech:execnet: PyPI requires_dist of execnet@2.1.2: tox; extra == "testing" (source: https://pypi.org/pypi/execnet/json).'
    source_url: https://pypi.org/pypi/execnet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/execnet/json). pypi releases: major 1 last published 2021-06-13; major 2 first published 2023-07-07; zero publishes since'
    source_url: https://pypi.org/pypi/execnet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://execnet.readthedocs.io/en/latest/). Official docs: ''execnet provides a share-nothing model with channel-send/receive communication for distributing execution across many Python int…'
    source_url: https://execnet.readthedocs.io/en/latest/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "execnet"
  install_command: "pip install execnet"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: holger krekel and others
  type: unknown
---

# execnet

## Overview
execnet: rapid multi-Python deployment.

## When to use
- You are working on a pypi project and need: execnet: rapid multi-Python deployment.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install execnet
```

## Configuration and usage
See the upstream documentation at https://execnet.readthedocs.io/en/latest/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.1.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists execnet version 2.1.2 under license MIT (accessed 2026-12-12). | pypi.org/pypi/execnet/json | 2026-12-12 |
| `ev-002` | Demand evidence: 242,123,448 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/execnet | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
