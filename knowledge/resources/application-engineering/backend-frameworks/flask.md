---
schema_version: "2.0.0"
id: "tech:flask"
record_revision: 1
kind: "framework"
name: "Flask"
aliases: ["Flask Python"]
summary: "Lightweight Python WSGI web framework providing routing, templating, and request handling with few included components."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "python", "http-framework", "api-first", "routing"]
maintainer: {name: "Pallets", type: "community", url: "https://palletsprojects.com"}
external_ids: {pypi_package: "Flask", purl: "pkg:pypi/flask", github_repo: "pallets/flask", context7_id: "/pallets/flask"}
links:
  official_site: "https://flask.palletsprojects.com"
  documentation: "https://flask.palletsprojects.com/en/stable/"
  repository: "https://github.com/pallets/flask"
  changelog: "https://flask.palletsprojects.com/en/stable/changes/"
  security_advisories: "https://github.com/pallets/flask/security/advisories"
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-licensed open-source Python micro-framework."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  note: "Flask 3.x is the current stable line maintained by the Pallets project."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.1.3"
  tracked_majors: [{"major": "3", "status": "current", "released_at": "2023-09-30"}]
fit:
  use_when:
    - {statement: "You are building a small Python HTTP service, prototype, or API that wants explicit routing without a full framework stack.", evidence_ids: ["ev-002"]}
    - {statement: "You want to choose your own ORM, validation, and deployment components around a minimal WSGI core.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need an ORM, migrations, admin site, and auth included and do not want to assemble and maintain those pieces separately.", evidence_ids: ["ev-002"]}
    - {statement: "You need native async endpoints throughout the stack and prefer an ASGI-first framework instead of WSGI.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Flask's small core keeps architecture explicit, but production features such as ORM wiring, auth, and migrations become separate project responsibilities.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:python", relation: "works_with", conditions: "Flask applications are written in Python using WSGI request and response objects.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:postgresql", relation: "works_with", conditions: "Flask services commonly connect to PostgreSQL through an application-chosen ORM or DB-API driver.", status: "conditional", evidence_ids: ["ev-002"]}
  - target_id: tech:blinker
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:importlib-metadata
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:itsdangerous
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:jinja2
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:markupsafe
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:werkzeug
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:asgiref
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:python-dotenv
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Never use the Werkzeug development server in production; deploy behind a production WSGI server and keep dependencies patched."
evidence:
  - id: "ev-001"
    claim: "Flask is distributed under the BSD 3-Clause License in the pallets/flask repository."
    source_url: "https://github.com/pallets/flask"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Flask quickstart documents routing, request handling, templates, and application factories."
    source_url: "https://flask.palletsprojects.com/en/stable/quickstart/"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "PyPI registry confirms Flask latest stable version 3.1.3 (accessed 2026-12-12)."
    source_url: https://pypi.org/pypi/Flask/json
    source_tier: tier2_registry_advisory
    version_scope: "3.1.3"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: "Tracked majors (3) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://pypi.org/pypi/Flask/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:blinker for tech:flask: PyPI requires_dist of Flask@3.1.3: blinker>=1.9.0 (source: https://pypi.org/pypi/Flask/json).'
    source_url: https://pypi.org/pypi/Flask/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:click for tech:flask: PyPI requires_dist of Flask@3.1.3: click>=8.1.3 (source: https://pypi.org/pypi/Flask/json).'
    source_url: https://pypi.org/pypi/Flask/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:importlib-metadata for tech:flask: PyPI requires_dist of Flask@3.1.3: importlib-metadata>=3.6.0; python_version < "3.10" (source: https://pypi.org/pypi/Flask/json).'
    source_url: https://pypi.org/pypi/Flask/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:itsdangerous for tech:flask: PyPI requires_dist of Flask@3.1.3: itsdangerous>=2.2.0 (source: https://pypi.org/pypi/Flask/json).'
    source_url: https://pypi.org/pypi/Flask/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:jinja2 for tech:flask: PyPI requires_dist of Flask@3.1.3: jinja2>=3.1.2 (source: https://pypi.org/pypi/Flask/json).'
    source_url: https://pypi.org/pypi/Flask/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:markupsafe for tech:flask: PyPI requires_dist of Flask@3.1.3: markupsafe>=2.1.1 (source: https://pypi.org/pypi/Flask/json).'
    source_url: https://pypi.org/pypi/Flask/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:werkzeug for tech:flask: PyPI requires_dist of Flask@3.1.3: werkzeug>=3.1.0 (source: https://pypi.org/pypi/Flask/json).'
    source_url: https://pypi.org/pypi/Flask/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:asgiref for tech:flask: PyPI requires_dist of Flask@3.1.3: asgiref>=3.2; extra == "async" (source: https://pypi.org/pypi/Flask/json).'
    source_url: https://pypi.org/pypi/Flask/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:python-dotenv for tech:flask: PyPI requires_dist of Flask@3.1.3: python-dotenv; extra == "dotenv" (source: https://pypi.org/pypi/Flask/json).'
    source_url: https://pypi.org/pypi/Flask/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns: ["Exact latest stable patch version was not verified in this revision; check the official Flask changelog."]
spec:
  domain: "http_web_backend"
  primary_languages: ["Python"]
  rendering_or_execution_model: "WSGI request-response (sync by default)"
  install_command: "python -m pip install Flask"
  routing_model: "decorator_based_routing"
  deployment_targets: ["gunicorn", "waitress", "docker", "cloud"]
  built_in_capabilities: ["routing", "jinja_templates", "request_parsing", "error_handling"]
  starter_cli: "flask --app main run"
---

# Flask

## Overview
Flask is a lightweight Python WSGI framework maintained by the Pallets project. It provides routing, request/response handling, Jinja templating, and error handling, while database access, authentication, and migrations are left to extensions or application code.

## When to use
- Small services, internal tools, and APIs where explicit structure matters more than included features.
- Prototypes and proofs of concept that may later migrate to a larger framework.

## When to avoid
- Applications that need an ORM, admin, and session auth out of the box.
- High-concurrency async services that require ASGI-native async database drivers end to end.

## Installation and setup
Install Flask into a virtual environment:

```bash
python -m pip install Flask
flask --app main run
```

## Configuration and usage
Define routes with decorators in `main.py`:

```python
from flask import Flask, jsonify

app = Flask(__name__)

@app.get("/health")
def health():
    return jsonify(ok=True)
```

## Limitations and trade-offs
- You assemble ORM, migrations, validation, and auth yourself, which can fragment conventions across projects.
- The built-in development server is not a production server.

## Security and trust
- Deploy with a production WSGI server such as Gunicorn or Waitress and set a secret key from the environment.
- Validate all request data explicitly; Flask does not impose response or request schemas for you.

## Version notes
- Flask 3.x removed long-deprecated APIs from 2.x; review the changelog when upgrading extensions.
- Pin Flask and extension versions together because many extensions depend on Flask and Werkzeug internals.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | BSD 3-Clause license | https://github.com/pallets/flask | 2026-12-11 |
| `ev-002` | Official Flask quickstart | https://flask.palletsprojects.com/en/stable/quickstart/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Flask changelog.
