---
schema_version: "2.0.0"
id: "tech:falcon"
record_revision: 1
kind: "framework"
name: "Falcon (Python)"
aliases: ["Falcon framework"]
summary: "Lightweight Python WSGI and ASGI web framework for building fast HTTP APIs with routing, request/response objects, middleware, and minimal dependencies."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["python", "http-framework", "api-first", "performance", "open-source"]
maintainer: {name: "Falcon contributors", type: "community", url: "https://falconframework.org"}
external_ids: {pypi_package: "falcon", purl: "pkg:pypi/falcon", github_repo: "falconry/falcon"}
links: {official_site: "https://falconframework.org", documentation: "https://falcon.readthedocs.io/en/stable/", repository: "https://github.com/falconry/falcon", changelog: null, pricing: null, security_advisories: null}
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
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.4.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2013-01-22'
    - major: '1'
      status: eol
      released_at: '2016-05-11'
      snapshot_path: "knowledge/versions/tech-falcon/1.md"
      migration_url: "https://pypi.org/pypi/falcon/json"
    - major: '2'
      status: eol
      released_at: '2019-04-26'
      snapshot_path: "knowledge/versions/tech-falcon/2.md"
      migration_url: "https://pypi.org/pypi/falcon/json"
    - major: '3'
      status: unknown
      released_at: '2021-04-05'
    - major: '4'
      status: current
      released_at: '2024-10-18'
fit:
  use_when:
    - {statement: "Building Python HTTP APIs on WSGI or ASGI that need fast routing, request/response handling, and middleware with minimal opinions.", evidence_ids: ["ev-002"]}
    - {statement: "Microservices and edge-facing APIs where Django's ORM/admin or FastAPI's validation layer is more than you want.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Full-stack Python products that need Django-style ORM, admin, templates, and batteries included.", evidence_ids: ["ev-002"]}
    - {statement: "Teams that want schema-first validation and generated OpenAPI as the centerpiece rather than raw Falcon resources.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Falcon is fast and minimal, traded against assembling persistence, auth, and validation from other Python packages yourself.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:python", relation: "works_with", status: "verified", conditions: "Falcon applications are Python applications using Falcon WSGI/ASGI app objects.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:fastapi", relation: "alternative_to", status: "conditional", conditions: "FastAPI centers on typed Pydantic validation and OpenAPI generation; Falcon is a minimal WSGI/ASGI framework with explicit resource classes.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:flask", relation: "alternative_to", status: "conditional", conditions: "Flask is a general-purpose Python WSGI microframework; Falcon targets high-performance HTTP APIs with ASGI support and minimal dependencies.", evidence_ids: ["ev-002"]}
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Falcon resources run as your Python service: validate request data yourself, set timeouts and body limits at the server layer, and keep falcon patched."
evidence:
  - {id: "ev-001", claim: "Falcon is distributed under the Apache License 2.0 in the falconry/falcon repository on GitHub.", source_url: "https://github.com/falconry/falcon/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Falcon documentation covers WSGI/ASGI apps, routing, resources, middleware, testing, and deployment.", source_url: "https://falcon.readthedocs.io/en/stable/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms falcon latest stable version 4.4.0 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/falcon/json","source_tier":"tier2_registry_advisory","version_scope":"4.4.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:falcon: versions.tracked_majors (source: https://pypi.org/pypi/falcon/json).'
    source_url: https://pypi.org/pypi/falcon/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:falcon: PyPI requires_dist of falcon@4.4.0: pytest; extra == "test" (source: https://pypi.org/pypi/falcon/json).'
    source_url: https://pypi.org/pypi/falcon/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/falcon/json). pypi releases: major 0 last published 2015-05-19; major 2 first published 2019-03-02; zero publishes since || pypi releases: major 1 las…'
    source_url: https://pypi.org/pypi/falcon/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official Falcon releases."
  - "Falcon 4.x ASGI and testing migration specifics were not pinned here."
spec:
  domain: "http_api"
  primary_languages: ["Python"]
  rendering_or_execution_model: "WSGI/ASGI request-response resources with middleware pipeline"
  install_command: "pip install falcon"
  routing_model: "resource_routing"
  deployment_targets: ["linux", "macos", "windows", "docker", "cloud"]
  built_in_capabilities: ["routing", "middleware", "json_handling", "testing_client"]
  starter_cli: null
---

# Falcon (Python)

## Overview
Falcon is a lightweight Python framework for building HTTP APIs. Applications expose resource classes on WSGI or ASGI app objects, with extensible routing, request/response objects, and middleware components, and very few dependencies between your code and the server. This record is tech:falcon the Python framework, distinct from the tech:falcon3 model record.

## When to use
- Python APIs needing WSGI/ASGI and minimal framework surface.
- Services where persistence/auth are supplied by separate focused packages.

## When to avoid
- Django-shaped full-stack products needing ORM/admin out of the box.
- Schema-first teams that prefer FastAPI validation/OpenAPI generation as the core.

## Installation and setup
Install Falcon from PyPI:
```bash
pip install falcon
```

## Configuration and usage
Expose a Falcon resource on an ASGI app:

```python
import falcon
import falcon.asgi

class HelloResource:
    async def on_get(self, req, resp):
        resp.media = {"message": "Hello from Falcon"}

app = falcon.asgi.App()
app.add_route("/hello", HelloResource())
```

## Limitations and trade-offs
- Persistence, auth, templates, and validation are assembled from other packages.
- Falcon's performance focus means fewer batteries than Django or FastAPI by design.
- WSGI and ASGI entry points differ; choose and test one execution model deliberately.

## Security and trust
- Validate and bound every request body/parameter in your resources; Falcon does not validate your domain rules.
- Run Falcon behind a production WSGI/ASGI server with timeouts and TLS as appropriate.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- Falcon versions semantically; pin the PyPI package and test WSGI/ASGI behavior across majors.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Falcon is distributed under the Apache License 2.0 in the falconry/falcon repository on GitHub. | https://github.com/falconry/falcon/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Falcon documentation covers WSGI/ASGI apps, routing, resources, middleware, testing, and deployment. | https://falcon.readthedocs.io/en/stable/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official Falcon releases. Falcon 4.x ASGI and testing migration specifics were not pinned here.
