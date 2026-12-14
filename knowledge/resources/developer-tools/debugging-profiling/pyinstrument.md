---
schema_version: "2.0.0"
id: "tech:pyinstrument"
record_revision: 1
kind: "developer_tool"
name: "pyinstrument"
aliases: []
summary: Pyinstrument is a Python profiler, a tool to help you optimize your code and make it faster by finding the slowest part of your program.
primary_category: "developer-tools"
subcategory: "debugging-profiling"
tags: ["open-source"]
external_ids: {pypi_package: "pyinstrument", github_repo: "joerick/pyinstrument"}
links:
  official_site: null
  documentation: https://pyinstrument.readthedocs.io/
  repository: "https://github.com/joerick/pyinstrument"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD License", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD License licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 5.1.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.1.4","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2014-06-06"},{"major":"2","status":"eol","released_at":"2017-12-15","snapshot_path":"knowledge/versions/tech-pyinstrument/2.md","migration_url":"https://pypi.org/pypi/pyinstrument/json"},{"major":"3","status":"eol","released_at":"2019-01-09","snapshot_path":"knowledge/versions/tech-pyinstrument/3.md","migration_url":"https://pypi.org/pypi/pyinstrument/json"},{"major":"4","status":"unknown","released_at":"2021-07-25"},{"major":"5","status":"current","released_at":"2024-10-11"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Call stack profiler for Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:trio
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:greenlet
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pytest-asyncio
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:ipython
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:django
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists pyinstrument version 5.1.4 under license BSD License (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/pyinstrument/json", "source_tier": "tier2_registry_advisory", "version_scope": "5.1.4", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 9,535,936 PyPI downloads last month (pypistats.org); ORM/driver territory surfaced via Context.dev web-search (pythondataengineering.net ORM roundup).", "source_url": "https://pypistats.org/packages/pyinstrument", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:pyinstrument: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/pyinstrument/json).'
    source_url: https://pypi.org/pypi/pyinstrument/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:pyinstrument: links.documentation (source: https://github.com/joerick/pyinstrument).'
    source_url: https://github.com/joerick/pyinstrument
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:pyinstrument: PyPI requires_dist of pyinstrument@5.1.4: pytest; extra == "test" (source: https://pypi.org/pypi/pyinstrument/json).'
    source_url: https://pypi.org/pypi/pyinstrument/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:trio for tech:pyinstrument: PyPI requires_dist of pyinstrument@5.1.4: trio; extra == "test" (source: https://pypi.org/pypi/pyinstrument/json).'
    source_url: https://pypi.org/pypi/pyinstrument/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:greenlet for tech:pyinstrument: PyPI requires_dist of pyinstrument@5.1.4: greenlet>=3; extra == "test" (source: https://pypi.org/pypi/pyinstrument/json).'
    source_url: https://pypi.org/pypi/pyinstrument/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pytest-asyncio for tech:pyinstrument: PyPI requires_dist of pyinstrument@5.1.4: pytest-asyncio==0.23.8; extra == "test" (source: https://pypi.org/pypi/pyinstrument/json).'
    source_url: https://pypi.org/pypi/pyinstrument/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:ipython for tech:pyinstrument: PyPI requires_dist of pyinstrument@5.1.4: ipython; extra == "test" (source: https://pypi.org/pypi/pyinstrument/json).'
    source_url: https://pypi.org/pypi/pyinstrument/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:click for tech:pyinstrument: PyPI requires_dist of pyinstrument@5.1.4: click; extra == "bin" (source: https://pypi.org/pypi/pyinstrument/json).'
    source_url: https://pypi.org/pypi/pyinstrument/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:pyinstrument: PyPI requires_dist of pyinstrument@5.1.4: sphinx==7.4.7; extra == "docs" (source: https://pypi.org/pypi/pyinstrument/json).'
    source_url: https://pypi.org/pypi/pyinstrument/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:pyinstrument: PyPI requires_dist of pyinstrument@5.1.4: numpy; extra == "examples" (source: https://pypi.org/pypi/pyinstrument/json).'
    source_url: https://pypi.org/pypi/pyinstrument/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:django for tech:pyinstrument: PyPI requires_dist of pyinstrument@5.1.4: django; extra == "examples" (source: https://pypi.org/pypi/pyinstrument/json).'
    source_url: https://pypi.org/pypi/pyinstrument/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/joerick/pyinstrument). README for joerick/pyinstrument describes “Call stack profiler for Python.” (heading: v5.1.4); install tokens seen: pip.'
    source_url: https://github.com/joerick/pyinstrument
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-015
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/pyinstrument/json). pypi releases: major 0 last published 2017-06-11; major 3 first published 2018-12-09; zero publishes since || pypi releases: major…'
    source_url: https://pypi.org/pypi/pyinstrument/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-016
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/joerick/pyinstrument). README.rst: ''Pyinstrument is a Python profiler. A profiler is a tool to help you optimize your code - make it faster.'' and ''Pyinstrument helps you…'
    source_url: https://github.com/joerick/pyinstrument
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: Joe Rickerby
  type: unknown
spec:
  interface: cli
  install_methods:
    - pip
  primary_workflows:
    - call_stack_profiling
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# pyinstrument

## Overview
Call stack profiler for Python.

## When to use
- You are working on a pypi project and need: Call stack profiler for Python.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install pyinstrument
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 5.1.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pyinstrument version 5.1.4 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/pyinstrument/json | 2026-12-12 |
| `ev-002` | Demand evidence: 9,535,936 PyPI downloads last month (pypistats.org); ORM/driver territory surfaced via Context.dev web-search (pythondataengineering.net ORM roundup). | pypistats.org/packages/pyinstrument | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
