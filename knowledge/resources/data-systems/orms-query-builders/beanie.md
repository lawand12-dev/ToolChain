---
schema_version: "2.0.0"
id: tech:beanie
record_revision: 1
kind: library
name: "Beanie (MongoDB ODM)"
aliases: ["Beanie"]
summary: "Asynchronous Python object-document mapper for MongoDB defining collections as Pydantic models with CRUD, relations, and migrations."
primary_category: data-systems
subcategory: orms-query-builders
tags: ["python", "orm", "nosql", "open-source", "typed"]
maintainer:
  name: "Beanie contributors"
  type: community
  url: "https://github.com/roman-right/beanie"
external_ids:
  github_repo: roman-right/beanie
links:
  official_site: "https://beanie-odm.dev"
  documentation: null
  repository: "https://github.com/roman-right/beanie"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Beanie is Apache-2.0 open source; MongoDB hosting and application infrastructure are operated separately."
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
  latest_stable: "2.2.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2021-02-23"
    - major: '1'
      status: unknown
      released_at: "2021-05-10"
    - major: '2'
      status: current
      released_at: "2025-07-20"
fit:
  use_when:
    - {statement: "Async Python services store documents in MongoDB and want Pydantic models mapped to collections.", evidence_ids: ["ev-002"]}
    - {statement: "Applications need async CRUD, document relations, and schema migrations without hand-written Motor calls.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your datastore is relational SQL, where SQLAlchemy-style mapping fits better, or you need synchronous drivers only.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Pydantic-based documents reduce boilerplate, at the cost of coupling model validation to the MongoDB data layer.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:mongodb, relation: works_with, status: conditional, conditions: "Beanie maps Python models to MongoDB collections, so a reachable MongoDB database is required at runtime.", evidence_ids: ["ev-002"]}
  - {target_id: tech:sqlalchemy, relation: alternative_to, status: conditional, conditions: "Both map Python objects to a database; Beanie targets MongoDB documents with Pydantic models while SQLAlchemy targets relational SQL.", evidence_ids: ["ev-002"]}
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Beanie runs in-process with MongoDB credentials; keep connection settings in environment configuration and scope database users per application."
lock_in:
  level: low
  notes: "Apache-2.0 library with explicit Pydantic document models; switching ODMs still requires replacing model and query code."
evidence:
  - {id: ev-001, claim: "Beanie GitHub repository publishes Beanie under the Apache License 2.0.", source_url: "https://github.com/roman-right/beanie", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Beanie documentation covers Document models, initialization, queries, relations, and migrations.", source_url: "https://beanie-odm.dev", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms roman-right/beanie latest stable version 2.2.0 (accessed 2026-12-12).","source_url":"https://github.com/roman-right/beanie/releases/tag/2.2.0","source_tier":"tier2_registry_advisory","version_scope":"2.2.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:beanie: versions.tracked_majors (source: https://pypi.org/pypi/beanie/json).'
    source_url: https://pypi.org/pypi/beanie/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Beanie v3 upgrade behaviour and migration compatibility across major versions were not verified in this record."
spec:
  package_ecosystem: "PyPI"
  package_name: "beanie"
  install_command: "pip install beanie"
  module_formats: ["python package"]
---

# Beanie (MongoDB ODM)

## Overview
Beanie is an asynchronous Python object-document mapper for MongoDB. Each collection corresponds to a Pydantic-based Document model, and Beanie provides CRUD operations, aggregation helpers, relations, and migrations on top of the async MongoDB driver.

## When to use
- Async Python services store documents in MongoDB and want Pydantic models mapped to collections.
- Applications need async CRUD, document relations, and schema migrations without hand-written Motor calls.

## When to avoid
- Your datastore is relational SQL, where SQLAlchemy-style mapping fits better, or you need synchronous drivers only.

## Installation and setup
```bash
pip install beanie
```

## Configuration and usage
```python
from beanie import Document, init_beanie
from motor.motor_asyncio import AsyncIOMotorClient
class Product(Document):
    name: str
    price: float
    class Settings:
        name = "products"
client = AsyncIOMotorClient("mongodb://localhost:27017")
await init_beanie(database=client.shop, document_models=[Product])
await Product(name="widget", price=9.99).insert()
```

## Limitations and trade-offs
- Pydantic-based documents reduce boilerplate, at the cost of coupling model validation to the MongoDB data layer.
- Major-version model changes can require explicit migrations, especially when embedding or referencing documents.

## Security and trust
- Beanie runs in-process with MongoDB credentials; keep connection settings in environment configuration and scope database users per application.
- Validate document models at application boundaries and never interpolate untrusted values into aggregation pipelines.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- The project was working on a major v3 release; check upgrade guides before crossing major versions.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Beanie v3 upgrade behaviour and migration compatibility across major versions were not verified in this record.
