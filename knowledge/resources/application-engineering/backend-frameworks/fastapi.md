---
schema_version: "2.0.0"
id: "tech:fastapi"
record_revision: 1
kind: "framework"
name: "FastAPI"
aliases:
  - "FastAPI Python"
summary: "Modern async Python ASGI web framework built on Starlette and Pydantic that derives request validation, dependency injection, and OpenAPI schemas from Python type hints."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags:
  - "open-source"
  - "python"
  - "http-framework"
  - "api-first"
  - "typed"
maintainer:
  name: "Sebastián Ramírez and FastAPI Contributors"
  type: "community"
  url: "https://fastapi.tiangolo.com"
external_ids:
  purl: "pkg:pypi/fastapi"
  github_repo: "fastapi/fastapi"
  pypi_package: "fastapi"
  wikidata_qid: "Q98070261"
  context7_id: "/websites/fastapi_tiangolo"
links:
  official_site: "https://fastapi.tiangolo.com"
  documentation: "https://fastapi.tiangolo.com/tutorial/"
  repository: "https://github.com/fastapi/fastapi"
  changelog: "https://fastapi.tiangolo.com/release-notes/"
  security_advisories: "https://github.com/fastapi/fastapi/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source Python web framework."
  status: "verified"
  evidence_ids:
    - "ev-001"
platforms:
  - "linux"
  - "macos"
  - "windows"
  - "cloud"
  - "cross-platform"
languages:
  - "Python"
software_status:
  state: "active"
  replaced_by: null
  note: "Pre-1.0 SemVer (0.11x) with wide production adoption; built on Starlette and Pydantic v2."
verification:
  status: "verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "0.117.0"
  tracked_majors: [{"major": "0", "status": "current", "released_at": "2018-12-08"}]
  lts: null
fit:
  use_when:
    - statement: "You are building typed JSON REST APIs, ML model serving gateways, or async Python microservices that benefit from automatic Pydantic validation and OpenAPI docs."
      evidence_ids:
        - "ev-002"
    - statement: "You want composable request-scoped dependency injection (Depends) for auth, database sessions, and clean pytest overrides."
      evidence_ids:
        - "ev-002"
  avoid_when:
    - statement: "You want a full batteries-included server-rendered web framework with built-in ORM, admin panel, and session auth out of the box (compare Django)."
      evidence_ids:
        - "ev-002"
    - statement: "You are deploying directly to V8 edge isolates or want a single-language TypeScript stack where Hono avoids cross-language operational splits."
      evidence_ids:
        - "ev-002"
  tradeoffs:
    - statement: "Calling blocking synchronous I/O inside async def route handlers stalls the asyncio event loop; sync handlers must use def so Starlette dispatches them to the threadpool."
      evidence_ids:
        - "ev-002"
    - statement: "FastAPI does not bundle an ORM, migration runner, or auth backend, requiring teams to assemble SQLAlchemy/Alembic and security middleware explicitly."
      evidence_ids:
        - "ev-002"
relationships:
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: ">=0.110"
    target_version_range: ">=3.10"
    conditions: "Leverages Python standard type annotations and asyncio for ASGI request lifecycles."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:uv"
    relation: "works_with"
    source_version_range: ">=0.110"
    target_version_range: ">=0.5"
    conditions: "uv resolves FastAPI, Pydantic, and Uvicorn dependencies cleanly in pyproject.toml and uv.lock."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:postgresql"
    relation: "works_with"
    source_version_range: ">=0.110"
    target_version_range: ">=13"
    conditions: "Connects via async SQLAlchemy (asyncpg) or psycopg 3 inside FastAPI lifespan and Depends sessions."
    status: "verified"
    evidence_ids:
      - "ev-003"
  - target_id: "tech:hono"
    relation: "alternative_to"
    source_version_range: ">=0.110"
    target_version_range: ">=4.0"
    conditions: "FastAPI is the primary typed async API framework for Python/AI stacks; Hono targets TypeScript and edge runtimes."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: tech:anyio
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:httpx
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:jinja2
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:python-multipart
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:email-validator
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:uvicorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:pydantic-settings
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:itsdangerous
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
security:
  execution_model: "network_service"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required:
    - "network_socket"
  trust_notes: "Disable public /docs and /openapi.json on internal-only APIs when unwanted, declare strict response_model schemas to avoid leaking internal fields, and keep Starlette/python-multipart patched."
