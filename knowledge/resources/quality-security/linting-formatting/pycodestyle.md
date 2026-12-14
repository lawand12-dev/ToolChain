---
schema_version: "2.0.0"
id: "tech:pycodestyle"
record_revision: 1
kind: "developer_tool"
name: "pycodestyle"
aliases: []
summary: pycodestyle, formerly pep8, is a tool to check Python code against some of the style conventions in PEP 8.
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["python"]
external_ids: {pypi_package: "pycodestyle"}
links:
  official_site: "https://pycodestyle.pycqa.org/"
  documentation: null
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "License page: library provided under the Expat license terms (permission granted free of charge); no price stated."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 2.15.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.15.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: null}, {major: "2", status: "current", released_at: "2016-06-01"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Python style guide checker."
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
  - {"id": "ev-001", "claim": "PyPI registry lists pycodestyle version 2.15.0 (accessed 2026-12-12); license terms were not captured as SPDX in this record.", "source_url": "https://pypi.org/pypi/pycodestyle/json", "source_tier": "tier2_registry_advisory", "version_scope": "2.15.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 58,452,125 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/pycodestyle", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "Official pricing page states: License page: library provided under the Expat license terms (permission granted free of charge); no price stated. (accessed 2026-12-12).", "source_url": "https://pycodestyle.pycqa.org/en/latest/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Registry metadata (PyPI) lists MIT for this package (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/pycodestyle/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:pycodestyle: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/pycodestyle/json).'
    source_url: https://pypi.org/pypi/pycodestyle/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/PyCQA/pycodestyle). README for PyCQA/pycodestyle describes “Python style guide checker.”; install tokens seen: pip.'
    source_url: https://github.com/PyCQA/pycodestyle
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:python for tech:pycodestyle: Official docs: ''pycodestyle (formerly pep8) is a tool to check your Python code against some of the style conventions in PEP 8.'' [verify by scrape] (source:…'
    source_url: https://pep8.readthedocs.io/en/latest/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://pycodestyle.pycqa.org/). Official docs: ''Python style guide checker'' and ''pycodestyle (formerly pep8) is a tool to check your Python code against some of the style conventions in P…'
    source_url: https://pycodestyle.pycqa.org/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
maintainer:
  name: Ian Lee
  type: unknown
spec:
  interface: cli
  install_methods:
    - pip
  primary_workflows:
    - pep8_style_checking
  config_files: []
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# pycodestyle

## Overview
Python style guide checker.

## When to use
- You are working on a pypi project and need: Python style guide checker.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install pycodestyle
```

## Configuration and usage
See the upstream documentation at https://pycodestyle.pycqa.org/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.15.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pycodestyle version 2.15.0 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/pycodestyle/json | 2026-12-12 |
| `ev-002` | Demand evidence: 58,452,125 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/pycodestyle | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
