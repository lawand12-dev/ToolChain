---
schema_version: "2.0.0"
id: "tech:virtualenv"
record_revision: 1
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
  documentation: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
  - {"id": "ev-001", "claim": "PyPI registry lists virtualenv version 21.17.4 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/virtualenv/json", "source_tier": "tier2_registry_advisory", "version_scope": "21.17.4", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 261,980,321 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/virtualenv", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:virtualenv: versions.tracked_majors (source: https://pypi.org/pypi/virtualenv/json).'
    source_url: https://pypi.org/pypi/virtualenv/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:virtualenv: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/pypa).'
    source_url: https://github.com/pypa
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:distlib for tech:virtualenv: PyPI requires_dist of virtualenv@21.17.5: distlib<1,>=0.4.3 (source: https://pypi.org/pypi/virtualenv/json).'
    source_url: https://pypi.org/pypi/virtualenv/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:filelock for tech:virtualenv: PyPI requires_dist of virtualenv@21.17.5: filelock<5,>=3.24.2 (source: https://pypi.org/pypi/virtualenv/json).'
    source_url: https://pypi.org/pypi/virtualenv/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:virtualenv: PyPI requires_dist of virtualenv@21.17.5: packaging>=26.3 (source: https://pypi.org/pypi/virtualenv/json).'
    source_url: https://pypi.org/pypi/virtualenv/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:platformdirs for tech:virtualenv: PyPI requires_dist of virtualenv@21.17.5: platformdirs<5,>=4.4 (source: https://pypi.org/pypi/virtualenv/json).'
    source_url: https://pypi.org/pypi/virtualenv/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/pypa/virtualenv). README for pypa/virtualenv describes “Virtual Python Environment builder.” (heading: virtualenv); install tokens seen: pip.'
    source_url: https://github.com/pypa/virtualenv
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-010
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/virtualenv/json). pypi releases: major 0 last published 2007-11-10; major 12 first published 2014-12-22; zero publishes since || pypi releases: major…'
    source_url: https://pypi.org/pypi/virtualenv/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-011
    claim: 'Staging draft evidence: summary enriched from official page (source: https://virtualenv.pypa.io/en/latest/). Official site: ''`virtualenv` is a tool to create isolated Python environments. Since Python 3.3, a subset of it has been integrated into the standar…'
    source_url: https://virtualenv.pypa.io/en/latest/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-012
    claim: 'Staging draft evidence: dead repository link replaced with registry-evidenced successor (source: https://pypi.org/pypi/virtualenv/json). (c) PyPI GET https://pypi.org/pypi/virtualenv/json: info.project_urls[''Homepage'']=''https://github.com/pypa/virtualenv'' i…'
    source_url: https://pypi.org/pypi/virtualenv/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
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
