---
schema_version: "2.0.0"
id: "tech:jsonref"
record_revision: 3
kind: "library"
name: "jsonref"
aliases: []
summary: "jsonref is a library for automatic dereferencing of JSON Reference objects for Python."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["python"]
external_ids: {pypi_package: "jsonref", github_repo: "gazpachoking/jsonref"}
links:
  official_site: "https://jsonref.readthedocs.io/en/latest/"
  documentation: "https://jsonref.readthedocs.io/en/stable/"
  repository: "https://github.com/gazpachoking/jsonref"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Repo About/Resources states MIT license; no price stated."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 1.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.1.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2013-05-17"}, {major: "1", status: "current", released_at: "2022-10-28"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: jsonref is a library for automatic dereferencing of JSON Reference objects for Python."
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
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: "tech:json-schema"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "jsonref resolves JSON references that appear in JSON Schema documents and other JSON data."
    status: "verified"
    evidence_ids: ["ev-009"]
  - target_id: "tech:pytest"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "jsonref can be tested with pytest test suites in Python projects."
    status: "verified"
    evidence_ids: ["ev-010"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official gazpachoking/jsonref release v1.1.0 publishes jsonref version 1.1.0.", source_url: "https://github.com/gazpachoking/jsonref/releases/tag/v1.1.0", source_tier: "tier1_official_primary", version_scope: "1.1.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official gazpachoking/jsonref README describes jsonref and its usage.", source_url: "https://raw.githubusercontent.com/gazpachoking/jsonref/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official gazpachoking/jsonref LICENSE states MIT license terms for jsonref.", source_url: "https://raw.githubusercontent.com/gazpachoking/jsonref/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: Repo About/Resources states MIT license; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/gazpachoking/jsonref", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official gazpachoking/jsonref pyproject.toml declares the jsonref package metadata.", source_url: "https://raw.githubusercontent.com/gazpachoking/jsonref/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official gazpachoking/jsonref releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/gazpachoking/jsonref/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official gazpachoking/jsonref repository contains the jsonref source code."
    source_url: "https://github.com/gazpachoking/jsonref"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official jsonref documentation describes jsonref objects for Python."
    source_url: "https://jsonref.readthedocs.io/en/latest/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official JSON Schema site describes JSON Schema as a vocabulary for annotating and validating JSON data."
    source_url: "https://json-schema.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official pytest documentation describes the pytest framework for writing and running Python tests."
    source_url: "https://docs.pytest.org/en/stable/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "jsonref"
  install_command: "pip install jsonref"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: gazpachoking
  type: unknown
  url: https://github.com/gazpachoking
---

# jsonref

## Overview
jsonref is a library for automatic dereferencing of JSON Reference objects for Python.

## When to use
- You are working on a pypi project and need: jsonref is a library for automatic dereferencing of JSON Reference objects for Python.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install jsonref
```

## Configuration and usage
See the upstream documentation at https://jsonref.readthedocs.io/en/latest/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists jsonref version 1.1.0 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/jsonref/json | 2026-12-12 |
| `ev-002` | Demand evidence: 123,961,017 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/jsonref | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
