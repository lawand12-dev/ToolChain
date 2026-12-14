---
schema_version: "2.0.0"
id: "tech:aiohttp"
record_revision: 1
kind: "library"
name: "aiohttp"
aliases: ["aiohttp Python", "aio-libs aiohttp"]
summary: "Python library providing an asynchronous HTTP client and server framework built on asyncio for concurrent HTTP/HTTPS communication."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "python", "http-framework", "api-first", "performance"]
maintainer: {name: "aio-libs", type: "community", url: "https://docs.aiohttp.org"}
external_ids: {github_repo: "aio-libs/aiohttp"}
links: {official_site: "https://docs.aiohttp.org", documentation: "https://docs.aiohttp.org/en/stable/", repository: "https://github.com/aio-libs/aiohttp", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "aiohttp is a library used both as an async HTTP client and as a server framework; applications run it on asyncio."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.14.5"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2013-10-25'
    - major: '1'
      status: eol
      released_at: '2016-09-16'
      snapshot_path: "knowledge/versions/tech-aiohttp/1.md"
      migration_url: "https://pypi.org/pypi/aiohttp/json"
    - major: '2'
      status: unknown
      released_at: '2017-03-20'
    - major: '3'
      status: current
      released_at: '2018-02-12'
fit:
  use_when:
    - {statement: "You need concurrent async HTTP in Python — both client calls and/or a server — built on asyncio.", evidence_ids: ["ev-002"]}
    - {statement: "You want WebSocket support and client+server in one Python HTTP library.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a full opinionated web framework (ORM, admin, templates, generators); use Django/FastAPI-style stacks above a server.", evidence_ids: ["ev-002"]}
    - {statement: "Your services are synchronous request-response and async client concurrency buys you little.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "aiohttp covers client and server async HTTP in one library, traded against assembling application structure and persistence yourself.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:python", relation: "requires", status: "verified", conditions: "aiohttp applications and clients are Python asyncio programs installed from PyPI.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:fastapi", relation: "alternative_to", status: "conditional", conditions: "FastAPI is a higher-level ASGI API framework; aiohttp is the asyncio client/server library instead of an ASGI framework.", evidence_ids: ["ev-002"]}
  - target_id: tech:async-timeout
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:attrs
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:brotli
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Validate all server inputs, use TLS verification for clients by default, set timeouts, and keep aiohttp and dependencies patched on PyPI."
evidence:
  - {id: "ev-001", claim: "aiohttp is distributed under the Apache License 2.0 in the aio-libs/aiohttp repository LICENSE.txt.", source_url: "https://github.com/aio-libs/aiohttp/blob/master/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official aiohttp README/docs present aiohttp as an async HTTP client/server framework supporting both client and server use on asyncio.", source_url: "https://docs.aiohttp.org/en/stable/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms aio-libs/aiohttp latest stable version 3.14.5 (accessed 2026-12-12).","source_url":"https://github.com/aio-libs/aiohttp/releases/tag/v3.14.5","source_tier":"tier2_registry_advisory","version_scope":"3.14.5","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:aiohttp: versions.tracked_majors (source: https://pypi.org/pypi/aiohttp/json).'
    source_url: https://pypi.org/pypi/aiohttp/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:async-timeout for tech:aiohttp: PyPI requires_dist of aiohttp@3.14.5: async-timeout<6.0,>=4.0; python_version < "3.11" (source: https://pypi.org/pypi/aiohttp/json).'
    source_url: https://pypi.org/pypi/aiohttp/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:attrs for tech:aiohttp: PyPI requires_dist of aiohttp@3.14.5: attrs>=17.3.0 (source: https://pypi.org/pypi/aiohttp/json).'
    source_url: https://pypi.org/pypi/aiohttp/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:brotli for tech:aiohttp: PyPI requires_dist of aiohttp: Brotli>=1.2 (source: https://pypi.org/pypi/aiohttp/json).'
    source_url: https://pypi.org/pypi/aiohttp/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/aiohttp/json). pypi releases: major 0 last published 2016-08-02; major 3 first published 2018-02-08; zero publishes since || pypi releases: major 1 la…'
    source_url: https://pypi.org/pypi/aiohttp/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable aiohttp version was not verified in this revision; check the official aiohttp releases/changelog."
  - "Exact Python version floor for the adopted aiohttp release was not pinned in this revision."
spec:
  package_ecosystem: "PyPI"
  package_name: "aiohttp"
  install_command: "python -m pip install aiohttp"
  module_formats: ["wheel"]
  runtime_requirements: "Python asyncio"
  tree_shakeable: null
  typescript_types: null
  zero_dependencies: false
---

# aiohttp
## Overview
aiohttp is an asynchronous HTTP client/server library for Python, built on asyncio.
It supports both sides of HTTP — outbound async client requests and an inbound server framework with routing and WebSockets — in one package.
## When to use
- Python services/APIs needing async server handlers with high concurrency.
- Clients making many concurrent HTTP requests, or WebSocket client/server pairs.
## When to avoid
- Apps needing a full framework with ORM, admin, templates, and generators by default.
- Synchronous services where asyncio concurrency adds complexity without benefit.
## Installation and setup
Install aiohttp into a virtual environment:

```bash
python -m pip install aiohttp
```
## Configuration and usage
A minimal aiohttp server endpoint (the same library also provides the client API):

```python
from aiohttp import web


async def health(request):
    return web.json_response({"ok": True})


app = web.Application()
app.router.add_get("/health", health)

if __name__ == "__main__":
    web.run_app(app, port=8080)
```
Prefer the test utilities and explicit timeouts in client code.
## Limitations and trade-offs
- Routing is provided, but persistence, auth, and structure are application choices.
- Async discipline is required throughout handlers and clients.
- aiohttp's server model differs from ASGI frameworks such as Starlette/FastAPI.
## Security and trust
- Validate server inputs, verify TLS on clients by default, and set client timeouts.
- Keep aiohttp and Python patched; run dependency scanning on PyPI installs.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).
## Version notes
- Pin aiohttp with its Python version; review the changelog for async API changes.
- Exact latest-stable versions are in Unknowns; check official releases before upgrading majors.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | aiohttp is distributed under the Apache License 2.0 in the aio-libs/aiohttp repository LICENSE.txt. | https://github.com/aio-libs/aiohttp/blob/master/LICENSE.txt | 2026-12-11 |
| `ev-002` | Official aiohttp README/docs present aiohttp as an async HTTP client/server framework supporting both client and server use on asyncio. | https://docs.aiohttp.org/en/stable/ | 2026-12-11 |

**Unknowns:** Exact latest stable aiohttp version was not verified in this revision; check the official aiohttp releases/changelog. Exact Python version floor for the adopted aiohttp release was not pinned in this revision.
