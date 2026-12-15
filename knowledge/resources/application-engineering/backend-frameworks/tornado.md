---
schema_version: "2.0.0"
id: "tech:tornado"
record_revision: 2
kind: "framework"
name: "Tornado"
aliases: []
summary: "Python web framework and async networking library combining non-blocking IO, an HTTP server, templates, and WebSocket support for high-concurrency services."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "python", "http-framework", "runtime"]
maintainer: {name: "Tornado contributors", type: "community", url: "https://www.tornadoweb.org"}
external_ids: {pypi_package: "tornado", purl: "pkg:pypi/tornado", github_repo: "tornadoweb/tornado"}
links: {official_site: "https://www.tornadoweb.org", documentation: "https://www.tornadoweb.org/en/stable/", repository: "https://github.com/tornadoweb/tornado", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "6.6.2"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2010-05-18'
    - major: '1'
      status: eol
      released_at: '2010-07-23'
      snapshot_path: "knowledge/versions/tech-tornado/1.md"
      migration_url: "https://pypi.org/pypi/tornado/json"
    - major: '2'
      status: eol
      released_at: '2012-06-01'
      snapshot_path: "knowledge/versions/tech-tornado/2.md"
      migration_url: "https://pypi.org/pypi/tornado/json"
    - major: '3'
      status: eol
      released_at: '2013-03-29'
      snapshot_path: "knowledge/versions/tech-tornado/3.md"
      migration_url: "https://pypi.org/pypi/tornado/json"
    - major: '4'
      status: unknown
      released_at: '2014-07-15'
    - major: '5'
      status: unknown
      released_at: '2018-03-05'
    - major: '6'
      status: current
      released_at: '2019-03-01'
fit:
  use_when:
    - {statement: "You build Python network services that must hold many concurrent connections, streams, or WebSockets.", evidence_ids: ["ev-002"]}
    - {statement: "You need an async HTTP server and handler framework in one Python package.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your endpoints are ordinary synchronous request-response handlers; a WSGI framework is simpler to reason about.", evidence_ids: ["ev-002"]}
    - {statement: "Blocking libraries inside handlers would negate Tornado's non-blocking event loop model.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Tornado scales connections efficiently, traded against writing and reviewing genuinely non-blocking handler code.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:python", relation: "requires", status: "verified", conditions: "Tornado applications are Python asyncio programs using Tornado request handlers and its IOLoop.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:flask", relation: "alternative_to", status: "conditional", conditions: "Flask is a synchronous WSGI microframework; Tornado is an async event-driven server framework for concurrent connections.", evidence_ids: ["ev-002"]}
  - target_id: "tech:aiohttp"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are Python async HTTP server frameworks; Tornado centers on its IOLoop request handlers, while aiohttp provides an asyncio client and server with pluggable routing."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: "network_service"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Tornado handlers run on a shared event loop: never block the loop with synchronous IO, validate websocket messages, and patch Tornado and its dependencies."
evidence:
  - {id: "ev-001", claim: "Tornado is distributed under the Apache License 2.0 in the tornadoweb/tornado repository.", source_url: "https://github.com/tornadoweb/tornado", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Tornado documentation covers the HTTP server, RequestHandler handlers, routing, templates, streaming, and WebSockets.", source_url: "https://www.tornadoweb.org/en/stable/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official tornadoweb/tornado release tag v6.6.2 confirms latest stable version 6.6.2.", source_url: "https://github.com/tornadoweb/tornado/releases/tag/v6.6.2", source_tier: "tier1_official_primary", version_scope: "6.6.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official tornadoweb/tornado releases page publishes the 6.x release history used for tracked majors."
    source_url: "https://github.com/tornadoweb/tornado/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official tornadoweb/tornado releases page lists versioned releases with their publication dates."
    source_url: "https://github.com/tornadoweb/tornado/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official aiohttp documentation describes aiohttp as an asynchronous HTTP client and server for asyncio and Python."
    source_url: "https://docs.aiohttp.org/en/stable/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official Tornado releases."
  - "Supported Python versions per Tornado release were not pinned in this revision."
spec:
  domain: "http_web_backend"
  primary_languages: ["Python"]
  rendering_or_execution_model: "Asynchronous event-loop HTTP server with non-blocking request handlers and WebSockets"
  install_command: "pip install tornado"
  routing_model: "urlspec_handler_routing"
  deployment_targets: ["linux", "macos", "windows", "docker"]
  built_in_capabilities: ["async_http_server", "websockets", "streaming", "templating", "routing"]
---

# Tornado

## Overview
Tornado is a Python web framework and asynchronous networking library. Its HTTP server and RequestHandler classes run on a non-blocking IOLoop, supporting many simultaneous connections, streaming responses, and WebSockets.

It originated for high-concurrency services where a blocking thread-per-request model is a poor fit.

## When to use
- You build Python network services that must hold many concurrent connections, streams, or WebSockets.
- You need an async HTTP server and handler framework in one Python package.

## When to avoid
- Your endpoints are ordinary synchronous request-response handlers; a WSGI framework is simpler to reason about.
- Blocking libraries inside handlers would negate Tornado's non-blocking event loop model.

## Installation and setup
```bash
pip install tornado
```

## Configuration and usage
Define a Tornado handler and start its event loop:

```python
import tornado.ioloop
import tornado.web

class HelloHandler(tornado.web.RequestHandler):
    def get(self):
        self.write("Hello from Tornado")

if __name__ == "__main__":
    tornado.web.Application([(r"/", HelloHandler)]).listen(8080)
    tornado.ioloop.IOLoop.current().start()
```

## Limitations and trade-offs
- Any blocking call inside a handler stalls every other connection on the loop.
- Async discipline for database and filesystem access is the application's responsibility.
- Tornado is a server framework, not a full-stack framework with ORM and admin.

## Security and trust
- Tornado handlers run on a shared event loop: never block the loop with synchronous IO, validate websocket messages, and patch Tornado and its dependencies.
- Audit handlers for blocking calls and authenticate WebSocket endpoints before accepting messages.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- Tornado versions semantically; pin a minor because asyncio integration changed across majors.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Tornado is distributed under the Apache License 2.0 in the tornadoweb/tornado repository. | https://github.com/tornadoweb/tornado | 2026-12-11 |
| `ev-002` | Official Tornado documentation covers the HTTP server, RequestHandler handlers, routing, templates, streaming, and WebSockets. | https://www.tornadoweb.org/en/stable/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official Tornado releases. Supported Python versions per Tornado release were not pinned in this revision.
