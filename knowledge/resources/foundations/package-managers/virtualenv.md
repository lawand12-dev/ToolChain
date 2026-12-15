---
schema_version: "2.0.0"
id: "tech:virtualenv"
record_revision: 2
kind: "developer_tool"
name: "virtualenv"
aliases: []
summary: virtualenv is a tool to create isolated Python environments; since Python 3.3 a subset of it is integrated into the standard library under the venv module.
primary_category: "foundations"
subcategory: "package-managers"
tags: ["open-source"]
external_ids: {"pypi_package":"virtualenv","github_repo":"pypa/virtualenv"}
links:
  official_site: "https://virtualenv.pypa.io"
  documentation: "https://github.com/pypa/virtualenv/blob/HEAD/README.md"
  repository: "https://github.com/pypa/virtualenv"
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
  note: "Listed on the PyPI registry at version 21.17.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"21.17.4","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2007-09-14"},{"major":"1","status":"eol","released_at":"2008-01-08","snapshot_path":"knowledge/versions/tech-virtualenv/1.md","migration_url":"https://pypi.org/pypi/virtualenv/json"},{"major":"12","status":"eol","released_at":"2014-12-22","snapshot_path":"knowledge/versions/tech-virtualenv/12.md","migration_url":"https://pypi.org/pypi/virtualenv/json"},{"major":"13","status":"eol","released_at":"2015-05-22","snapshot_path":"knowledge/versions/tech-virtualenv/13.md","migration_url":"https://pypi.org/pypi/virtualenv/json"},{"major":"14","status":"eol","released_at":"2016-01-20","snapshot_path":"knowledge/versions/tech-virtualenv/14.md","migration_url":"https://pypi.org/pypi/virtualenv/json"},{"major":"15","status":"eol","released_at":"2016-03-06","snapshot_path":"knowledge/versions/tech-virtualenv/15.md","migration_url":"https://pypi.org/pypi/virtualenv/json"},{"major":"16","status":"eol","released_at":"2018-05-16","snapshot_path":"knowledge/versions/tech-virtualenv/16.md","migration_url":"https://pypi.org/pypi/virtualenv/json"},{"major":"20","status":"unknown","released_at":"2020-02-10"},{"major":"21","status":"current","released_at":"2026-02-25"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Virtual Python Environment builder."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:distlib
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:filelock
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:packaging
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:platformdirs
    relation: requires
    status: verified
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official pypa/virtualenv LICENSE file states MIT license terms for virtualenv.", source_url: "https://github.com/pypa/virtualenv/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official pypa/virtualenv README presents virtualenv: virtualenv is a tool to create isolated Python environments; since Python 3.3 a subset of it is integrated into the standard library under the venv module.", source_url: "https://github.com/pypa/virtualenv/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official pypa/virtualenv releases page publishes the release history used for tracked majors of virtualenv."
    source_url: "https://github.com/pypa/virtualenv/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official pypa/virtualenv repository presents virtualenv under the pypa account."
    source_url: "https://github.com/pypa/virtualenv"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official pypa/virtualenv pyproject.toml lists distlib among the dependencies of virtualenv."
    source_url: "https://github.com/pypa/virtualenv/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official pypa/virtualenv pyproject.toml lists filelock among the dependencies of virtualenv."
    source_url: "https://github.com/pypa/virtualenv/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official pypa/virtualenv pyproject.toml lists packaging among the dependencies of virtualenv."
    source_url: "https://github.com/pypa/virtualenv/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official pypa/virtualenv pyproject.toml lists platformdirs among the dependencies of virtualenv."
    source_url: "https://github.com/pypa/virtualenv/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-009
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/pypa/virtualenv). README for pypa/virtualenv describes “Virtual Python Environment builder.” (heading: virtualenv); install tokens seen: pip.'
    source_url: https://github.com/pypa/virtualenv
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-010"
    claim: "Official pypa/virtualenv releases page lists published releases and their dates for virtualenv."
    source_url: "https://github.com/pypa/virtualenv/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-011
    claim: 'Staging draft evidence: summary enriched from official page (source: https://virtualenv.pypa.io/en/latest/). Official site: ''`virtualenv` is a tool to create isolated Python environments. Since Python 3.3, a subset of it has been integrated into the standar…'
    source_url: https://virtualenv.pypa.io/en/latest/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-012"
    claim: "Official pypa/virtualenv repository is the project repository for virtualenv."
    source_url: "https://github.com/pypa/virtualenv"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: pypa
  type: company
  url: https://github.com/pypa
spec:
  interface: cli
  install_methods:
    - pip
  primary_workflows:
    - isolated_python_environment_creation
  config_files: []
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# virtualenv

## Overview
Virtual Python Environment builder.

## When to use
- You are working on a pypi project and need: Virtual Python Environment builder.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install virtualenv
```

## Configuration and usage
See the upstream documentation at https://virtualenv.pypa.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 21.17.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists virtualenv version 21.17.4 under license MIT (accessed 2026-12-12). | pypi.org/pypi/virtualenv/json | 2026-12-12 |
| `ev-002` | Demand evidence: 261,980,321 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/virtualenv | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
