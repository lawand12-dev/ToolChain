---
schema_version: "2.0.0"
id: "tech:rsa"
record_revision: 3
kind: "library"
name: "rsa"
aliases: []
summary: Python-RSA is a pure-Python RSA implementation supporting encryption and decryption, signing and verifying signatures, and key generation according to PKCS#1 version 1.5.
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source"]
external_ids: {pypi_package: "rsa", github_repo: "sybrenstuvel/python-rsa"}
links:
  official_site: "https://stuvel.eu/rsa"
  documentation: "https://github.com/sybrenstuvel/python-rsa/blob/HEAD/README.md"
  repository: "https://github.com/sybrenstuvel/python-rsa"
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
  note: "Listed on the PyPI registry at version 4.9.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.9.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2008-04-23"},{"major":"2","status":"eol","released_at":"2011-01-09"},{"major":"3","status":"eol","released_at":"2011-08-05"},{"major":"4","status":"current","released_at":"2018-09-16"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Pure-Python RSA implementation."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pyasn1
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "python-rsa is a pure-Python RSA implementation."
    status: "verified"
    evidence_ids: ["ev-007"]
  - target_id: "tech:cryptography"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "rsa provides pure-Python RSA encryption and signatures, while cryptography provides broader cryptographic primitives for Python."
    status: "conditional"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official sybrenstuvel/python-rsa LICENSE file is the license text for rsa (Apache-2.0).", source_url: "https://github.com/sybrenstuvel/python-rsa/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official pyproject.toml at HEAD is the package manifest for rsa in the sybrenstuvel/python-rsa repository.", source_url: "https://github.com/sybrenstuvel/python-rsa/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml at HEAD is the package manifest for rsa in the sybrenstuvel/python-rsa repository.", source_url: "https://github.com/sybrenstuvel/python-rsa/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official GitHub repository sybrenstuvel/python-rsa is the upstream source repository for rsa."
    source_url: "https://github.com/sybrenstuvel/python-rsa"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official pyproject.toml at HEAD lists pyasn1 among rsa's dependency fields."
    source_url: "https://github.com/sybrenstuvel/python-rsa/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official README at HEAD is the project README for rsa in the sybrenstuvel/python-rsa repository."
    source_url: "https://github.com/sybrenstuvel/python-rsa/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://stuvel.eu/rsa). Official site: ''Python-RSA is a pure-Python RSA implementation. It supports encryption and decryption, signing and verifying signatures, and key generation accordin…'
    source_url: https://stuvel.eu/rsa
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "rsa"
  install_command: "pip install rsa"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Sybren A. Stüvel
  type: unknown
---

# rsa

## Overview
Pure-Python RSA implementation.

## When to use
- You are working on a pypi project and need: Pure-Python RSA implementation.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install rsa
```

## Configuration and usage
See the upstream documentation at https://stuvel.eu/rsa; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.9.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists rsa version 4.9.1 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/rsa/json | 2026-12-12 |
| `ev-002` | Demand evidence: 186,662,588 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/rsa | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
