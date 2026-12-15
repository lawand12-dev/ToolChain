---
schema_version: "2.0.0"
id: "tech:secretstorage"
record_revision: 3
kind: "library"
name: "SecretStorage"
aliases: []
summary: "Python bindings to FreeDesktop.org Secret Service API."
primary_category: "infrastructure-ops"
subcategory: "secrets-config"
tags: ["open-source"]
external_ids: {pypi_package: "secretstorage", github_repo: "mitya57/secretstorage"}
links:
  official_site: "https://secretstorage.readthedocs.io/en/latest/"
  documentation: "https://secretstorage.readthedocs.io/en/stable/"
  repository: "https://github.com/mitya57/secretstorage"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 3.5.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.5.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2013-05-08"},{"major":"2","status":"eol","released_at":"2014-01-27","snapshot_path":"knowledge/versions/tech-secretstorage/2.md","migration_url":"https://pypi.org/pypi/secretstorage/json"},{"major":"3","status":"current","released_at":"2018-04-24"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Python bindings to FreeDesktop.org Secret Service API."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:cryptography
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "secretstorage is a Python library, so it requires Python."
    status: "verified"
    evidence_ids: ["ev-008"]
  - target_id: "tech:pytest"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "secretstorage can be tested with pytest test suites in Python projects."
    status: "verified"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official mitya57/secretstorage LICENSE states BSD-3-Clause license terms for secretstorage.", source_url: "https://raw.githubusercontent.com/mitya57/secretstorage/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official mitya57/secretstorage README describes secretstorage and its usage.", source_url: "https://raw.githubusercontent.com/mitya57/secretstorage/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official mitya57/secretstorage pyproject.toml declares the secretstorage package metadata.", source_url: "https://raw.githubusercontent.com/mitya57/secretstorage/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official mitya57/secretstorage releases page publishes the 3.x release history used for tracked majors."
    source_url: "https://github.com/mitya57/secretstorage/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official mitya57/secretstorage repository contains the secretstorage source code."
    source_url: "https://github.com/mitya57/secretstorage"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official mitya57/secretstorage pyproject.toml declares a dependency on cryptography>=2.0 for secretstorage."
    source_url: "https://raw.githubusercontent.com/mitya57/secretstorage/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official mitya57/secretstorage release 3.5.0 publishes secretstorage version 3.5.0."
    source_url: "https://github.com/mitya57/secretstorage/releases/tag/3.5.0"
    source_tier: "tier1_official_primary"
    version_scope: "3.5.0"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Python documentation describes the Python programming language."
    source_url: "https://docs.python.org/3/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official pytest documentation describes the pytest framework for writing and running Python tests."
    source_url: "https://docs.pytest.org/en/stable/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "secretstorage"
  install_command: "pip install secretstorage"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: mitya57
  type: unknown
  url: https://github.com/mitya57
---

# SecretStorage

## Overview
Python bindings to FreeDesktop.org Secret Service API.

## When to use
- You are working on a pypi project and need: Python bindings to FreeDesktop.org Secret Service API.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install secretstorage
```

## Configuration and usage
See the upstream documentation at https://secretstorage.readthedocs.io/en/latest/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.5.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists secretstorage version 3.5.0 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/secretstorage/json | 2026-12-12 |
| `ev-002` | Demand evidence: 174,480,927 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/secretstorage | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
