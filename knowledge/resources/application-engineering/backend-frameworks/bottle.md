---
schema_version: "2.0.0"
id: "tech:bottle"
record_revision: 2
kind: "framework"
name: "Bottle (Python)"
aliases: ["Bottle"]
summary: "Single-file Python WSGI microframework providing routing, templating, file handling, and a built-in development server for small web applications."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "python", "http-framework", "embedded"]
maintainer: {name: "Marcel Hellkamp", type: "individual", url: "https://bottlepy.org"}
external_ids: {pypi_package: "bottle", purl: "pkg:pypi/bottle", github_repo: "bottlepy/bottle"}
links: {official_site: "https://bottlepy.org", documentation: "https://bottlepy.org/docs/dev/", repository: "https://github.com/bottlepy/bottle", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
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
  latest_stable: "0.13.5"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2009-07-07"
fit:
  use_when:
    - {statement: "You need a tiny deployable Python web service and want routing, templates, and forms in one file-based dependency.", evidence_ids: ["ev-002"]}
    - {statement: "You are prototyping or embedding an HTTP endpoint inside a Python script or appliance.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need the ecosystem, admin, and ORM batteries of a full-stack framework such as Django.", evidence_ids: ["ev-002"]}
    - {statement: "Your service needs async concurrency handled by the framework rather than a separate async server.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Bottle deploys anywhere Python runs, traded against hand-assembling auth, ORM, and middleware yourself.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:python", relation: "requires", status: "verified", conditions: "Bottle applications run on Python and expose WSGI-compatible routes and views.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:flask", relation: "alternative_to", status: "conditional", conditions: "Flask provides a larger extension ecosystem around a microframework core; Bottle deliberately ships almost everything in a single module.", evidence_ids: ["ev-002"]}
  - target_id: "tech:gunicorn"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Bottle production deployments can serve Bottle WSGI applications through Gunicorn workers instead of the built-in development server."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "network_service"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Bottle is a network service framework: validate Bottle request data, protect cookies, run a production WSGI server instead of the built-in server, and patch dependencies."
evidence:
  - {id: "ev-001", claim: "Bottle is distributed under the MIT License in the bottlepy/bottle repository and on bottlepy.org.", source_url: "https://bottlepy.org", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Bottle documentation covers routing, views and templates, request data, cookies, file uploads, plugins, deployment, and the built-in server.", source_url: "https://bottlepy.org/docs/dev/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official bottlepy/bottle release 0.13.5 publishes Bottle version 0.13.5.", source_url: "https://github.com/bottlepy/bottle/releases/tag/0.13.5", source_tier: "tier1_official_primary", version_scope: "0.13.5", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official bottlepy/bottle releases page publishes the Bottle release history used for tracked majors."
    source_url: "https://github.com/bottlepy/bottle/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Bottle deployment documentation recommends Gunicorn for production deployments and shows serving Bottle WSGI applications with Gunicorn workers."
    source_url: "https://bottlepy.org/docs/dev/deployment.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official Bottle releases."
  - "Supported Python versions per Bottle release were not pinned in this revision."
spec:
  domain: "http_web_backend"
  primary_languages: ["Python"]
  rendering_or_execution_model: "WSGI request-response microframework with template rendering and built-in server"
  install_command: "pip install bottle"
  routing_model: "decorator_based_routing"
  deployment_targets: ["linux", "macos", "windows", "docker"]
  built_in_capabilities: ["routing", "templating", "forms", "file_uploads", "cookies"]
---

# Bottle (Python)

## Overview
Bottle is a fast, single-file Python microframework for the web. It provides routing, a small template engine, request parsing, cookie handling, file uploads, and a built-in development server behind a WSGI interface.

Its single-module form makes small services and embedded endpoints easy to deploy, while larger applications add their own data and auth layers.

## When to use
- You need a tiny deployable Python web service and want routing, templates, and forms in one file-based dependency.
- You are prototyping or embedding an HTTP endpoint inside a Python script or appliance.

## When to avoid
- You need the ecosystem, admin, and ORM batteries of a full-stack framework such as Django.
- Your service needs async concurrency handled by the framework rather than a separate async server.

## Installation and setup
```bash
pip install bottle
```

## Configuration and usage
Register a Bottle route and run the development server:

```python
from bottle import route, run


@route("/hello/<name>")
def hello(name="World"):
    return f"Hello {name} from Bottle"


run(host="127.0.0.1", port=8080)
```

## Limitations and trade-offs
- Auth, ORM, migrations, and middleware are yours to add; there is no batteries-included layer.
- The built-in server is for development; production needs a real WSGI server and TLS termination.
- Single-file convenience scales less cleanly to very large codebases without project structure.

## Security and trust
- Bottle is a network service framework: validate Bottle request data, protect cookies, run a production WSGI server instead of the built-in server, and patch dependencies.
- Never expose the Bottle development server directly to production traffic.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- Bottle versions semantically on the 0.13 line; pin a minor and test template and routing upgrades.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Bottle is distributed under the MIT License in the bottlepy/bottle repository and on bottlepy.org. | https://bottlepy.org | 2026-12-11 |
| `ev-002` | Official Bottle documentation covers routing, views and templates, request data, cookies, file uploads, plugins, deployment, and the built-in server. | https://bottlepy.org/docs/dev/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official Bottle releases. Supported Python versions per Bottle release were not pinned in this revision.
