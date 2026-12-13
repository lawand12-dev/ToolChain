---
schema_version: "2.0.0"
id: "tech:starlette"
record_revision: 1
kind: "framework"
name: "Starlette"
aliases: ["Starlette ASGI", "Starlette Python"]
summary: "Lightweight Python ASGI framework providing routing, middleware, and request/response utilities for building async web applications and APIs."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "python", "http-framework", "api-first", "routing"]
maintainer: {name: "Starlette Contributors", type: "community", url: "https://starlette.dev"}
external_ids: {context7_id: "/Kludex/starlette", github_repo: "Kludex/starlette"}
links: {official_site: "https://starlette.dev", documentation: null, repository: "https://github.com/Kludex/starlette", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Starlette is an ASGI framework/library layer; a production ASGI server (outside this record) runs the application."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.10.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2020-04-30"
    - major: '1'
      status: current
      released_at: "2026-03-22"
fit:
  use_when:
    - {statement: "You build an async Python ASGI service/API and want routing, middleware, and HTTP utilities without a full framework.", evidence_ids: ["ev-002"]}
    - {statement: "You want the ASGI foundation layer itself, rather than a higher-level framework built on it.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need ORM, migrations, admin, and auth included; Starlette leaves those to your application/libraries.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer synchronous WSGI (Flask-style) or a batteries-included framework with opinions and tooling.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Starlette stays small and ASGI-native, but persistence, auth, validation schemas, and server operations are assembled by the team.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:python", relation: "requires", status: "verified", conditions: "Starlette applications are Python ASGI applications run on an ASGI server.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:flask", relation: "alternative_to", status: "conditional", conditions: "Flask is the synchronous WSGI minimal framework in Python; Starlette is the ASGI counterpart.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:fastapi", relation: "alternative_to", status: "conditional", conditions: "FastAPI is a higher-level API framework in the same ASGI/Python space; Starlette is its lower-level foundation layer choice.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Deploy behind a production ASGI server, validate all request data explicitly, set secure cookie/session flags, and keep Starlette and dependencies patched."
evidence:
  - {id: "ev-001", claim: "Starlette is distributed under the BSD 3-Clause License in the Kludex/starlette (formerly encode/starlette) repository LICENSE.", source_url: "https://github.com/Kludex/starlette/blob/main/LICENSE.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Starlette documentation presents Starlette as a lightweight ASGI framework with routing, middleware, and request/response handling.", source_url: "https://starlette.dev/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms Kludex/starlette latest stable version 1.10.0 (accessed 2026-12-12).","source_url":"https://github.com/Kludex/starlette/releases/tag/1.10.0","source_tier":"tier2_registry_advisory","version_scope":"1.10.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:starlette: versions.tracked_majors (source: https://github.com/Kludex/starlette/releases).'
    source_url: https://github.com/Kludex/starlette/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable Starlette version was not verified in this revision; check the official Starlette releases/changelog."
  - "Exact recommended ASGI server pairing and Python version floor for the adopted Starlette release were not pinned in this revision."
spec:
  domain: "http_api_asgi"
  primary_languages: ["Python"]
  rendering_or_execution_model: "ASGI async request-response with routing and middleware"
  install_command: "python -m pip install starlette"
  routing_model: "route_and_websocket_routing"
  deployment_targets: ["asgi_server", "docker", "cloud"]
  built_in_capabilities: ["routing", "middleware", "responses", "request_parsing", "websockets", "background_tasks"]
  starter_cli: null
---

# Starlette
## Overview
Starlette is a lightweight ASGI framework for Python — "the little ASGI framework that shines".
It provides routing, middleware, and request/response utilities for async web applications and APIs, and a production ASGI server runs the application.
## When to use
- Async Python ASGI services/APIs wanting a small routing/middleware foundation.
- Applications that prefer assembling ORM/auth/validation themselves over a full framework.
## When to avoid
- Apps needing ORM, migrations, admin, auth, and validation schemas included by default.
- Synchronous WSGI stacks or teams wanting a higher-level opinionated API framework.
## Installation and setup
Install Starlette into a virtual environment, plus a production ASGI server:

```bash
python -m pip install starlette uvicorn
```
## Configuration and usage
A minimal Starlette JSON endpoint:

```python
from starlette.applications import Starlette
from starlette.responses import JSONResponse
from starlette.routing import Route


async def health(request):
    return JSONResponse({"ok": True})


app = Starlette(routes=[Route("/health", health)])
```
Run it with the ASGI server, for example `uvicorn main:app`.
## Limitations and trade-offs
- ORM, auth, migrations, and schemas are separate libraries/choices to assemble.
- ASGI middleware and async discipline must be applied consistently.
- The ASGI server is a separate dependency with its own operational tuning.
## Security and trust
- Deploy with a production ASGI server, validate all inputs, and configure secure cookies explicitly.
- Keep Starlette, the ASGI server, and dependencies patched; never rely on dev servers in production.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).
## Version notes
- Pin Starlette with its ASGI server and Python version together.
- Exact latest-stable versions are in Unknowns; check the official changelog before upgrading across minors.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Starlette is distributed under the BSD 3-Clause License in the Kludex/starlette (formerly encode/starlette) repository LICENSE. | https://github.com/Kludex/starlette/blob/main/LICENSE.md | 2026-12-11 |
| `ev-002` | Official Starlette documentation presents Starlette as a lightweight ASGI framework with routing, middleware, and request/response handling. | https://starlette.dev/ | 2026-12-11 |

**Unknowns:** Exact latest stable Starlette version was not verified in this revision; check the official Starlette releases/changelog. Exact recommended ASGI server pairing and Python version floor for the adopted Starlette release were not pinned in this revision.
