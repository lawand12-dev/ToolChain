---
schema_version: "2.0.0"
id: "tech:pynacl"
record_revision: 2
kind: "library"
name: "PyNaCl"
aliases: []
summary: "Python binding to the Networking and Cryptography (NaCl) library."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source"]
external_ids: {pypi_package: "pynacl", github_repo: "pyca/pynacl"}
links:
  official_site: "https://pynacl.readthedocs.io"
  documentation: null
  repository: "https://github.com/pyca/pynacl"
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
  note: "Listed on the PyPI registry at version 1.6.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.6.2", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2013-04-14"}, {major: "1", status: "current", released_at: "2016-01-23"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Python binding to the Networking and Cryptography (NaCl) library."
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
  - target_id: tech:pytest-xdist
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:hypothesis
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists pynacl version 1.6.2 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/pynacl/json", "source_tier": "tier2_registry_advisory", "version_scope": "1.6.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 169,997,203 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/pynacl", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms pynacl module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/pynacl/json","source_tier":"tier2_registry_advisory","version_scope":"1.6.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:pynacl: versions.tracked_majors (source: https://pypi.org/pypi/pynacl/json).'
    source_url: https://pypi.org/pypi/pynacl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:pynacl: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/pyca/pynacl).'
    source_url: https://github.com/pyca/pynacl
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:pynacl: PyPI requires_dist of pynacl@1.6.2: pytest>=7.4.0; extra == "tests" (source: https://pypi.org/pypi/pynacl/json).'
    source_url: https://pypi.org/pypi/pynacl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:pynacl: PyPI requires_dist of pynacl@1.6.2: pytest-cov>=2.10.1; extra == "tests" (source: https://pypi.org/pypi/pynacl/json).'
    source_url: https://pypi.org/pypi/pynacl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pytest-xdist for tech:pynacl: PyPI requires_dist of pynacl@1.6.2: pytest-xdist>=3.5.0; extra == "tests" (source: https://pypi.org/pypi/pynacl/json).'
    source_url: https://pypi.org/pypi/pynacl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:hypothesis for tech:pynacl: PyPI requires_dist of pynacl@1.6.2: hypothesis>=3.27.0; extra == "tests" (source: https://pypi.org/pypi/pynacl/json).'
    source_url: https://pypi.org/pypi/pynacl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:pynacl: PyPI requires_dist of pynacl@1.6.2: sphinx<7; extra == "docs" (source: https://pypi.org/pypi/pynacl/json).'
    source_url: https://pypi.org/pypi/pynacl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "pynacl"
  install_command: "pip install pynacl"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: pyca
  type: company
  url: https://github.com/pyca
---

# PyNaCl

## Overview
Python binding to the Networking and Cryptography (NaCl) library.

## When to use
- You are working on a pypi project and need: Python binding to the Networking and Cryptography (NaCl) library.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install pynacl
```

## Configuration and usage
See the upstream documentation at https://pynacl.readthedocs.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.6.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pynacl version 1.6.2 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/pynacl/json | 2026-12-12 |
| `ev-002` | Demand evidence: 169,997,203 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/pynacl | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
