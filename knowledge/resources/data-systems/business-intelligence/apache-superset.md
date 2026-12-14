---
schema_version: "2.0.0"
id: "tech:apache-superset"
record_revision: 2
kind: "developer_tool"
name: "Apache Superset"
aliases: ["superset"]
summary: "Apache-2.0 open-source data-exploration and business-intelligence web application for charting and dashboards over SQL databases and warehouses, run via pip or the official Docker image."
primary_category: "data-systems"
subcategory: "business-intelligence"
tags: ["open-source", "self-hosted", "business-intelligence", "python", "sql"]
maintainer:
  name: "Apache Software Foundation"
  type: "foundation"
  url: "https://superset.apache.org"
external_ids:
  github_repo: "apache/superset"
  pypi_package: "apache-superset"
links:
  official_site: "https://superset.apache.org"
  documentation: "https://superset.apache.org/docs/intro/"
  repository: "https://github.com/apache/superset"
  changelog: "https://github.com/apache/superset/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source project is free to run on your own infrastructure; third-party hosted offerings are separate."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "browser", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Apache Software Foundation project distributed via PyPI (apache-superset) and the official Docker image."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-12"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "6.1.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2019-09-18'
    - major: '1'
      status: eol
      released_at: '2021-01-21'
      snapshot_path: "knowledge/versions/tech-apache-superset/1.md"
      migration_url: "https://pypi.org/pypi/apache-superset/json"
    - major: '2'
      status: unknown
      released_at: '2022-07-14'
    - major: '3'
      status: unknown
      released_at: '2023-09-18'
    - major: '4'
      status: unknown
      released_at: '2024-04-08'
    - major: '5'
      status: unknown
      released_at: '2025-06-23'
    - major: '6'
      status: current
      released_at: '2025-12-18'
fit:
  use_when:
    - statement: "You need SQL data exploration, charting, and dashboards over connected databases/warehouses in a self-hosted web app."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need governed code-first metrics (dbt/semantic layer) or a fully hosted BI service with no operations burden."
      evidence_ids: ["ev-002", "ev-003"]
  tradeoffs:
    - statement: "Full open-source BI control, traded against operating the app, metadata database, cache, and upgrades yourself."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:metabase"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: Both are open-source BI dashboards over SQL warehouses; Superset is Apache-governed with a deeper charting surface, Metabase targets simpler self-serve analytics.
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: tech:backoff
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:celery
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:colorama
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:croniter
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:cryptography
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:deprecation
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:flask
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:greenlet
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:gunicorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:isodate
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:jsonpath-ng
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:mako
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:markdown
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:marshmallow
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:msgpack
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:paramiko
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:pyparsing
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:python-dateutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
  - target_id: tech:python-dotenv
    relation: requires
    status: unknown
    evidence_ids: ["ev-030"]
security:
  execution_model: "network_service"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["database_credentials", "outbound_network"]
  trust_notes: "Superset connects to databases with configured credentials: use least-privilege read-only roles per database, manage secrets outside config files in version control, and review chart/database access."
