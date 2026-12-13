---
schema_version: "2.0.0"
id: "tech:caio"
record_revision: 2
kind: "library"
name: "caio"
aliases: []
summary: "Asynchronous file IO for Linux MacOS or Windows."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "caio", github_repo: "mosquito/caio"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/mosquito/caio"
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
  note: "Listed on the PyPI registry at version 0.12.10 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.12.10", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2020-03-13"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Asynchronous file IO for Linux MacOS or Windows."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:setuptools
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists caio version 0.12.10 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/caio/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.12.10", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 110,829,368 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/caio", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms caio module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/caio/json","source_tier":"tier2_registry_advisory","version_scope":"0.12.10","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:caio: versions.tracked_majors (source: https://pypi.org/pypi/caio/json).'
    source_url: https://pypi.org/pypi/caio/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:caio: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/mosquito/caio).'
    source_url: https://github.com/mosquito/caio
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:caio: PyPI requires_dist of caio@0.12.10: pytest; extra == "develop" (source: https://pypi.org/pypi/caio/json).'
    source_url: https://pypi.org/pypi/caio/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:caio: PyPI requires_dist of caio@0.12.10: pytest-cov; extra == "develop" (source: https://pypi.org/pypi/caio/json).'
    source_url: https://pypi.org/pypi/caio/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:setuptools for tech:caio: PyPI requires_dist of caio@0.12.10: setuptools; extra == "develop" (source: https://pypi.org/pypi/caio/json).'
    source_url: https://pypi.org/pypi/caio/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "caio"
  install_command: "pip install caio"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: mosquito
  type: unknown
  url: https://github.com/mosquito
---

# caio

## Overview
Asynchronous file IO for Linux MacOS or Windows.

## When to use
- You are working on a pypi project and need: Asynchronous file IO for Linux MacOS or Windows.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install caio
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
- Latest stable recorded at creation: 0.12.10 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists caio version 0.12.10 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/caio/json | 2026-12-12 |
| `ev-002` | Demand evidence: 110,829,368 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/caio | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
