---
schema_version: "2.0.0"
id: tech:tortoise-orm
record_revision: 1
kind: library
name: "Tortoise ORM"
aliases: []
summary: "Python async ORM inspired by Django providing models, relations, and migrations over PostgreSQL, MySQL, and SQLite for asyncio applications."
primary_category: data-systems
subcategory: orms-query-builders
tags: ["python", "orm", "sql", "open-source"]
maintainer:
  name: "Tortoise ORM contributors"
  type: community
  url: "https://github.com/tortoise/tortoise-orm"
external_ids:
  github_repo: tortoise/tortoise-orm
links:
  official_site: "https://tortoise.github.io/"
  documentation: "https://tortoise.github.io/en/latest/"
  repository: "https://github.com/tortoise/tortoise-orm"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Tortoise ORM is Apache-2.0 open source; databases and application hosting are operated separately."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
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
  latest_stable: "1.1.9"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2018-03-29"
    - major: '1'
      status: current
      released_at: "2026-02-08"
fit:
  use_when:
    - {statement: "Asyncio Python services wanting Django-style models and relations without synchronous ORM calls.", evidence_ids: ["ev-002"]}
    - {statement: "FastAPI and aiohttp applications needing async CRUD with migrations over supported SQL databases.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need synchronous Django admin integration, broad database coverage beyond supported backends, or a mature ecosystem like SQLAlchemy.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Django-like async models are productive, at the cost of a smaller ecosystem and backend-specific quirks.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:sqlalchemy, relation: alternative_to, status: conditional, conditions: "Both map Python to SQL databases; Tortoise ORM mimics Django models for asyncio while SQLAlchemy offers Core and async ORM at broader scale.", evidence_ids: ["ev-002"]}
  - {target_id: tech:fastapi, relation: works_with, status: conditional, conditions: "Tortoise ORM is commonly paired with FastAPI async services, with schemas and routing handled by the web framework.", evidence_ids: ["ev-002"]}
  - target_id: tech:aiosqlite
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:anyio
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:tomlkit
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:ipython
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:nest-asyncio
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:uvloop
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:orjson
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:asyncpg
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:aiomysql
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:psycopg
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Tortoise ORM runs in-process with database credentials; keep connection settings in environment configuration and scope DB users."
lock_in:
  level: low
  notes: "Apache-2.0 library with explicit model definitions; backend differences remain when changing databases."
evidence:
  - {id: ev-001, claim: "Tortoise ORM GitHub repository publishes Tortoise ORM under the Apache License 2.0.", source_url: https://github.com/tortoise/tortoise-orm, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Tortoise ORM documentation covers models, querysets, relations, transactions, and migrations.", source_url: https://tortoise.github.io/en/latest/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms tortoise/tortoise-orm latest stable version 1.1.9 (accessed 2026-12-12).","source_url":"https://github.com/tortoise/tortoise-orm/releases/tag/1.1.9","source_tier":"tier2_registry_advisory","version_scope":"1.1.9","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:tortoise-orm: versions.tracked_majors (source: https://pypi.org/pypi/tortoise-orm/json).'
    source_url: https://pypi.org/pypi/tortoise-orm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:aiosqlite for tech:tortoise-orm: PyPI requires_dist of tortoise-orm@1.1.9: aiosqlite<1.0.0,>=0.16.0 (source: https://pypi.org/pypi/tortoise-orm/json).'
    source_url: https://pypi.org/pypi/tortoise-orm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:anyio for tech:tortoise-orm: PyPI requires_dist of tortoise-orm@1.1.9: anyio (source: https://pypi.org/pypi/tortoise-orm/json).'
    source_url: https://pypi.org/pypi/tortoise-orm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:tomlkit for tech:tortoise-orm: PyPI requires_dist of tortoise-orm@1.1.9: tomlkit<1.0.0,>=0.11.4; python_version < "3.11" (source: https://pypi.org/pypi/tortoise-orm/json).'
    source_url: https://pypi.org/pypi/tortoise-orm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:ipython for tech:tortoise-orm: PyPI requires_dist of tortoise-orm@1.1.9: ipython; extra == "ipython" (source: https://pypi.org/pypi/tortoise-orm/json).'
    source_url: https://pypi.org/pypi/tortoise-orm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:nest-asyncio for tech:tortoise-orm: PyPI requires_dist of tortoise-orm@1.1.9: nest-asyncio>=1.6.0; extra == "ipython" (source: https://pypi.org/pypi/tortoise-orm/json).'
    source_url: https://pypi.org/pypi/tortoise-orm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:uvloop for tech:tortoise-orm: PyPI requires_dist of tortoise-orm: uvloop (source: https://pypi.org/pypi/tortoise-orm/json).'
    source_url: https://pypi.org/pypi/tortoise-orm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:orjson for tech:tortoise-orm: PyPI requires_dist of tortoise-orm@1.1.9: orjson; extra == "accel" (source: https://pypi.org/pypi/tortoise-orm/json).'
    source_url: https://pypi.org/pypi/tortoise-orm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:asyncpg for tech:tortoise-orm: PyPI requires_dist of tortoise-orm@1.1.9: asyncpg; extra == "asyncpg" (source: https://pypi.org/pypi/tortoise-orm/json).'
    source_url: https://pypi.org/pypi/tortoise-orm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:aiomysql for tech:tortoise-orm: PyPI requires_dist of tortoise-orm@1.1.9: aiomysql; extra == "aiomysql" (source: https://pypi.org/pypi/tortoise-orm/json).'
    source_url: https://pypi.org/pypi/tortoise-orm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:psycopg for tech:tortoise-orm: PyPI requires_dist of tortoise-orm@1.1.9: psycopg[binary,pool]<4.0.0,>=3.0.12; extra == "psycopg" (source: https://pypi.org/pypi/tortoise-orm/json).'
    source_url: https://pypi.org/pypi/tortoise-orm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact Tortoise ORM backend compatibility and aerich migration behaviour per version were not verified in this record."
spec:
  package_ecosystem: "PyPI"
  package_name: "tortoise-orm"
  install_command: "pip install tortoise-orm"
  module_formats: ["python package"]
---

# Tortoise ORM

## Overview
Tortoise ORM is an asyncio ORM for Python modelled on Django's ORM: declarative models, relations, querysets, and migrations via Aerich. It targets async web services that want familiar model ergonomics over PostgreSQL, MySQL, or SQLite.

## When to use
- Asyncio Python services wanting Django-style models and relations without synchronous ORM calls.
- FastAPI and aiohttp applications needing async CRUD with migrations over supported SQL databases.

## When to avoid
- You need synchronous Django admin integration, broad database coverage beyond supported backends, or a mature ecosystem like SQLAlchemy.

## Installation and setup
```bash
pip install tortoise-orm
```

## Configuration and usage
```python
from tortoise import fields
from tortoise.models import Model

class Order(Model):
    id = fields.IntField(pk=True)
    status = fields.CharField(max_length=32)
    amount = fields.DecimalField(max_digits=18, decimal_places=2)
```

## Limitations and trade-offs
- Django-like async models are productive, at the cost of a smaller ecosystem and backend-specific quirks.
- Async ORM semantics differ from sync SQLAlchemy sessions; lazy by default relations require explicit prefetching discipline.

## Security and trust
- Tortoise ORM runs in-process with database credentials; keep connection settings in environment configuration and scope DB users.
- Run indexed content and local data files as trusted local data; apply the same input validation as any in-process library code.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact Tortoise ORM backend compatibility and aerich migration behaviour per version were not verified in this record.