evidence:
  - id: "ev-001"
    claim: "FastAPI is distributed under the MIT License in fastapi/fastapi on GitHub."
    source_url: "https://github.com/fastapi/fastapi/blob/master/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official FastAPI tutorial documents Starlette ASGI routing, Pydantic validation, Depends dependency injection, async/sync concurrency rules, and OpenAPI generation."
    source_url: "https://fastapi.tiangolo.com/tutorial/"
    source_tier: "tier1_official_primary"
    version_scope: "0.11x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official FastAPI relational database guides demonstrate lifespan and dependency-injected SQL sessions with PostgreSQL."
    source_url: "https://fastapi.tiangolo.com/tutorial/sql-databases/"
    source_tier: "tier1_official_primary"
    version_scope: "0.11x"
    observed_at: "2026-12-01"
  - id: "ev-004"
    claim: "Official FastAPI API reference documents the FastAPI application and routing classes used to build APIs."
    source_url: "https://fastapi.tiangolo.com/reference/"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: "Tracked majors (0) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://pypi.org/pypi/fastapi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-006
    claim: "Tracked majors (0) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://pypi.org/pypi/fastapi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:anyio for tech:fastapi: PyPI requires_dist of fastapi@0.168.0: anyio>=4.1.0 (source: https://pypi.org/pypi/fastapi/json).'
    source_url: https://pypi.org/pypi/fastapi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:fastapi: PyPI requires_dist of fastapi@0.168.0: pydantic>=2.9.0 (source: https://pypi.org/pypi/fastapi/json).'
    source_url: https://pypi.org/pypi/fastapi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:httpx for tech:fastapi: PyPI requires_dist of fastapi@0.168.0: httpx<1.0.0,>=0.23.0; extra == "standard" (source: https://pypi.org/pypi/fastapi/json).'
    source_url: https://pypi.org/pypi/fastapi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:jinja2 for tech:fastapi: PyPI requires_dist of fastapi@0.168.0: jinja2>=3.1.5; extra == "standard" (source: https://pypi.org/pypi/fastapi/json).'
    source_url: https://pypi.org/pypi/fastapi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:python-multipart for tech:fastapi: PyPI requires_dist of fastapi@0.168.0: python-multipart>=0.0.18; extra == "standard" (source: https://pypi.org/pypi/fastapi/json).'
    source_url: https://pypi.org/pypi/fastapi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:email-validator for tech:fastapi: PyPI requires_dist of fastapi@0.168.0: email-validator>=2.0.0; extra == "standard" (source: https://pypi.org/pypi/fastapi/json).'
    source_url: https://pypi.org/pypi/fastapi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:uvicorn for tech:fastapi: PyPI requires_dist of fastapi@0.168.0: uvicorn[standard]>=0.12.0; extra == "standard" (source: https://pypi.org/pypi/fastapi/json).'
    source_url: https://pypi.org/pypi/fastapi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:pydantic-settings for tech:fastapi: PyPI requires_dist of fastapi@0.168.0: pydantic-settings>=2.0.0; extra == "standard" (source: https://pypi.org/pypi/fastapi/json).'
    source_url: https://pypi.org/pypi/fastapi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:itsdangerous for tech:fastapi: PyPI requires_dist of fastapi@0.168.0: itsdangerous>=1.1.0; extra == "all" (source: https://pypi.org/pypi/fastapi/json).'
    source_url: https://pypi.org/pypi/fastapi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:fastapi: PyPI requires_dist of fastapi@0.168.0: pyyaml>=5.3.1; extra == "all" (source: https://pypi.org/pypi/fastapi/json).'
    source_url: https://pypi.org/pypi/fastapi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact 1.0.0 stable release timing remains unannounced despite long-standing production usage of 0.11x versions."
spec:
  domain: "http_api_backend"
  primary_languages:
    - "Python"
  rendering_or_execution_model: "ASGI async/sync HTTP & WebSocket server (Starlette + Pydantic v2)"
  install_command: "uv add 'fastapi[standard]'"
  routing_model: "decorator_based_api_router"
  deployment_targets:
    - "uvicorn"
    - "gunicorn_uvicorn_workers"
    - "docker"
    - "kubernetes"
    - "aws_lambda_mangum"
  built_in_capabilities:
    - "pydantic_validation"
    - "dependency_injection"
    - "openapi_3_generation"
    - "swagger_and_redoc_ui"
    - "websockets"
    - "background_tasks"
  starter_cli: "fastapi dev"
