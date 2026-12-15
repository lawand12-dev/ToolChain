---
schema_version: "2.0.0"
id: "tech:pyasn1"
record_revision: 3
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
  documentation: "https://github.com/pyasn1/pyasn1/blob/HEAD/README.md"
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - target_id: "tech:rsa"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "python-rsa requires pyasn1 for ASN.1 encoding and decoding in RSA operations."
    status: "verified"
    evidence_ids: ["ev-007"]
  - target_id: "tech:cryptography"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "pyasn1 implements ASN.1 types and codecs in pure Python, while cryptography provides general-purpose cryptographic recipes and primitives."
    status: "conditional"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official pyproject.toml at HEAD declares pyasn1 under the BSD-2-Clause license.", source_url: "https://github.com/pyasn1/pyasn1/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official pyasn1/pyasn1 release v0.6.5 confirms version 0.6.5 of pyasn1.", source_url: "https://github.com/pyasn1/pyasn1/releases/tag/v0.6.5", source_tier: "tier1_official_primary", version_scope: "0.6.5", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "Official pricing page states: Repo describes a free and open source ASN.1 implementation distributed under 2-clause BSD license terms, per official repo page. (accessed 2026-12-12).", "source_url": "https://github.com/pyasn1/pyasn1", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official pyproject.toml at HEAD declares pyasn1: Pure-Python implementation of ASN.1 types and DER/BER/CER codecs (X.208).", source_url: "https://github.com/pyasn1/pyasn1/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-005", claim: "Official pyproject.toml at HEAD declares pyasn1: Pure-Python implementation of ASN.1 types and DER/BER/CER codecs (X.208).", source_url: "https://github.com/pyasn1/pyasn1/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official pyasn1/pyasn1 release v0.6.5 is part of the published release history for pyasn1."
    source_url: "https://github.com/pyasn1/pyasn1/releases/tag/v0.6.5"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official pyproject.toml at HEAD declares requires-python >=3.8 for pyasn1."
    source_url: "https://github.com/pyasn1/pyasn1/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
