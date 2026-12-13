---
schema_version: "2.0.0"
id: tech:sqlmodel
record_revision: 1
kind: library
name: "SQLModel"
aliases: []
summary: "Python ORM combining SQLAlchemy and Pydantic models so one class serves as table model, API schema, and validated data object."
primary_category: data-systems
subcategory: orms-query-builders
tags: ["python", "orm", "sql", "typed", "open-source", "fastapi"]
maintainer:
  name: "FastAPI"
  type: community
  url: "https://github.com/fastapi/sqlmodel"
external_ids:
  context7_id: "/fastapi/sqlmodel"
  github_repo: fastapi/sqlmodel
links:
  official_site: "https://sqlmodel.tiangolo.com/"
  documentation: "https://sqlmodel.tiangolo.com/tutorial/"
  repository: "https://github.com/fastapi/sqlmodel"
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "SQLModel is MIT-licensed open source; databases and hosting for applications using it are operated separately."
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
  latest_stable: "0.0.50"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2021-08-24"
fit:
  use_when:
    - {statement: "FastAPI services wanting one Python class to serve as SQLAlchemy table, Pydantic validation schema, and API model.", evidence_ids: ["ev-002"]}
    - {statement: "Applications needing typed CRUD with less duplication between ORM models and request/response schemas.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need the full SQLAlchemy Core expression surface, complex mapping customization, or non-Python stacks.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Unified models reduce boilerplate in FastAPI apps, at the cost of SQLAlchemy session concepts and schema-coupling trade-offs.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:sqlalchemy, relation: works_with, status: conditional, conditions: "SQLModel builds directly on SQLAlchemy Core and ORM machinery, adding Pydantic-compatible model classes.", evidence_ids: ["ev-002"]}
  - {target_id: tech:fastapi, relation: works_with, status: conditional, conditions: "SQLModel is designed by the FastAPI author to share models between FastAPI endpoints and SQLAlchemy tables.", evidence_ids: ["ev-002"]}
  - target_id: tech:sqlalchemy
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "SQLModel runs in-process; keep database URLs and credentials in environment configuration and validate inputs at the API boundary."
lock_in:
  level: low
  notes: "MIT-licensed library on SQLAlchemy; unified schema classes may need splitting when API and table shapes diverge."
evidence:
  - {id: ev-001, claim: "SQLModel GitHub repository publishes SQLModel under the MIT License.", source_url: https://github.com/fastapi/sqlmodel, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official SQLModel documentation covers table models, sessions, queries, and FastAPI integration.", source_url: https://sqlmodel.tiangolo.com/tutorial/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms fastapi/sqlmodel latest stable version 0.0.50 (accessed 2026-12-12).","source_url":"https://github.com/fastapi/sqlmodel/releases/tag/0.0.50","source_tier":"tier2_registry_advisory","version_scope":"0.0.50","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:sqlmodel: versions.tracked_majors (source: https://pypi.org/pypi/sqlmodel/json).'
    source_url: https://pypi.org/pypi/sqlmodel/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:sqlalchemy for tech:sqlmodel: PyPI requires_dist of sqlmodel@0.0.50: SQLAlchemy<2.2.0,>=2.0.14 (source: https://pypi.org/pypi/sqlmodel/json).'
    source_url: https://pypi.org/pypi/sqlmodel/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:sqlmodel: PyPI requires_dist of sqlmodel@0.0.50: pydantic>=2.11.0 (source: https://pypi.org/pypi/sqlmodel/json).'
    source_url: https://pypi.org/pypi/sqlmodel/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact SQLModel version compatibility with SQLAlchemy and Pydantic releases was not verified in this record."
spec:
  package_ecosystem: "PyPI"
  package_name: "sqlmodel"
  install_command: "pip install sqlmodel"
  module_formats: ["python package"]
---

# SQLModel

## Overview
SQLModel combines SQLAlchemy tables with Pydantic models so a single class definition can persist to a database and validate API payloads. It targets FastAPI-style services that want typed models with less duplication.

## When to use
- FastAPI services wanting one Python class to serve as SQLAlchemy table, Pydantic validation schema, and API model.
- Applications needing typed CRUD with less duplication between ORM models and request/response schemas.

## When to avoid
- You need the full SQLAlchemy Core expression surface, complex mapping customization, or non-Python stacks.

## Installation and setup
```bash
pip install sqlmodel
```

## Configuration and usage
```python
from sqlmodel import SQLModel, Field

class Order(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    status: str
    amount: float
```

## Limitations and trade-offs
- Unified models reduce boilerplate in FastAPI apps, at the cost of SQLAlchemy session concepts and schema-coupling trade-offs.
- Sharing one class for storage and API means exposure control matters: exclude sensitive columns explicitly from response models.

## Security and trust
- SQLModel runs in-process; keep database URLs and credentials in environment configuration and validate inputs at the API boundary.
- Run indexed content and local data files as trusted local data; apply the same input validation as any in-process library code.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact SQLModel version compatibility with SQLAlchemy and Pydantic releases was not verified in this record.
