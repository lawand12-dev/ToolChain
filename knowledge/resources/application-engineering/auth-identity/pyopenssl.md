---
schema_version: "2.0.0"
id: "tech:pyopenssl"
record_revision: 3
kind: "library"
name: "pyOpenSSL"
aliases: []
summary: "Python wrapper module around the OpenSSL library."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["python"]
external_ids: {pypi_package: "pyopenssl", github_repo: "pyca/pyopenssl"}
links:
  official_site: "https://pyopenssl.org/"
  documentation: "https://pyopenssl.org/en/stable/"
  repository: "https://github.com/pyca/pyopenssl"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Repo About/Resources states Apache-2.0 license; no price stated."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 26.5.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"26.5.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2008-04-11"},{"major":"16","status":"eol","released_at":"2016-03-19","snapshot_path":"knowledge/versions/tech-pyopenssl/16.md","migration_url":"https://pypi.org/pypi/pyopenssl/json"},{"major":"17","status":"eol","released_at":"2017-04-20","snapshot_path":"knowledge/versions/tech-pyopenssl/17.md","migration_url":"https://pypi.org/pypi/pyopenssl/json"},{"major":"18","status":"eol","released_at":"2018-05-16","snapshot_path":"knowledge/versions/tech-pyopenssl/18.md","migration_url":"https://pypi.org/pypi/pyopenssl/json"},{"major":"19","status":"eol","released_at":"2019-01-21","snapshot_path":"knowledge/versions/tech-pyopenssl/19.md","migration_url":"https://pypi.org/pypi/pyopenssl/json"},{"major":"20","status":"eol","released_at":"2020-11-27","snapshot_path":"knowledge/versions/tech-pyopenssl/20.md","migration_url":"https://pypi.org/pypi/pyopenssl/json"},{"major":"21","status":"eol","released_at":"2021-09-28","snapshot_path":"knowledge/versions/tech-pyopenssl/21.md","migration_url":"https://pypi.org/pypi/pyopenssl/json"},{"major":"22","status":"eol","released_at":"2022-01-29","snapshot_path":"knowledge/versions/tech-pyopenssl/22.md","migration_url":"https://pypi.org/pypi/pyopenssl/json"},{"major":"23","status":"eol","released_at":"2023-01-02","snapshot_path":"knowledge/versions/tech-pyopenssl/23.md","migration_url":"https://pypi.org/pypi/pyopenssl/json"},{"major":"24","status":"unknown","released_at":"2024-01-23"},{"major":"25","status":"unknown","released_at":"2025-01-12"},{"major":"26","status":"current","released_at":"2026-03-15"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Python wrapper module around the OpenSSL library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:cryptography
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: "tech:openssl"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "pyOpenSSL is a Python binding layer over the OpenSSL cryptography and TLS toolkit."
    status: "verified"
    evidence_ids: ["ev-009"]
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "pyOpenSSL is a Python library, so it requires Python."
    status: "verified"
    evidence_ids: ["ev-010"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official pyca/pyopenssl release 26.5.1 publishes pyopenssl version 26.5.1.", source_url: "https://github.com/pyca/pyopenssl/releases/tag/26.5.1", source_tier: "tier1_official_primary", version_scope: "26.5.1", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official pyca/pyopenssl README describes pyopenssl and its usage.", source_url: "https://raw.githubusercontent.com/pyca/pyopenssl/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyca/pyopenssl LICENSE states Apache-2.0 license terms for pyopenssl.", source_url: "https://raw.githubusercontent.com/pyca/pyopenssl/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: Repo About/Resources states Apache-2.0 license; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/pyca/pyopenssl", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official pyca/pyopenssl pyproject.toml declares the pyopenssl package metadata.", source_url: "https://raw.githubusercontent.com/pyca/pyopenssl/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official pyca/pyopenssl releases page publishes the 26.x release history used for tracked majors."
    source_url: "https://github.com/pyca/pyopenssl/releases"
    source_tier: "tier1_official_primary"
    version_scope: "26.x"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official pyca/pyopenssl setup.py declares a dependency on cryptography>=49.0.0,<52 for pyOpenSSL."
    source_url: "https://raw.githubusercontent.com/pyca/pyopenssl/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official pyca/pyopenssl release 26.5.1 publishes pyopenssl version 26.5.1."
    source_url: "https://github.com/pyca/pyopenssl/releases/tag/26.5.1"
    source_tier: "tier1_official_primary"
    version_scope: "26.5.1"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official OpenSSL site describes OpenSSL as a TLS and cryptography toolkit."
    source_url: "https://www.openssl.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official Python documentation describes the Python programming language."
    source_url: "https://docs.python.org/3/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "pyopenssl"
  install_command: "pip install pyopenssl"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: The pyOpenSSL developers
  type: unknown
---

# pyOpenSSL

## Overview
Python wrapper module around the OpenSSL library.

## When to use
- You are working on a pypi project and need: Python wrapper module around the OpenSSL library.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install pyopenssl
```

## Configuration and usage
See the upstream documentation at https://pyopenssl.org/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 26.5.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pyopenssl version 26.5.1 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/pyopenssl/json | 2026-12-12 |
| `ev-002` | Demand evidence: 181,881,248 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/pyopenssl | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
