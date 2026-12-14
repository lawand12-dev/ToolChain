---
schema_version: "2.0.0"
id: "tech:pyasn1"
record_revision: 2
kind: "library"
name: "pyasn1"
aliases: []
summary: "Pure-Python implementation of ASN.1 types and DER/BER/CER codecs (X.208)."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["python"]
external_ids: {pypi_package: "pyasn1", github_repo: "pyasn1/pyasn1"}
links:
  official_site: "https://pyasn1.readthedocs.io"
  documentation: null
  repository: "https://github.com/pyasn1/pyasn1"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "BSD-2-Clause"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Repo describes a free and open source ASN.1 implementation distributed under 2-clause BSD license terms, per official repo page."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 0.6.5 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.6.5", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2011-07-10"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Pure-Python implementation of ASN.1 types and DER/BER/CER codecs (X.208)."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists pyasn1 version 0.6.5 (accessed 2026-12-12); license terms were not captured as SPDX in this record.", "source_url": "https://pypi.org/pypi/pyasn1/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.6.5", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 497,720,007 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/pyasn1", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "Official pricing page states: Repo describes a free and open source ASN.1 implementation distributed under 2-clause BSD license terms, per official repo page. (accessed 2026-12-12).", "source_url": "https://github.com/pyasn1/pyasn1", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Registry metadata (PyPI) lists BSD-2-Clause for this package (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/pyasn1/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-005","claim":"PyPI registry confirms pyasn1 module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/pyasn1/json","source_tier":"tier2_registry_advisory","version_scope":"0.6.5","observed_at":"2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:pyasn1: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/pyasn1/json).'
    source_url: https://pypi.org/pypi/pyasn1/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:python for tech:pyasn1: README How to use pyasn1: ''With pyasn1 you can build Python objects from ASN.1 data structures.'' (source: https://raw.githubusercontent.com/pyasn1/pyasn1/HEAD/README.md).'
    source_url: https://raw.githubusercontent.com/pyasn1/pyasn1/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "pyasn1"
  install_command: "pip install pyasn1"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: pyasn1 maintenance organization
  type: unknown
---

# pyasn1

## Overview
Pure-Python implementation of ASN.1 types and DER/BER/CER codecs (X.208).

## When to use
- You are working on a pypi project and need: Pure-Python implementation of ASN.1 types and DER/BER/CER codecs (X.208).

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install pyasn1
```

## Configuration and usage
See the upstream documentation at https://pyasn1.readthedocs.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.6.5 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pyasn1 version 0.6.5 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/pyasn1/json | 2026-12-12 |
| `ev-002` | Demand evidence: 497,720,007 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/pyasn1 | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
