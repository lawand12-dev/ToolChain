---
schema_version: "2.0.0"
id: "tech:cryptography"
record_revision: 3
kind: "library"
name: "cryptography"
aliases: []
summary: "Cryptographic recipes and primitives for Python developers, the standard high-level crypto library."
primary_category: "quality-security"
subcategory: "appsec-scanning"
tags: [open-source]
external_ids: {pypi_package: "cryptography", github_repo: "pyca/cryptography"}
links:
  official_site: "https://cryptography.io/"
  documentation: "https://cryptography.io/en/latest/"
  repository: "https://github.com/pyca/cryptography"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0 OR BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 OR BSD-3-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 51.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"51.0.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2014-01-08"},{"major":"1","status":"eol","released_at":"2015-08-12","snapshot_path":"knowledge/versions/tech-cryptography/1.md","migration_url":"https://pypi.org/pypi/cryptography/json"},{"major":"2","status":"eol","released_at":"2017-07-17","snapshot_path":"knowledge/versions/tech-cryptography/2.md","migration_url":"https://pypi.org/pypi/cryptography/json"},{"major":"3","status":"eol","released_at":"2020-07-20","snapshot_path":"knowledge/versions/tech-cryptography/3.md","migration_url":"https://pypi.org/pypi/cryptography/json"},{"major":"35","status":"eol","released_at":"2021-09-30","snapshot_path":"knowledge/versions/tech-cryptography/35.md","migration_url":"https://pypi.org/pypi/cryptography/json"},{"major":"36","status":"eol","released_at":"2021-11-21","snapshot_path":"knowledge/versions/tech-cryptography/36.md","migration_url":"https://pypi.org/pypi/cryptography/json"},{"major":"37","status":"eol","released_at":"2022-04-26","snapshot_path":"knowledge/versions/tech-cryptography/37.md","migration_url":"https://pypi.org/pypi/cryptography/json"},{"major":"38","status":"eol","released_at":"2022-09-07","snapshot_path":"knowledge/versions/tech-cryptography/38.md","migration_url":"https://pypi.org/pypi/cryptography/json"},{"major":"39","status":"eol","released_at":"2023-01-02","snapshot_path":"knowledge/versions/tech-cryptography/39.md","migration_url":"https://pypi.org/pypi/cryptography/json"},{"major":"40","status":"eol","released_at":"2023-03-24","snapshot_path":"knowledge/versions/tech-cryptography/40.md","migration_url":"https://pypi.org/pypi/cryptography/json"},{"major":"41","status":"eol","released_at":"2023-05-30","snapshot_path":"knowledge/versions/tech-cryptography/41.md","migration_url":"https://pypi.org/pypi/cryptography/json"},{"major":"42","status":"unknown","released_at":"2024-01-23"},{"major":"43","status":"unknown","released_at":"2024-07-20"},{"major":"44","status":"unknown","released_at":"2024-11-27"},{"major":"45","status":"unknown","released_at":"2025-05-17"},{"major":"46","status":"unknown","released_at":"2025-09-16"},{"major":"47","status":"unknown","released_at":"2026-04-24"},{"major":"48","status":"unknown","released_at":"2026-05-04"},{"major":"49","status":"unknown","released_at":"2026-06-12"},{"major":"50","status":"unknown","released_at":"2026-07-31"},{"major":"51","status":"current","released_at":"2026-12-02"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Cryptographic recipes and primitives for Python developers, the standard high-level crypto library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 OR BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:openssl", "relation": "requires", "source_version_range": null, "target_version_range": null, "conditions": "Building cryptography from source on Linux or macOS requires OpenSSL headers or the openssl@3 package alongside a C and Rust compiler.", "status": "verified", "evidence_ids": ["ev-003"]}
  - target_id: tech:bcrypt
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: "tech:pynacl"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "cryptography and PyNaCl both provide Python cryptography; cryptography offers general recipes and primitives while PyNaCl provides high-level bindings to NaCl."
    status: "conditional"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official pyca/cryptography LICENSE at HEAD states Apache-2.0 or BSD-3-Clause terms for cryptography.", source_url: "https://raw.githubusercontent.com/pyca/cryptography/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official pyca/cryptography release 51.0.1 confirms cryptography version 51.0.1.", source_url: "https://github.com/pyca/cryptography/releases/tag/51.0.1", source_tier: "tier1_official_primary", version_scope: "51.0.1", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "requires tie to tech:openssl documented: Building cryptography from source on Linux or macOS requires OpenSSL headers or the openssl@3 package alongside a C and Rust compiler.", "source_url": "https://cryptography.io/en/latest/installation/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official pyca/cryptography pyproject.toml manifest at HEAD identifies the cryptography package.", source_url: "https://raw.githubusercontent.com/pyca/cryptography/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official pyca/cryptography releases page publishes the 51.x release history used for tracked majors."
    source_url: "https://github.com/pyca/cryptography/releases"
    source_tier: "tier1_official_primary"
    version_scope: "51.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official pyca/cryptography repository is published under the pyca GitHub account and hosts the cryptography source."
    source_url: "https://github.com/pyca/cryptography"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official pyca/cryptography pyproject.toml manifest at HEAD lists bcrypt for the cryptography package."
    source_url: "https://raw.githubusercontent.com/pyca/cryptography/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official pyca/cryptography releases page lists versioned cryptography releases with their publication history."
    source_url: "https://github.com/pyca/cryptography/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official PyNaCl README describes PyNaCl as Python binding to the Networking and Cryptography (NaCl) library."
    source_url: "https://github.com/pyca/pynacl/blob/HEAD/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "cryptography"
  install_command: "pip install cryptography"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: pyca
  type: company
  url: https://github.com/pyca
---

# cryptography

## Overview
Cryptographic recipes and primitives for Python developers, the standard high-level crypto library.

## When to use
- You are working on a pypi project and need: Cryptographic recipes and primitives for Python developers, the standard high-level crypto library.

## When to avoid
- Your license policy cannot accept Apache-2.0 OR BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install cryptography
```

## Configuration and usage
See the upstream documentation at https://cryptography.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 51.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists cryptography version 51.0.1 under license Apache-2.0 OR BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/cryptography/json | 2026-12-12 |
| `ev-002` | Demand evidence: ~1.40B PyPI downloads in 30 days to 2026-12-01. | pythonresources.com/top-packages/ | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
