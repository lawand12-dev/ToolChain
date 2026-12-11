---
schema_version: "2.0.0"
id: "resource:full-stack-fastapi-template"
record_revision: 1
kind: "engineering_resource"
name: "Full Stack FastAPI Template"
aliases: ["full-stack-fastapi-template", "fsa-template"]
summary: "Tiangolo's maintained full-stack starter wiring a FastAPI/PostgreSQL backend with a React/TypeScript frontend via Docker Compose."
primary_category: "engineering-resources"
subcategory: "starter-templates"
tags: ["open-source", "starter-template", "fastapi", "python", "react", "postgresql", "containers"]
maintainer:
  name: "Sebastián Ramírez (FastAPI team)"
  type: "individual"
  url: "https://github.com/fastapi/full-stack-fastapi-template"
external_ids:
  github_repo: "fastapi/full-stack-fastapi-template"
  context7_id: "/fastapi/full-stack-fastapi-template"
links:
  official_site: null
  documentation: "https://github.com/fastapi/full-stack-fastapi-template/blob/master/README.md"
  repository: "https://github.com/fastapi/full-stack-fastapi-template"
  changelog: "https://github.com/fastapi/full-stack-fastapi-template/releases"
  security_advisories: "https://github.com/fastapi/full-stack-fastapi-template/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source starter template maintained by the FastAPI author."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Python", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained template; 0.12.0 verified on 2026-12-11. Repository moved from tiangolo/full-stack-fastapi-template to fastapi/full-stack-fastapi-template."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 120
versions:
  scheme: "semver"
  latest_stable: "0.12.0"
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You want a working FastAPI backend plus React frontend with PostgreSQL, JWT auth, and Docker Compose out of the box."
      evidence_ids: ["ev-002"]
    - statement: "You are prototyping a Python API product and want the FastAPI author's conventions for settings, migrations, and tests."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You only need a backend API without a bundled frontend/admin UI."
      evidence_ids: ["ev-002"]
    - statement: "You cannot run Docker Compose locally or in CI for the full stack."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Coherent, production-shaped Python+React monorepo traded against adopting its layout, settings, and migration toolchain wholesale."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:fastapi"
    relation: "requires"
    source_version_range: ">=0.12"
    target_version_range: null
    conditions: "The template's backend is a FastAPI application with SQLModel/SQLAlchemy and PostgreSQL."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:postgresql"
    relation: "works_with"
    source_version_range: ">=0.12"
    target_version_range: null
    conditions: "PostgreSQL runs as a Compose service and is the default application database."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:docker"
    relation: "requires"
    source_version_range: ">=0.12"
    target_version_range: null
    conditions: "Docker Compose defines local development services for backend, frontend, and database."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["docker_daemon", "filesystem_write"]
  trust_notes: "Template ships development secrets in .env examples; rotate every secret (JWT, Postgres, superuser) before any shared deployment."
evidence:
  - id: "ev-001"
    claim: "Full Stack FastAPI Template 0.12.0 is released on GitHub (fastapi/full-stack-fastapi-template) under the MIT License."
    source_url: "https://github.com/fastapi/full-stack-fastapi-template/releases/tag/0.12.0"
    source_tier: "tier1_official_primary"
    version_scope: "0.12.0"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official template README documents the FastAPI backend, React frontend, PostgreSQL, JWT auth, Docker Compose workflow, and configuration via .env."
    source_url: "https://github.com/fastapi/full-stack-fastapi-template/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official changelog or releases page for Full Stack FastAPI Template lists versioned releases and changes."
    source_url: "https://github.com/fastapi/full-stack-fastapi-template/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.12.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official site for Full Stack FastAPI Template describes the product, its features, and intended use."
    source_url: "https://github.com/fastapi/full-stack-fastapi-template"
    source_tier: "tier1_official_primary"
    version_scope: "0.12.x"
    observed_at: "2026-12-11"
unknowns:
  - "Exact pinned dependency versions inside a template release should be checked in backend/pyproject.toml and frontend/package.json at clone time."
spec:
  resource_subtype: "starter_template"
  format: "Docker Compose full-stack monorepo (FastAPI backend + React frontend + PostgreSQL)"
  intended_audience: "Python/FastAPI product engineers, API startups"
  included_stack_ids: ["tech:fastapi", "tech:postgresql", "tech:docker", "tech:react"]
  spec_version: "0.12.0"
  standard_body: "FastAPI project (Tiangolo)"
  last_major_update: null
---

# Full Stack FastAPI Template

## Overview
The Full Stack FastAPI Template is Sebastián Ramírez's (Tiangolo) maintained starter: a FastAPI + SQLModel/SQLAlchemy + PostgreSQL backend with JWT auth, an admin/superuser flow, Alembic migrations, and a bundled React + TypeScript frontend, all orchestrated by Docker Compose. It encodes the conventions the FastAPI documentation teaches, in a runnable monorepo.

## When to use
- Starting a Python API product that needs auth, database, migrations, and a frontend shell immediately.
- Learning production-shaped FastAPI project layout from the framework author's own template.
- Prototyping where Docker Compose is acceptable locally and in CI.

## When to avoid
- Backend-only projects that do not want the bundled frontend.
- Environments without Docker, where services must be run natively.

## Installation and setup

```bash
git clone --depth 1 https://github.com/fastapi/full-stack-fastapi-template.git my-app
cd my-app
cp .env.example .env   # then rotate every secret value
docker compose up --build
```

Pin the release you adopt (this record: `0.12.0`) rather than tracking an unpinned moving HEAD in production forks.

## Configuration and usage
Configuration is environment-driven via `.env` (database credentials, JWT secret, first superuser). Backend checks run inside the Compose stack:

```bash
docker compose exec backend python -m pytest tests/   # backend tests
docker compose exec backend alembic upgrade head       # migrations
curl http://localhost:8000/api/v1/openapi.json         # API schema/docs surface
```

Frontend development follows the `frontend/` package scripts (Vite + React + TypeScript).

## Limitations and trade-offs
- Opinionated monorepo layout: diverging later means restructuring services.
- Compose-first workflow assumes Docker everywhere.
- Pre-1.0 template releases can adjust structure; pin and diff upgrades deliberately.

## Security and trust
- Rotate all default secrets in `.env` before exposing the stack anywhere.
- The template's JWT/superuser flow is a starting point, not a complete identity system (add rate limits, password policy, MFA as needed).
- Audit generated dependencies and lockfiles on first commit.

## Version notes
- `0.12.0` is the latest verified stable release as of 2026-12-11.
- The repository moved from `tiangolo/full-stack-fastapi-template` to `fastapi/full-stack-fastapi-template`; old GitHub links redirect.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `0.12.0`, MIT licence, repo move | GitHub releases | 2026-12-11 |
| `ev-002` | FastAPI/PostgreSQL/React Compose stack, .env config | Official README | 2026-12-11 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Exact internal dependency pins should be checked at clone time in the release tag.
