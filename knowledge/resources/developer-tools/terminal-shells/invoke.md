---
schema_version: "2.0.0"
id: "tech:invoke"
record_revision: 3
kind: "library"
name: "invoke"
aliases: []
summary: Invoke is a Python library for managing shell-oriented subprocesses and organizing executable Python code into CLI-invokable tasks.
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {pypi_package: "invoke", github_repo: "pyinvoke/invoke"}
links:
  official_site: "https://docs.pyinvoke.org"
  documentation: "https://docs.pyinvoke.org/en/stable/"
  repository: "https://github.com/pyinvoke/invoke"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-2-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-2-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 3.0.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.0.3","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2013-03-17"},{"major":"1","status":"eol","released_at":"2018-05-10","snapshot_path":"knowledge/versions/tech-invoke/1.md","migration_url":"https://pypi.org/pypi/invoke/json"},{"major":"2","status":"unknown","released_at":"2023-01-16"},{"major":"3","status":"current","released_at":"2026-04-05"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Pythonic task execution."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: "tech:pytest"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Invoke tasks can be exercised from pytest test suites."
    status: "conditional"
    evidence_ids: ["ev-009"]
  - target_id: "tech:paramiko"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Invoke-based automation can be combined with Paramiko SSH sessions in Fabric-style workflows."
    status: "conditional"
    evidence_ids: ["ev-010"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official pyinvoke/invoke LICENSE states BSD-2-Clause license terms for invoke.", source_url: "https://raw.githubusercontent.com/pyinvoke/invoke/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official pyinvoke/invoke README describes invoke and its usage.", source_url: "https://raw.githubusercontent.com/pyinvoke/invoke/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyinvoke/invoke pyproject.toml declares the invoke package metadata.", source_url: "https://raw.githubusercontent.com/pyinvoke/invoke/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official pyinvoke/invoke releases page publishes the 3.x release history used for tracked majors."
    source_url: "https://github.com/pyinvoke/invoke/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official pyinvoke/invoke repository contains the invoke source code."
    source_url: "https://github.com/pyinvoke/invoke"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official pyinvoke/invoke release 3.0.3 publishes invoke version 3.0.3."
    source_url: "https://github.com/pyinvoke/invoke/releases/tag/3.0.3"
    source_tier: "tier1_official_primary"
    version_scope: "3.0.3"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Invoke README describes Invoke as a Python library for managing shell-oriented subprocesses and CLI-invokable tasks."
    source_url: "https://raw.githubusercontent.com/pyinvoke/invoke/HEAD/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/pyinvoke/invoke). README.rst: ''Invoke is a Python library for managing shell-oriented subprocesses and organizing executable Python code into CLI-invokable tasks.'''
    source_url: https://github.com/pyinvoke/invoke
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-009"
    claim: "Official pytest documentation describes the pytest framework for writing and running Python tests."
    source_url: "https://docs.pytest.org/en/stable/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official Paramiko site describes SSH2 connections from Python."
    source_url: "https://www.paramiko.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "invoke"
  install_command: "pip install invoke"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: pyinvoke
  type: company
  url: https://github.com/pyinvoke
---

# invoke

## Overview
Pythonic task execution.

## When to use
- You are working on a pypi project and need: Pythonic task execution.

## When to avoid
- Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install invoke
```

## Configuration and usage
See the upstream documentation at https://docs.pyinvoke.org; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.0.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists invoke version 3.0.3 under license BSD-2-Clause (accessed 2026-12-12). | pypi.org/pypi/invoke/json | 2026-12-12 |
| `ev-002` | Demand evidence: 77,162,595 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com). | pypistats.org/packages/invoke | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
