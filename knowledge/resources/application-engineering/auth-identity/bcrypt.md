---
schema_version: "2.0.0"
id: "tech:bcrypt"
record_revision: 3
kind: "library"
name: "bcrypt"
aliases: []
summary: "Modern password hashing for your software and your servers."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["python"]
external_ids: {pypi_package: "bcrypt", github_repo: "pyca/bcrypt"}
links:
  official_site: null
  documentation: "https://github.com/pyca/bcrypt/blob/HEAD/README.rst"
  repository: "https://github.com/pyca/bcrypt"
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
  note: "Listed on the PyPI registry at version 5.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "5.1.0", lts: null, tracked_majors: [{"major": "5", "status": "current", "released_at": "2025-09-25"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Modern password hashing for your software and your servers."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:mypy
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "bcrypt pyproject records the Python package bcrypt at version 5.1.0."
    status: "verified"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official bcrypt LICENSE file is the Apache License Version 2.0.", source_url: "https://github.com/pyca/bcrypt/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official README.rst presents bcrypt as acceptable password hashing for your software and your servers.", source_url: "https://github.com/pyca/bcrypt/blob/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml records bcrypt version 5.1.0.", source_url: "https://github.com/pyca/bcrypt/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: "5.1.0", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official README.rst provides installation instructions for bcrypt.", source_url: "https://github.com/pyca/bcrypt/blob/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-005", "claim": "Official pricing page states: Repo About/Resources states Apache-2.0 license; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/pyca/bcrypt", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-006", claim: "Official pyca/bcrypt GitHub release 5.1.0 exists for bcrypt.", source_url: "https://github.com/pyca/bcrypt/releases/tag/5.1.0", source_tier: "tier1_official_primary", version_scope: "5.1.0", observed_at: "2026-12-15"}
  - id: "ev-007"
    claim: "Official pyproject.toml lists The Python Cryptographic Authority developers as bcrypt authors."
    source_url: "https://github.com/pyca/bcrypt/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official bcrypt pyproject.toml declares pytest in its test dependencies."
    source_url: "https://github.com/pyca/bcrypt/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official bcrypt pyproject.toml declares mypy in its development dependencies."
    source_url: "https://github.com/pyca/bcrypt/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "bcrypt"
  install_command: "pip install bcrypt"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: pyca
  type: company
  url: https://github.com/pyca
---

# bcrypt

## Overview
Modern password hashing for your software and your servers.

## When to use
- You are working on a pypi project and need: Modern password hashing for your software and your servers.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install bcrypt
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 5.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists bcrypt version 5.1.0 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/bcrypt/json | 2026-12-12 |
| `ev-002` | Demand evidence: 178,128,540 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/bcrypt | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