evidence:
  - id: "ev-001"
    claim: "The apache/superset repository LICENSE.txt is the Apache License 2.0 text."
    source_url: "https://github.com/apache/superset/blob/master/LICENSE.txt"
    source_tier: "tier1_official_primary"
    version_scope: "master"
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official Superset docs link a Docker Compose quickstart ('Superset in 2 Minutes using Docker Compose') and the official apache/superset Docker image."
    source_url: "https://superset.apache.org/docs/intro/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "GitHub releases page latest release was 6.1.0 when accessed on 2026-12-12."
    source_url: "https://github.com/apache/superset/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.1.0"
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "PyPI registry lists apache-superset latest version 6.1.0 (accessed 2026-12-12)."
    source_url: "https://pypi.org/pypi/apache-superset/json"
    source_tier: "tier2_registry_advisory"
    version_scope: "6.1.0"
    observed_at: "2026-12-12"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:apache-superset: versions.tracked_majors (source: https://pypi.org/pypi/apache-superset/json).'
    source_url: https://pypi.org/pypi/apache-superset/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:backoff for tech:apache-superset: PyPI requires_dist of apache-superset@6.1.0: backoff>=1.8.0 (source: https://pypi.org/pypi/apache-superset/json).'
    source_url: https://pypi.org/pypi/apache-superset/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:celery for tech:apache-superset: PyPI requires_dist of apache-superset@6.1.0: celery<6.0.0,>=5.3.6 (source: https://pypi.org/pypi/apache-superset/json).'
    source_url: https://pypi.org/pypi/apache-superset/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:click for tech:apache-superset: PyPI requires_dist of apache-superset@6.1.0: click>=8.0.3 (source: https://pypi.org/pypi/apache-superset/json).'
    source_url: https://pypi.org/pypi/apache-superset/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:colorama for tech:apache-superset: PyPI requires_dist of apache-superset@6.1.0: colorama (source: https://pypi.org/pypi/apache-superset/json).'
    source_url: https://pypi.org/pypi/apache-superset/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:croniter for tech:apache-superset: PyPI requires_dist of apache-superset@6.1.0: croniter>=0.3.28 (source: https://pypi.org/pypi/apache-superset/json).'
    source_url: https://pypi.org/pypi/apache-superset/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:cryptography for tech:apache-superset: PyPI requires_dist of apache-superset@6.1.0: cryptography<47.0.0,>=42.0.4 (source: https://pypi.org/pypi/apache-superset/json).'
    source_url: https://pypi.org/pypi/apache-superset/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:deprecation for tech:apache-superset: PyPI requires_dist of apache-superset@6.1.0: deprecation<2.2.0,>=2.1.0 (source: https://pypi.org/pypi/apache-superset/json).'
    source_url: https://pypi.org/pypi/apache-superset/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:flask for tech:apache-superset: PyPI requires_dist of apache-superset@6.1.0: flask<4.0.0,>=2.2.5 (source: https://pypi.org/pypi/apache-superset/json).'
    source_url: https://pypi.org/pypi/apache-superset/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:greenlet for tech:apache-superset: PyPI requires_dist of apache-superset@6.1.0: greenlet<=3.1.1,>=3.0.3 (source: https://pypi.org/pypi/apache-superset/json).'
    source_url: https://pypi.org/pypi/apache-superset/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:gunicorn for tech:apache-superset: PyPI requires_dist of apache-superset@6.1.0: gunicorn>=22.0.0; sys_platform != "win32" (source: https://pypi.org/pypi/apache-superset/json).'
    source_url: https://pypi.org/pypi/apache-superset/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:isodate for tech:apache-superset: PyPI requires_dist of apache-superset@6.1.0: isodate (source: https://pypi.org/pypi/apache-superset/json).'
    source_url: https://pypi.org/pypi/apache-superset/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:jsonpath-ng for tech:apache-superset: PyPI requires_dist of apache-superset@6.1.0: jsonpath-ng<2,>=1.6.1 (source: https://pypi.org/pypi/apache-superset/json).'
    source_url: https://pypi.org/pypi/apache-superset/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:mako for tech:apache-superset: PyPI requires_dist of apache-superset@6.1.0: Mako>=1.2.2 (source: https://pypi.org/pypi/apache-superset/json).'
    source_url: https://pypi.org/pypi/apache-superset/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:markdown for tech:apache-superset: PyPI requires_dist of apache-superset@6.1.0: markdown>=3.0 (source: https://pypi.org/pypi/apache-superset/json).'
    source_url: https://pypi.org/pypi/apache-superset/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:marshmallow for tech:apache-superset: PyPI requires_dist of apache-superset@6.1.0: marshmallow<4,>=3.0 (source: https://pypi.org/pypi/apache-superset/json).'
    source_url: https://pypi.org/pypi/apache-superset/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:msgpack for tech:apache-superset: PyPI requires_dist of apache-superset@6.1.0: msgpack<1.1,>=1.0.0 (source: https://pypi.org/pypi/apache-superset/json).'
    source_url: https://pypi.org/pypi/apache-superset/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:apache-superset: PyPI requires_dist of apache-superset@6.1.0: numpy<2.3,>1.23.5 (source: https://pypi.org/pypi/apache-superset/json).'
    source_url: https://pypi.org/pypi/apache-superset/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:apache-superset: PyPI requires_dist of apache-superset@6.1.0: packaging (source: https://pypi.org/pypi/apache-superset/json).'
    source_url: https://pypi.org/pypi/apache-superset/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:apache-superset: PyPI requires_dist of apache-superset@6.1.0: pandas[excel]<2.2,>=2.1.4 (source: https://pypi.org/pypi/apache-superset/json).'
    source_url: https://pypi.org/pypi/apache-superset/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:paramiko for tech:apache-superset: PyPI requires_dist of apache-superset@6.1.0: paramiko>=3.4.0 (source: https://pypi.org/pypi/apache-superset/json).'
    source_url: https://pypi.org/pypi/apache-superset/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: 'Staging draft evidence: relationship requires tech:pillow for tech:apache-superset: PyPI requires_dist of apache-superset@6.1.0: Pillow<13,>=11.0.0 (source: https://pypi.org/pypi/apache-superset/json).'
    source_url: https://pypi.org/pypi/apache-superset/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:apache-superset: PyPI requires_dist of apache-superset@6.1.0: pydantic>=2.8.0 (source: https://pypi.org/pypi/apache-superset/json).'
    source_url: https://pypi.org/pypi/apache-superset/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-028
    claim: 'Staging draft evidence: relationship requires tech:pyparsing for tech:apache-superset: PyPI requires_dist of apache-superset@6.1.0: pyparsing<4,>=3.0.6 (source: https://pypi.org/pypi/apache-superset/json).'
    source_url: https://pypi.org/pypi/apache-superset/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-029
    claim: 'Staging draft evidence: relationship requires tech:python-dateutil for tech:apache-superset: PyPI requires_dist of apache-superset@6.1.0: python-dateutil (source: https://pypi.org/pypi/apache-superset/json).'
    source_url: https://pypi.org/pypi/apache-superset/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-030
    claim: 'Staging draft evidence: relationship requires tech:python-dotenv for tech:apache-superset: PyPI requires_dist of apache-superset@6.1.0: python-dotenv (source: https://pypi.org/pypi/apache-superset/json).'
    source_url: https://pypi.org/pypi/apache-superset/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-031
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/apache-superset/json). pypi releases: major 0 last published 2021-03-01; major 2 first published 2022-07-14; zero publishes since || pypi releases: ma…'
    source_url: https://pypi.org/pypi/apache-superset/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Production sizing, HA deployment, and upgrade cadence guidance were not pinned here; follow official installation docs."
