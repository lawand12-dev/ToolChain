---
schema_version: "2.0.0"
id: tech:beanie
record_revision: 2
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
  documentation: "https://beanie-odm.dev/getting-started/"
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
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "2.2.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2021-02-23'
    - major: '1'
      status: unknown
      released_at: '2021-05-10'
    - major: '2'
      status: current
      released_at: '2025-07-20'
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
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pymongo
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:tomli
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:tomli-w
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pygments
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:markdown
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:mkdocs-material
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:jinja2
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:pytest-asyncio
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:dnspython
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:ruff
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:httpx
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:fastapi
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:pydantic-settings
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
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
  - {id: "ev-003", claim: "Official roman-right/beanie release 2.2.0 confirms latest stable version 2.2.0 of Beanie (MongoDB ODM).", source_url: "https://github.com/roman-right/beanie/releases/tag/2.2.0", source_tier: "tier1_official_primary", version_scope: "2.2.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official roman-right/beanie releases page publishes the Beanie (MongoDB ODM) release history, including the 2.x line."
    source_url: "https://github.com/roman-right/beanie/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official roman-right/beanie pyproject.toml lists pydantic in its dependency declarations for Beanie (MongoDB ODM)."
    source_url: "https://github.com/roman-right/beanie/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official roman-right/beanie pyproject.toml lists click in its dependency declarations for Beanie (MongoDB ODM)."
    source_url: "https://github.com/roman-right/beanie/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official roman-right/beanie pyproject.toml lists pymongo in its dependency declarations for Beanie (MongoDB ODM)."
    source_url: "https://github.com/roman-right/beanie/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official roman-right/beanie pyproject.toml lists tomli in its dependency declarations for Beanie (MongoDB ODM)."
    source_url: "https://github.com/roman-right/beanie/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official roman-right/beanie pyproject.toml lists tomli-w in its dependency declarations for Beanie (MongoDB ODM)."
    source_url: "https://github.com/roman-right/beanie/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official roman-right/beanie pyproject.toml lists requests in its dependency declarations for Beanie (MongoDB ODM)."
    source_url: "https://github.com/roman-right/beanie/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official roman-right/beanie pyproject.toml lists Pygments in its dependency declarations for Beanie (MongoDB ODM)."
    source_url: "https://github.com/roman-right/beanie/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official roman-right/beanie pyproject.toml lists Markdown in its dependency declarations for Beanie (MongoDB ODM)."
    source_url: "https://github.com/roman-right/beanie/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official roman-right/beanie pyproject.toml lists mkdocs-material in its dependency declarations for Beanie (MongoDB ODM)."
    source_url: "https://github.com/roman-right/beanie/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official roman-right/beanie pyproject.toml lists jinja2 in its dependency declarations for Beanie (MongoDB ODM)."
    source_url: "https://github.com/roman-right/beanie/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official roman-right/beanie pyproject.toml lists pytest in its dependency declarations for Beanie (MongoDB ODM)."
    source_url: "https://github.com/roman-right/beanie/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official roman-right/beanie pyproject.toml lists pytest-asyncio in its dependency declarations for Beanie (MongoDB ODM)."
    source_url: "https://github.com/roman-right/beanie/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official roman-right/beanie pyproject.toml lists pytest-cov in its dependency declarations for Beanie (MongoDB ODM)."
    source_url: "https://github.com/roman-right/beanie/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official roman-right/beanie pyproject.toml lists dnspython in its dependency declarations for Beanie (MongoDB ODM)."
    source_url: "https://github.com/roman-right/beanie/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official roman-right/beanie pyproject.toml lists ruff in its dependency declarations for Beanie (MongoDB ODM)."
    source_url: "https://github.com/roman-right/beanie/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official roman-right/beanie pyproject.toml lists httpx in its dependency declarations for Beanie (MongoDB ODM)."
    source_url: "https://github.com/roman-right/beanie/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official roman-right/beanie pyproject.toml lists fastapi in its dependency declarations for Beanie (MongoDB ODM)."
    source_url: "https://github.com/roman-right/beanie/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official roman-right/beanie pyproject.toml lists pydantic-settings in its dependency declarations for Beanie (MongoDB ODM)."
    source_url: "https://github.com/roman-right/beanie/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official roman-right/beanie releases page lists versioned Beanie (MongoDB ODM) releases across its release history."
    source_url: "https://github.com/roman-right/beanie/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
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
