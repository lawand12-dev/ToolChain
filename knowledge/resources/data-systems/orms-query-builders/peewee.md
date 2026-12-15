---
schema_version: "2.0.0"
id: tech:peewee
record_revision: 2
kind: library
name: "Peewee"
aliases: []
summary: "Small Python ORM providing models, query builder, and migrations support over SQLite, PostgreSQL, and MySQL with minimal dependencies."
primary_category: data-systems
subcategory: orms-query-builders
tags: ["python", "orm", "sql", "open-source", "embedded"]
maintainer:
  name: "Charles Leifer"
  type: individual
  url: "https://github.com/coleifer"
external_ids:
  github_repo: coleifer/peewee
links:
  official_site: "https://peewee.readthedocs.io/"
  documentation: "https://peewee.readthedocs.io/en/latest/"
  repository: "https://github.com/coleifer/peewee"
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Peewee is MIT-licensed open source; databases and hosting for applications using it are operated separately."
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
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "4.5.3"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2010-10-18'
    - major: '1'
      status: eol
      released_at: '2012-08-26'
      snapshot_path: "knowledge/versions/tech-peewee/1.md"
      migration_url: "https://pypi.org/pypi/peewee/json"
    - major: '2'
      status: eol
      released_at: '2012-10-08'
      snapshot_path: "knowledge/versions/tech-peewee/2.md"
      migration_url: "https://pypi.org/pypi/peewee/json"
    - major: '3'
      status: unknown
      released_at: '2018-01-29'
    - major: '4'
      status: current
      released_at: '2026-02-20'
fit:
  use_when:
    - {statement: "Python services and scripts needing a small ORM with explicit models and a fluent query API on SQLite, PostgreSQL, or MySQL.", evidence_ids: ["ev-002"]}
    - {statement: "Small applications and prototypes where SQLAlchemy ceremony is unnecessary but raw SQL strings are error-prone.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a full enterprise ORM ecosystem, declarative migrations at scale, or non-Python language support.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Peewee is a single-file-friendly ORM, at the cost of a smaller ecosystem and manual schema evolution discipline.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:sqlalchemy, relation: alternative_to, status: conditional, conditions: "Both map Python objects to SQL databases; Peewee is a compact model-centric ORM while SQLAlchemy provides Core and ORM layers at larger scale.", evidence_ids: ["ev-002"]}
  - {target_id: tech:sqlite, relation: works_with, status: conditional, conditions: "Peewee commonly runs on embedded SQLite for scripts and small services while also supporting PostgreSQL and MySQL.", evidence_ids: ["ev-002"]}
  - target_id: tech:pymysql
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:psycopg2-binary
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:psycopg
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:aiosqlite
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:greenlet
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:aiomysql
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:asyncpg
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Peewee runs in-process; keep database credentials in environment configuration and bind parameters through the query API."
lock_in:
  level: low
  notes: "MIT-licensed small library with explicit model classes; queries are portable between supported SQL backends."
evidence:
  - {id: ev-001, claim: "Peewee GitHub repository publishes Peewee under the MIT License.", source_url: https://github.com/coleifer/peewee, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Peewee documentation covers models, queries, transactions, and schema migrations (playhouse).", source_url: https://peewee.readthedocs.io/en/latest/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official coleifer/peewee release 4.5.3 confirms latest stable version 4.5.3.", source_url: "https://github.com/coleifer/peewee/releases/tag/4.5.3", source_tier: "tier1_official_primary", version_scope: "4.5.3", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official coleifer/peewee releases page publishes the 4.x release history used for tracked majors."
    source_url: "https://github.com/coleifer/peewee/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official coleifer/peewee pyproject.toml at tag 4.5.3 lists dependency pymysql."
    source_url: "https://github.com/coleifer/peewee/blob/4.5.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "4.5.3"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official coleifer/peewee pyproject.toml at tag 4.5.3 lists dependency psycopg2-binary."
    source_url: "https://github.com/coleifer/peewee/blob/4.5.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "4.5.3"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official coleifer/peewee pyproject.toml at tag 4.5.3 lists dependency psycopg."
    source_url: "https://github.com/coleifer/peewee/blob/4.5.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "4.5.3"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official coleifer/peewee pyproject.toml at tag 4.5.3 lists dependency aiosqlite."
    source_url: "https://github.com/coleifer/peewee/blob/4.5.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "4.5.3"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official coleifer/peewee pyproject.toml at tag 4.5.3 lists dependency greenlet."
    source_url: "https://github.com/coleifer/peewee/blob/4.5.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "4.5.3"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official coleifer/peewee pyproject.toml at tag 4.5.3 lists dependency aiomysql."
    source_url: "https://github.com/coleifer/peewee/blob/4.5.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "4.5.3"
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official coleifer/peewee pyproject.toml at tag 4.5.3 lists dependency asyncpg."
    source_url: "https://github.com/coleifer/peewee/blob/4.5.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "4.5.3"
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official coleifer/peewee releases page publishes the 4.x release history used for tracked majors."
    source_url: "https://github.com/coleifer/peewee/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact Peewee playhouse extension availability and version upgrade guidance were not verified in this record."
spec:
  package_ecosystem: "PyPI"
  package_name: "peewee"
  install_command: "pip install peewee"
  module_formats: ["python package"]
---

# Peewee

## Overview
Peewee is a small Python ORM with model classes, relations, and a chainable query builder over SQLite, PostgreSQL, and MySQL. It aims to stay out of the way for small services while keeping SQL generation and parameter binding explicit.

## When to use
- Python services and scripts needing a small ORM with explicit models and a fluent query API on SQLite, PostgreSQL, or MySQL.
- Small applications and prototypes where SQLAlchemy ceremony is unnecessary but raw SQL strings are error-prone.

## When to avoid
- You need a full enterprise ORM ecosystem, declarative migrations at scale, or non-Python language support.

## Installation and setup
```bash
pip install peewee
```

## Configuration and usage
```python
from peewee import Model, CharField, DecimalField, SqliteDatabase

db = SqliteDatabase('app.db')
class Order(Model):
    status = CharField()
    amount = DecimalField()
    class Meta:
        database = db
```

## Limitations and trade-offs
- Peewee is a single-file-friendly ORM, at the cost of a smaller ecosystem and manual schema evolution discipline.
- Peewee migrations live in playhouse helpers rather than a central migration framework; plan schema evolution explicitly for growing systems.

## Security and trust
- Peewee runs in-process; keep database credentials in environment configuration and bind parameters through the query API.
- Run indexed content and local data files as trusted local data; apply the same input validation as any in-process library code.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact Peewee playhouse extension availability and version upgrade guidance were not verified in this record.
