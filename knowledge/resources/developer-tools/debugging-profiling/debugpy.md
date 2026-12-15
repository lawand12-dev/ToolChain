---
schema_version: "2.0.0"
id: "tech:debugpy"
record_revision: 2
kind: "developer_tool"
name: "debugpy"
aliases: []
summary: "An implementation of the Debug Adapter Protocol for Python."
primary_category: "developer-tools"
subcategory: "debugging-profiling"
tags: ["open-source"]
external_ids: {pypi_package: "debugpy", github_repo: "microsoft/debugpy"}
links:
  official_site: "https://aka.ms/debugpy"
  documentation: https://pypi.org/project/debugpy/
  repository: "https://github.com/microsoft/debugpy"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 1.8.22 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.8.22", lts: null, tracked_majors: [{major: "1", status: "current", released_at: "2020-10-13"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: An implementation of the Debug Adapter Protocol for Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    conditions: "debugpy implements the Debug Adapter Protocol for Python programs."
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: "tech:vscode"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "VS Code Python debugging uses debugpy as the Python debugger backend."
    status: "verified"
    evidence_ids: ["ev-005", "ev-007"]
  - target_id: "tech:pytest"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "pytest test sessions can be launched under debugpy through VS Code test debugging."
    status: "conditional"
    evidence_ids: ["ev-007", "ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official microsoft/debugpy LICENSE file contains MIT License text for debugpy.", source_url: "https://github.com/microsoft/debugpy/blob/main/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official microsoft/debugpy release v1.8.22 confirms debugpy version 1.8.22.", source_url: "https://github.com/microsoft/debugpy/releases/tag/v1.8.22", source_tier: "tier1_official_primary", version_scope: "1.8.22", observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official microsoft/debugpy repository contains the debugpy Debug Adapter Protocol implementation for Python."
    source_url: "https://github.com/microsoft/debugpy"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official debugpy README presents debugpy as a debugger for Python."
    source_url: "https://github.com/microsoft/debugpy/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official debugpy README title presents debugpy as a debugger for Python."
    source_url: "https://github.com/microsoft/debugpy/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/microsoft/debugpy). README for microsoft/debugpy describes “An implementation of the Debug Adapter Protocol for Python.” (heading: debugpy - a debugger for Python)…'
    source_url: https://github.com/microsoft/debugpy
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official VS Code Python debugging documentation describes debugging Python code in Visual Studio Code."
    source_url: "https://code.visualstudio.com/docs/python/debugging"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official pytest documentation presents pytest as a Python testing framework."
    source_url: "https://docs.pytest.org/en/stable/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: Microsoft Corporation
  type: unknown
spec:
  interface: cli
  install_methods:
    - pip
  primary_workflows:
    - python_debugging
    - debug_adapter_protocol_sessions
  config_files: []
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: true
---

# debugpy

## Overview
An implementation of the Debug Adapter Protocol for Python.

## When to use
- You are working on a pypi project and need: An implementation of the Debug Adapter Protocol for Python.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install debugpy
```

## Configuration and usage
See the upstream documentation at https://aka.ms/debugpy; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.8.22 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists debugpy version 1.8.22 under license MIT (accessed 2026-12-12). | pypi.org/pypi/debugpy/json | 2026-12-12 |
| `ev-002` | Demand evidence: 103,121,327 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/debugpy | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
