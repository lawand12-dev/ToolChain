---
schema_version: "2.0.0"
id: "tech:plumbum"
record_revision: 3
kind: "library"
name: "plumbum"
aliases: []
summary: Plumbum is a small yet feature-rich library for shell script-like programs in Python, mimicking shell syntax with shell combinators while staying Pythonic and cross-platform.
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {pypi_package: "plumbum", github_repo: "tomerfiliba/plumbum"}
links:
  official_site: "https://plumbum.readthedocs.io/"
  documentation: "https://plumbum.readthedocs.io/en/latest/"
  repository: "https://github.com/tomerfiliba/plumbum"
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
  note: "Listed on the PyPI registry at version 2.0.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.0.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2012-05-11"},{"major":"1","status":"unknown","released_at":"2012-10-06"},{"major":"2","status":"current","released_at":"2026-06-04"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Plumbum: shell combinators library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:paramiko
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Plumbum is a Python library, so it requires Python."
    status: "verified"
    evidence_ids: ["ev-009"]
  - target_id: "tech:pytest"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Plumbum can be tested with pytest test suites in Python projects."
    status: "verified"
    evidence_ids: ["ev-010"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official tomerfiliba/plumbum LICENSE states MIT license terms for plumbum.", source_url: "https://raw.githubusercontent.com/tomerfiliba/plumbum/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official tomerfiliba/plumbum README describes plumbum and its usage.", source_url: "https://raw.githubusercontent.com/tomerfiliba/plumbum/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official tomerfiliba/plumbum pyproject.toml declares the plumbum package metadata.", source_url: "https://raw.githubusercontent.com/tomerfiliba/plumbum/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official tomerfiliba/plumbum releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/tomerfiliba/plumbum/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official tomerfiliba/plumbum repository contains the plumbum source code."
    source_url: "https://github.com/tomerfiliba/plumbum"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official tomerfiliba/plumbum pyproject.toml declares paramiko in the ssh optional dependencies for plumbum."
    source_url: "https://raw.githubusercontent.com/tomerfiliba/plumbum/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official tomerfiliba/plumbum release v2.0.2 publishes plumbum version 2.0.2."
    source_url: "https://github.com/tomerfiliba/plumbum/releases/tag/v2.0.2"
    source_tier: "tier1_official_primary"
    version_scope: "2.0.2"
    observed_at: "2026-12-15"
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://plumbum.readthedocs.io/). Official docs: ''Plumbum is a small yet feature-rich library for shell script-like programs in Python.'' and ''attempts to mimic the shell syntax (shell comb…'
    source_url: https://plumbum.readthedocs.io/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-009"
    claim: "Official Python documentation describes the Python programming language."
    source_url: "https://docs.python.org/3/"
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
spec:
  package_ecosystem: "PyPI"
  package_name: "plumbum"
  install_command: "pip install plumbum"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: tomerfiliba
  type: unknown
  url: https://github.com/tomerfiliba
---

# plumbum

## Overview
Plumbum: shell combinators library.

## When to use
- You are working on a pypi project and need: Plumbum: shell combinators library.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install plumbum
```

## Configuration and usage
See the upstream documentation at https://plumbum.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.0.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists plumbum version 2.0.2 under license MIT (accessed 2026-12-12). | pypi.org/pypi/plumbum/json | 2026-12-12 |
| `ev-002` | Demand evidence: 9,887,543 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com). | pypistats.org/packages/plumbum | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
