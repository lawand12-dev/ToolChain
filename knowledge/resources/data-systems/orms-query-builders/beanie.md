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
  - {"id":"ev-003","claim":"GitHub latest release confirms roman-right/beanie latest stable version 2.2.0 (accessed 2026-12-12).","source_url":"https://github.com/roman-right/beanie/releases/tag/2.2.0","source_tier":"tier2_registry_advisory","version_scope":"2.2.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:beanie: versions.tracked_majors (source: https://pypi.org/pypi/beanie/json).'
    source_url: https://pypi.org/pypi/beanie/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:beanie: PyPI requires_dist of beanie@2.2.0: pydantic<3.0,>=2.4 (source: https://pypi.org/pypi/beanie/json).'
    source_url: https://pypi.org/pypi/beanie/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:click for tech:beanie: PyPI requires_dist of beanie@2.2.0: click>=7 (source: https://pypi.org/pypi/beanie/json).'
    source_url: https://pypi.org/pypi/beanie/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pymongo for tech:beanie: PyPI requires_dist of beanie@2.2.0: pymongo!=4.15.0,<5.0.0,>=4.11.0 (source: https://pypi.org/pypi/beanie/json).'
    source_url: https://pypi.org/pypi/beanie/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:tomli for tech:beanie: PyPI requires_dist of beanie@2.2.0: tomli<3.0.0,>=2.2.1; extra == "ci" and python_version < "3.11" (source: https://pypi.org/pypi/beanie/json).'
    source_url: https://pypi.org/pypi/beanie/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:tomli-w for tech:beanie: PyPI requires_dist of beanie@2.2.0: tomli-w<2.0.0,>=1.0.0; extra == "ci" (source: https://pypi.org/pypi/beanie/json).'
    source_url: https://pypi.org/pypi/beanie/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:beanie: PyPI requires_dist of beanie@2.2.0: requests; extra == "ci" (source: https://pypi.org/pypi/beanie/json).'
    source_url: https://pypi.org/pypi/beanie/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:pygments for tech:beanie: PyPI requires_dist of beanie@2.2.0: Pygments>=2.8.0; extra == "doc" (source: https://pypi.org/pypi/beanie/json).'
    source_url: https://pypi.org/pypi/beanie/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:markdown for tech:beanie: PyPI requires_dist of beanie@2.2.0: Markdown>=3.3; extra == "doc" (source: https://pypi.org/pypi/beanie/json).'
    source_url: https://pypi.org/pypi/beanie/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:mkdocs-material for tech:beanie: PyPI requires_dist of beanie@2.2.0: mkdocs-material>=9.0; extra == "doc" (source: https://pypi.org/pypi/beanie/json).'
    source_url: https://pypi.org/pypi/beanie/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:jinja2 for tech:beanie: PyPI requires_dist of beanie@2.2.0: jinja2>=3.0.3; extra == "doc" (source: https://pypi.org/pypi/beanie/json).'
    source_url: https://pypi.org/pypi/beanie/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:beanie: PyPI requires_dist of beanie@2.2.0: pytest>=9.0.0; extra == "test" (source: https://pypi.org/pypi/beanie/json).'
    source_url: https://pypi.org/pypi/beanie/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:pytest-asyncio for tech:beanie: PyPI requires_dist of beanie@2.2.0: pytest-asyncio>=1.3.0; extra == "test" (source: https://pypi.org/pypi/beanie/json).'
    source_url: https://pypi.org/pypi/beanie/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:beanie: PyPI requires_dist of beanie@2.2.0: pytest-cov>=7.0.0; extra == "test" (source: https://pypi.org/pypi/beanie/json).'
    source_url: https://pypi.org/pypi/beanie/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:dnspython for tech:beanie: PyPI requires_dist of beanie@2.2.0: dnspython>=2.1.0; extra == "test" (source: https://pypi.org/pypi/beanie/json).'
    source_url: https://pypi.org/pypi/beanie/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:ruff for tech:beanie: PyPI requires_dist of beanie@2.2.0: ruff==0.14.14; extra == "test" (source: https://pypi.org/pypi/beanie/json).'
    source_url: https://pypi.org/pypi/beanie/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:httpx for tech:beanie: PyPI requires_dist of beanie@2.2.0: httpx>=0.23.0; extra == "test" (source: https://pypi.org/pypi/beanie/json).'
    source_url: https://pypi.org/pypi/beanie/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:fastapi for tech:beanie: PyPI requires_dist of beanie@2.2.0: fastapi<0.130.0; extra == "test" (source: https://pypi.org/pypi/beanie/json).'
    source_url: https://pypi.org/pypi/beanie/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:pydantic-settings for tech:beanie: PyPI requires_dist of beanie@2.2.0: pydantic-settings>=2; extra == "test" (source: https://pypi.org/pypi/beanie/json).'
    source_url: https://pypi.org/pypi/beanie/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/beanie/json). pypi releases: major 0 last published 2021-04-25; major 2 first published 2025-07-20; zero publishes since'
    source_url: https://pypi.org/pypi/beanie/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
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
