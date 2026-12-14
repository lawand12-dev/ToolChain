---
schema_version: "2.0.0"
id: tech:meltano
record_revision: 1
kind: developer_tool
name: "Meltano"
summary: "Python data integration CLI that orchestrates Singer taps and targets to extract, load, and schedule ELT pipelines from declarative project files."
primary_category: data-systems
subcategory: data-integration
tags: ["python", "cli-first", "open-source", "extensible", "workflows", "yaml"]
maintainer:
  name: "Meltano"
  type: company
  url: "https://meltano.com"
external_ids:
  github_repo: meltano/meltano
links:
  official_site: "https://meltano.com"
  documentation: "https://docs.meltano.com"
  repository: "https://github.com/meltano/meltano"
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Meltano CLI is MIT open source; any hosted offerings and their pricing were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "4.4.1"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2022-05-30'
    - major: '2'
      status: eol
      released_at: '2022-06-08'
      snapshot_path: "knowledge/versions/tech-meltano/2.md"
      migration_url: "https://api.github.com/repos/meltano/meltano/releases?per_page=100&page=1"
    - major: '3'
      status: unknown
      released_at: '2023-09-05'
    - major: '4'
      status: current
      released_at: '2025-10-23'
fit:
  use_when:
    - {statement: "Your team wants Singer ELT pipelines declared in version-controlled YAML and run from a CLI or CI job.", evidence_ids: ["ev-002"]}
    - {statement: "You want one project file to pin extractors, loaders, models, schedules, and environments together.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want a fully managed hosted ELT service and do not want to operate pipeline infrastructure.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Meltano orchestrates taps and targets, so extraction quality still depends on the chosen Singer tap and target.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:python, relation: requires, status: conditional, conditions: "Meltano is a Python CLI installed from PyPI and run inside Python project environments.", evidence_ids: ["ev-002"]}
  - {target_id: tech:dbt, relation: works_with, status: conditional, conditions: "Meltano pipelines can run dbt models after extraction and loading within the same declared project.", evidence_ids: ["ev-002"]}
  - {target_id: tech:postgresql, relation: works_with, status: conditional, conditions: "PostgreSQL sources and targets are commonly paired through Meltano Singer plugins.", evidence_ids: ["ev-002"]}
security:
  execution_model: local_code
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["network_socket", "workspace_read_write", "database_credentials"]
  trust_notes: "Meltano executes tap and loader code with your credentials; pin plugin versions, keep secrets in environment variables, and review lockfiles."
lock_in:
  level: low
  notes: "MIT CLI over standard Singer taps; project YAML is portable version-controlled configuration."
evidence:
  - {id: ev-001, claim: "Meltano GitHub repository publishes Meltano under the MIT License.", source_url: "https://github.com/meltano/meltano", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Meltano documentation describes declarative ELT pipelines built on Singer extractors and loaders.", source_url: "https://docs.meltano.com", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms meltano/meltano latest stable version 4.4.1 (accessed 2026-12-12).","source_url":"https://github.com/meltano/meltano/releases/tag/v4.4.1","source_tier":"tier2_registry_advisory","version_scope":"4.4.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:meltano: versions.tracked_majors (source: https://github.com/meltano/meltano/releases).'
    source_url: https://github.com/meltano/meltano/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/meltano/meltano/releases?per_page=100&page=1). github releases meltano/meltano: major 1 last tag v1.105.0 published 2022-05-30; major 3 first t…'
    source_url: https://api.github.com/repos/meltano/meltano/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Hosted Meltano offerings and pricing were not verified in this record."
  - "Singer plugin catalog coverage and per-plugin maintenance status were not verified in this record."
spec:
  interface: "cli"
  install_methods: ["pip (PyPI)", "Docker"]
  primary_workflows: ["Declare extractors and loaders in meltano.yml", "Run ELT pipelines from the CLI", "Schedule pipeline runs in CI or a runner"]
  ci_integration: true
---

# Meltano

## Overview
Meltano is a Python CLI for building ELT pipelines from a declarative `meltano.yml` project file. It installs and orchestrates Singer extractors (taps), loaders (targets), and dbt models, then runs them locally or in CI.

## When to use
- Your team wants Singer ELT pipelines declared in version-controlled YAML and run from a CLI or CI job.
- You want one project file to pin extractors, loaders, models, schedules, and environments together.

## When to avoid
- You want a fully managed hosted ELT service and do not want to operate pipeline infrastructure.

## Installation and setup
```bash
pip install meltano
meltano --version
```

## Configuration and usage
Plugins are declared in `meltano.yml`, then executed as one pipeline:
```yaml
plugins:
  extractors:
    - name: tap-postgres
  loaders:
    - name: target-postgres
```
```bash
meltano run tap-postgres target-postgres
```

## Limitations and trade-offs
- Meltano orchestrates taps and targets, so extraction quality still depends on the chosen Singer tap and target.
- Tap maintenance varies across the Singer ecosystem; pin and test plugin versions like application dependencies.
- Legacy `meltano elt` invocations differ from the current `meltano run` style; check your pinned version docs.

## Security and trust
- Meltano executes tap and loader code with your credentials; pin plugin versions, keep secrets in environment variables, and review lockfiles.
- Scope database users per pipeline and avoid committing `.env` files with source credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official docs | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Hosted Meltano offerings and pricing were not verified in this record. Singer plugin catalog coverage and per-plugin maintenance status were not verified in this record.