spec:
  interface: "browser"
  install_methods: ["pip install apache-superset", "official Docker image apache/superset (Docker Compose quickstart in official docs)"]
  primary_workflows: ["write ad-hoc SQL in SQL Lab", "build charts and dashboards over connected databases", "explore data and share operational dashboards"]
---

# Apache Superset

## Overview
Apache Superset is an Apache-2.0 open-source business-intelligence web application: analysts write SQL in SQL Lab, build charts, and assemble dashboards over connected SQL databases and warehouses. It is operated by your team (pip package or official Docker image) rather than consumed as a hosted service.

## When to use
- You need SQL data exploration, charting, and dashboards over connected databases/warehouses in a self-hosted web app.

## When to avoid
- You need governed code-first metrics (dbt/semantic layer) or a fully hosted BI service with no operations burden.

## Installation and setup
Follow the official Docker Compose quickstart, or install the PyPI package into a Python environment and initialise Superset per the official docs:

```bash
pip install apache-superset
# or run the official Docker image: apache/superset (see docs Docker Compose quickstart)
```

## Configuration and usage
Configure database connections and security in Superset's config, create databases with appropriate credentials, then use SQL Lab for ad-hoc queries and the chart/dashboard builders for saved views. Manage row-level security and permissions in the admin UI.

## Limitations and trade-offs
- You operate the web app, metadata database, cache, and worker processes, including upgrades between major releases.
- Governance is Superset roles/datasets, not a code-first semantic layer; metric consistency depends on curation.

## Security and trust
- Use least-privilege, preferably read-only, database credentials per connected database.
- Keep Superset secrets (secret key, database URIs) out of version control and review chart/data access regularly.

## Version notes
- Latest stable pinned here at `6.1.0`, seen on both the GitHub releases page and PyPI (accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | apache/superset LICENSE.txt is the Apache License 2.0 text. | github.com | 2026-12-12 |
| `ev-002` | Official docs link the Docker Compose quickstart and official Docker image. | superset.apache.org | 2026-12-12 |
| `ev-003` | GitHub releases latest was 6.1.0 when accessed. | github.com | 2026-12-12 |
| `ev-004` | PyPI lists apache-superset latest version 6.1.0. | pypi.org | 2026-12-12 |

**Unknowns:** Production sizing, HA deployment, and upgrade cadence guidance were not pinned here; follow official installation docs.
