---
schema_version: "2.0.0"
id: "tech:ipython"
record_revision: 2
kind: "developer_tool"
name: "ipython"
aliases: []
summary: "IPython: Productive Interactive Computing."
primary_category: "developer-tools"
subcategory: "ides-editors"
tags: ["open-source"]
external_ids: {pypi_package: "ipython", github_repo: "ipython/ipython"}
links:
  official_site: "https://ipython.readthedocs.io/"
  documentation: https://ipython.readthedocs.org
  repository: "https://github.com/ipython/ipython"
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
  note: "Listed on the PyPI registry at version 9.19.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"9.19.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2007-01-05"},{"major":"1","status":"eol","released_at":"2013-08-09","snapshot_path":"knowledge/versions/tech-ipython/1.md","migration_url":"https://pypi.org/pypi/ipython/json"},{"major":"2","status":"eol","released_at":"2014-04-02","snapshot_path":"knowledge/versions/tech-ipython/2.md","migration_url":"https://pypi.org/pypi/ipython/json"},{"major":"3","status":"eol","released_at":"2015-02-27","snapshot_path":"knowledge/versions/tech-ipython/3.md","migration_url":"https://pypi.org/pypi/ipython/json"},{"major":"4","status":"eol","released_at":"2015-08-12","snapshot_path":"knowledge/versions/tech-ipython/4.md","migration_url":"https://pypi.org/pypi/ipython/json"},{"major":"5","status":"eol","released_at":"2016-07-08","snapshot_path":"knowledge/versions/tech-ipython/5.md","migration_url":"https://pypi.org/pypi/ipython/json"},{"major":"6","status":"eol","released_at":"2017-04-19","snapshot_path":"knowledge/versions/tech-ipython/6.md","migration_url":"https://pypi.org/pypi/ipython/json"},{"major":"7","status":"eol","released_at":"2018-09-27","snapshot_path":"knowledge/versions/tech-ipython/7.md","migration_url":"https://pypi.org/pypi/ipython/json"},{"major":"8","status":"unknown","released_at":"2022-01-12"},{"major":"9","status":"current","released_at":"2025-02-28"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: IPython: Productive Interactive Computing."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:colorama
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:jedi
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pexpect
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:prompt-toolkit
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:psutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pygments
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:traitlets
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:setuptools
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:pytest-asyncio
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:trio
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:argcomplete
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official ipython/ipython LICENSE file is the BSD 3-Clause License text.", source_url: "https://raw.githubusercontent.com/ipython/ipython/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "9.19.1", observed_at: "2026-12-15"}
  - {"id": "ev-002", "claim": "Demand evidence: 121,579,704 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com).", "source_url": "https://pypistats.org/packages/ipython", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: "ev-003"
    claim: "Official ipython/ipython releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/ipython/ipython/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official IPython documentation is published at ipython.readthedocs.org."
    source_url: "https://ipython.readthedocs.org"
    source_tier: "tier1_official_primary"
    version_scope: "9.19.1"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official ipython package manifest lists colorama>=0.4.4 as a dependency."
    source_url: "https://raw.githubusercontent.com/ipython/ipython/9.19.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "9.19.1"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official ipython package manifest lists jedi>=0.18.2 as a dependency."
    source_url: "https://raw.githubusercontent.com/ipython/ipython/9.19.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "9.19.1"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official ipython package manifest lists pexpect>4.6 as a dependency."
    source_url: "https://raw.githubusercontent.com/ipython/ipython/9.19.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "9.19.1"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official ipython package manifest lists prompt_toolkit>=3.0.41,<3.1.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/ipython/ipython/9.19.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "9.19.1"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official ipython package manifest lists psutil>=7 as a dependency."
    source_url: "https://raw.githubusercontent.com/ipython/ipython/9.19.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "9.19.1"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official ipython package manifest lists pygments>=2.14.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/ipython/ipython/9.19.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "9.19.1"
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official ipython package manifest lists traitlets>=5.13.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/ipython/ipython/9.19.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "9.19.1"
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official ipython package manifest lists setuptools>=80.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/ipython/ipython/9.19.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "9.19.1"
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official ipython package manifest lists sphinx>=8.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/ipython/ipython/9.19.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "9.19.1"
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official ipython package manifest lists pytest>=7.0.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/ipython/ipython/9.19.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "9.19.1"
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official ipython package manifest lists pytest-asyncio>=1.0.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/ipython/ipython/9.19.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "9.19.1"
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official ipython package manifest lists packaging>=23.0.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/ipython/ipython/9.19.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "9.19.1"
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official ipython package manifest lists numpy>=2.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/ipython/ipython/9.19.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "9.19.1"
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official ipython package manifest lists pandas>2.1 as a dependency."
    source_url: "https://raw.githubusercontent.com/ipython/ipython/9.19.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "9.19.1"
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official ipython package manifest lists trio>=0.22.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/ipython/ipython/9.19.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "9.19.1"
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official ipython package manifest lists matplotlib>3.9 as a dependency."
    source_url: "https://raw.githubusercontent.com/ipython/ipython/9.19.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "9.19.1"
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official ipython package manifest lists argcomplete>=3.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/ipython/ipython/9.19.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "9.19.1"
    observed_at: "2026-12-15"
  - id: ev-022
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/ipython/ipython). README for ipython/ipython describes “IPython: Productive Interactive Computing.”; install tokens seen: pip.'
    source_url: https://github.com/ipython/ipython
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-023"
    claim: "Official ipython/ipython releases page lists ipython releases with their publication dates."
    source_url: "https://github.com/ipython/ipython/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: The IPython Development Team
  type: unknown
spec:
  interface: cli
  install_methods:
    - pip
  primary_workflows:
    - interactive_python_repl
    - notebook_kernel
  config_files: []
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# ipython

## Overview
IPython: Productive Interactive Computing.

## When to use
- You are working on a pypi project and need: IPython: Productive Interactive Computing.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install ipython
```

## Configuration and usage
See the upstream documentation at https://ipython.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 9.19.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists ipython version 9.19.1 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/ipython/json | 2026-12-12 |
| `ev-002` | Demand evidence: 121,579,704 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com). | pypistats.org/packages/ipython | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