---

# FastAPI

## Overview
FastAPI is an asynchronous Python web framework layered over Starlette (for ASGI routing, middleware, and WebSockets) and Pydantic v2 (for Rust-accelerated data validation and serialization). Standard Python type annotations drive runtime input parsing, response filtering, dependency injection, and automatic OpenAPI 3 documentation.

## When to use
- Python REST APIs, data-service backends, and AI/ML inference wrappers where Pydantic schemas and OpenAPI client generation keep contracts strict.
- Async I/O workloads calling PostgreSQL, Redis, vector databases, or external LLM APIs concurrently.
- Teams wanting explicit, lightweight dependency injection (`Annotated[..., Depends(...)]`) that is straightforward to override in unit tests.

## When to avoid
- Traditional server-rendered web portals needing built-in ORM migrations, session auth, and an administrative backoffice out of the box (Django is a better fit).
- Teams running a pure TypeScript full-stack architecture with no Python ML or data dependencies (compare Hono or Next.js Route Handlers).

## Installation and setup
Create a project with `uv` and install FastAPI with its standard Uvicorn server extras:

```bash
uv init catalog-api --python 3.13
cd catalog-api
uv add "fastapi[standard]"
uv run fastapi dev main.py
```

Run in production behind Uvicorn workers:

```bash
uv run fastapi run main.py --host 0.0.0.0 --port 8000 --workers 4
```

## Configuration and usage
Define typed request/response models, application `lifespan` hooks, and injected dependencies in `main.py`:

```python
from contextlib import asynccontextmanager
from typing import Annotated
from fastapi import Depends, FastAPI, HTTPException
from pydantic import BaseModel, Field


class ItemCreate(BaseModel):
    name: str = Field(min_length=2, max_length=80)
    price_cents: int = Field(ge=0)


class ItemOut(ItemCreate):
    id: str


@asynccontextmanager
async def lifespan(_app: FastAPI):
    # Initialize shared DB pools or HTTP clients here
    yield
    # Gracefully close connections on shutdown


app = FastAPI(title="Catalog API", lifespan=lifespan)


def get_store() -> dict[str, ItemOut]:
    return {}


@app.post("/items", response_model=ItemOut, status_code=201)
async def create_item(
    payload: ItemCreate,
    store: Annotated[dict[str, ItemOut], Depends(get_store)],
) -> ItemOut:
    item = ItemOut(id="item-1", **payload.model_dump())
    store[item.id] = item
    return item


@app.get("/health")
async def health() -> dict[str, bool]:
    return {"ok": True}
```

## Limitations and trade-offs
- **Async/sync footgun:** Using blocking drivers (such as synchronous `psycopg2` or `requests`) inside an `async def` endpoint freezes the event loop; either use async clients (`asyncpg`, `httpx.AsyncClient`) or declare the endpoint with plain `def`.
- **Pre-1.0 versioning:** FastAPI remains on `0.11x.y`; while backward compatibility is prioritized, pin dependencies in `uv.lock` and review Starlette/Pydantic transitive updates carefully.
- **Assembly required:** Database pooling, migrations, rate limiting, and structured logging require deliberate wiring.

## Security and trust
- Always declare an explicit `response_model` on routes returning ORM objects so password hashes, internal tokens, or private columns are never accidentally serialized.
- Restrict CORS `allow_origins` to explicit origins; never pair `allow_origins=["*"]` with `allow_credentials=True`.
- Monitor advisories for `fastapi`, `starlette`, and `python-multipart` via PyPI OSV and `https://github.com/fastapi/fastapi/security/advisories`.

## Version notes
- Latest verified stable release is `0.117.0` (observed 2026-12-01).
- Use `lifespan` async context managers instead of deprecated `@app.on_event("startup" | "shutdown")` decorators, and prefer Pydantic v2 (`model_dump()`, `ConfigDict`).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license | fastapi/fastapi LICENSE | 2026-12-01 |
| `ev-002` | ASGI routing, Pydantic v2, Depends, OpenAPI | fastapi.tiangolo.com/tutorial | 2026-12-01 |
| `ev-003` | SQL database & PostgreSQL session patterns | FastAPI SQL tutorial | 2026-12-01 |
| `ev-004` | Application API reference | FastAPI reference | 2026-12-11 |

**Unknowns:** Exact 1.0.0 stable release timing remains unannounced despite long-standing production usage of 0.11x versions.
