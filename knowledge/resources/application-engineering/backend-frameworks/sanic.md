---
schema_version: "2.0.0"
id: "tech:sanic"
record_revision: 1
kind: "framework"
name: "Sanic"
aliases: ["Sanic Python", "Sanic Framework"]
summary: "Python async web framework built on asyncio with async handlers, routing, and middleware for fast HTTP APIs and microservices."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "python", "http-framework", "api-first", "performance"]
maintainer: {name: "Sanic Community", type: "community", url: "https://sanic.dev"}
external_ids: {github_repo: "sanic-org/sanic"}
links: {official_site: "https://sanic.dev", documentation: "https://sanic.dev/en/guide/", repository: "https://github.com/sanic-org/sanic", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Repository was not archived and showed recent pushes at observation, but release cadence/numbering looked irregular; verify current release health before adopting."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "25.12.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2016-11-29'
    - major: '18'
      status: eol
      released_at: '2018-12-27'
      snapshot_path: "knowledge/versions/tech-sanic/18.md"
      migration_url: "https://api.github.com/repos/sanic-org/sanic/releases?per_page=100&page=1"
    - major: '19'
      status: eol
      released_at: '2019-03-17'
      snapshot_path: "knowledge/versions/tech-sanic/19.md"
      migration_url: "https://api.github.com/repos/sanic-org/sanic/releases?per_page=100&page=1"
    - major: '20'
      status: eol
      released_at: '2020-05-14'
      snapshot_path: "knowledge/versions/tech-sanic/20.md"
      migration_url: "https://api.github.com/repos/sanic-org/sanic/releases?per_page=100&page=1"
    - major: '21'
      status: eol
      released_at: '2021-03-21'
      snapshot_path: "knowledge/versions/tech-sanic/21.md"
      migration_url: "https://api.github.com/repos/sanic-org/sanic/releases?per_page=100&page=1"
    - major: '22'
      status: eol
      released_at: '2022-03-31'
      snapshot_path: "knowledge/versions/tech-sanic/22.md"
      migration_url: "https://api.github.com/repos/sanic-org/sanic/releases?per_page=100&page=1"
    - major: '23'
      status: unknown
      released_at: '2023-03-26'
    - major: '24'
      status: unknown
      released_at: '2024-06-30'
    - major: '25'
      status: current
      released_at: '2025-03-31'
fit:
  use_when:
    - {statement: "You build a Python async HTTP API/microservice and want decorator routing, middleware, and async handlers with low ceremony.", evidence_ids: ["ev-002"]}
    - {statement: "You value Sanic's speed-oriented asyncio design and extension ecosystem for a focused service.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a batteries-included framework (ORM/admin/auth schemas) or the ASGI ecosystem centred on Starlette/FastAPI.", evidence_ids: ["ev-002"]}
    - {statement: "You cannot verify current maintenance/release health for your deployment window (see Unknowns).", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Sanic offers a fast, decorator-driven async API surface, traded against a smaller ecosystem and release-cadence risk the adopter must check.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:python", relation: "requires", status: "verified", conditions: "Sanic applications are Python asyncio applications installed from PyPI.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:flask", relation: "alternative_to", status: "conditional", conditions: "Flask is the synchronous WSGI minimal framework in Python; Sanic is the async counterpart.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:fastapi", relation: "alternative_to", status: "conditional", conditions: "FastAPI is an ASGI API framework with schema validation; Sanic is a decorator-driven asyncio framework instead.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Validate all request data (Sanic imposes no schemas), deploy behind a production server/workers deliberately, and keep Sanic and dependencies patched."
evidence:
  - {id: "ev-001", claim: "Sanic is distributed under the MIT License in the sanic-org/sanic repository LICENSE (Copyright Sanic Community).", source_url: "https://github.com/sanic-org/sanic/blob/main/LICENSE", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Sanic site/docs present Sanic for building fast Python web applications/APIs with async handlers, routing, and middleware on asyncio.", source_url: "https://sanic.dev/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms sanic-org/sanic latest stable version 25.12.1 (accessed 2026-12-12).","source_url":"https://github.com/sanic-org/sanic/releases/tag/v25.12.1","source_tier":"tier2_registry_advisory","version_scope":"25.12.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:sanic: versions.tracked_majors (source: https://github.com/sanic-org/sanic/releases).'
    source_url: https://github.com/sanic-org/sanic/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/sanic-org/sanic/releases?per_page=100&page=1). github releases sanic-org/sanic: major 0 last tag 0.8.0 published 2018-08-17; major 20 first tag…'
    source_url: https://api.github.com/repos/sanic-org/sanic/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable Sanic version and release cadence were not pinned in this revision; GitHub releases showed irregular numbering/dates, so verify the current release and maintenance health before adopting."
  - "Exact Python/asyncio runtime pairing for the adopted Sanic release was not pinned in this revision."
spec:
  domain: "http_api_async"
  primary_languages: ["Python"]
  rendering_or_execution_model: "asyncio async request-response with decorator routing and middleware"
  install_command: "python -m pip install sanic"
  routing_model: "decorator_based_routing"
  deployment_targets: ["docker", "cloud", "linux", "macos"]
  built_in_capabilities: ["routing", "middleware", "websockets", "background_tasks", "static_files"]
  starter_cli: "sanic main:app (see body)"
---

# Sanic
## Overview
Sanic is a Python web framework for building fast HTTP APIs and microservices on asyncio.
It provides decorator-based async handlers, routing, and middleware with low ceremony, in the spirit of Flask but async-first.
Maintenance note: the repository was not archived and showed recent pushes at observation (2026-12-11), but release numbering/cadence in GitHub releases looked irregular — verify current release health before adopting (see Unknowns).
## When to use
- Focused Python async APIs/microservices wanting decorator routing and middleware.
- Teams comfortable assembling ORM/auth/validation around a slim async framework.
## When to avoid
- Apps needing included ORM, admin, auth, and schema validation, or the ASGI/Starlette ecosystem.
- Deployments that cannot first verify Sanic's current release and maintenance cadence.
## Installation and setup
Install Sanic into a virtual environment:

```bash
python -m pip install sanic
sanic main:app --host 127.0.0.1 --port 8000
```
## Configuration and usage
A minimal Sanic JSON endpoint:

```python
from sanic import Sanic
from sanic.response import json

app = Sanic("MyApp")


@app.get("/health")
async def health(request):
    return json({"ok": True})


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=8000)
```
## Limitations and trade-offs
- Ecosystem, extensions, and ASGI compatibility are smaller than Flask/FastAPI stacks.
- ORM, auth, and request schemas are separate choices the team owns.
- Release cadence/numbering irregularity is an adopter risk to verify (see Unknowns).
## Security and trust
- Validate all inputs explicitly, configure secure cookies, and run production workers deliberately.
- Keep Sanic and dependencies patched; confirm the current release line before deployment.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).
## Version notes
- Pin Sanic with Python/asyncio versions and extensions together.
- Exact latest-stable versions are in Unknowns; check official releases and maintenance health before adopting a line.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Sanic is distributed under the MIT License in the sanic-org/sanic repository LICENSE (Copyright Sanic Community). | https://github.com/sanic-org/sanic/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official Sanic site/docs present Sanic for building fast Python web applications/APIs with async handlers, routing, and middleware on asyncio. | https://sanic.dev/ | 2026-12-11 |

**Unknowns:** Exact latest stable Sanic version and release cadence were not pinned in this revision; GitHub releases showed irregular numbering/dates, so verify the current release and maintenance health before adopting. Exact Python/asyncio runtime pairing for the adopted Sanic release was not pinned in this revision.
