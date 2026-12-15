---
schema_version: "2.0.0"
id: "tech:web2py"
record_revision: 2
kind: "framework"
name: "web2py"
aliases: []
summary: "Full-stack Python web framework for secure database-driven applications, including a database abstraction layer, template engine, and admin interface."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "python", "http-framework", "fullstack", "api-first", "security"]
maintainer: {name: "web2py contributors", type: "community", url: "https://www.web2py.com"}
external_ids: {github_repo: "web2py/web2py"}
links: {official_site: "https://www.web2py.com", documentation: "https://www.web2py.com/book", repository: "https://github.com/web2py/web2py", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "LGPL-3.0-only"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "LGPL-3.0-only open-source Python framework."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Upstream does not recommend web2py for new projects and points to py4web; existing web2py apps remain maintainable."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.1.1"
  lts: null
  tracked_majors:
    - major: '2'
      status: unknown
      released_at: "2020-03-21"
    - major: '3'
      status: current
      released_at: "2025-12-22"
fit:
  use_when:
    - {statement: "You maintain or extend a database-driven web2py application with its DAL, templates, and admin interface.", evidence_ids: ["ev-002"]}
    - {statement: "Your Python team wants built-in forms, auth helpers, and database abstraction in one framework.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You start a new Python service; upstream recommends py4web and mainstream frameworks are safer defaults.", evidence_ids: ["ev-002"]}
    - {statement: "Your team needs the largest current Python ecosystem and hiring pool.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "web2py bundles DAL, templates, and admin for database-driven apps, traded against upstream steering new projects elsewhere.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:python", relation: "requires", status: "verified", conditions: "web2py applications are written in Python 3.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:django", relation: "alternative_to", status: "conditional", conditions: "Django is the mainstream Python full-stack framework; web2py bundles its own DAL and admin model.", evidence_ids: ["ev-002"]}
  - target_id: "tech:flask"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are Python web frameworks; web2py is batteries-included with its own DAL and admin model while Flask is a lightweight WSGI microframework."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_listen", "database_access"]
  trust_notes: "web2py apps are server code: keep database credentials in environment config, patch web2py and PyDAL together, and review admin exposure."
evidence:
  - {id: "ev-001", claim: "The web2py/web2py repository distributes web2py under LGPL-3.0-only terms and notes support for Python 3.9+.", source_url: "https://github.com/web2py/web2py", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official web2py site and book present web2py as a full-stack framework for secure database-driven Python web applications.", source_url: "https://www.web2py.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official web2py/web2py release v3.1.1 confirms latest stable version 3.1.1.", source_url: "https://github.com/web2py/web2py/releases/tag/v3.1.1", source_tier: "tier1_official_primary", version_scope: "3.1.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official web2py/web2py releases page publishes the 3.x release history used for tracked majors."
    source_url: "https://github.com/web2py/web2py/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Flask documentation describes Flask as a lightweight WSGI web application framework."
    source_url: "https://flask.palletsprojects.com/en/stable/"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable web2py version was not pinned in this revision; check official web2py releases."
  - "Exact PyDAL release paired with a given web2py version was not pinned; check the bundled submodule."
spec:
  domain: "python_web_framework"
  primary_languages: ["Python"]
  rendering_or_execution_model: "Python WSGI full-stack framework with DAL models, controllers, and templates"
  install_command: "pip install web2py"
  routing_model: "url_dispatch"
  deployment_targets: ["linux", "macos", "windows", "cloud"]
  built_in_capabilities: ["database_abstraction_layer", "templates", "auth_helpers", "admin_interface", "forms"]
  starter_cli: "web2py.py"
---
# web2py

## Overview
web2py is a full-stack Python web framework.
It was created for secure database-driven applications.
The DAL abstracts SQL databases behind Python models.
Controllers return template dictionaries in classic web2py style.
An admin interface manages applications and databases.
Upstream now steers new projects toward py4web.

For evaluation, compare web2py against the fit, licence, and platform conditions recorded in the frontmatter.
Recorded platforms are ["linux", "macos", "windows", "cloud"], with languages ["Python"].
The decision usually turns on fit and operating cost rather than feature lists alone.

## When to use
- Maintaining existing web2py applications and their DAL models.
- Database-driven Python apps needing forms and admin tooling.
- Teams already invested in web2py templates and controllers.
- Internal tools that rely on the bundled admin interface.
- See the fit evidence IDs in the frontmatter for the documented basis.

- Recorded licence position: spdx: "LGPL-3.0-only" (see the licence evidence in the frontmatter).
- Platform fit: ["linux", "macos", "windows", "cloud"] environments matching the languages listed above.

## When to avoid
- Brand-new Python services where py4web or Django fits better.
- Teams needing the largest current hiring and plugin pool.
- Non-Python stacks or serverless-only deployment models.
- Apps that cannot operate the web2py admin surface safely.

- Environments outside the recorded platforms need a different record or companion tooling.
- Teams that cannot accept the unknowns listed at the end of this record should verify them first.

## Installation and setup
Install web2py with pip:

```bash
pip install web2py
```

Pin the exact version you deploy and record it with your lockfile or deployment manifest.
Verify downloads or packages come from the official source linked in the frontmatter.
Test the pinned build in staging before promoting it to production.
- Record the installation source and version in your project documentation.
- Keep a clean-environment reinstall in your release checklist.

## Configuration and usage
A classic controller returns values to a template:

```python
def index():
    return dict(message="Hello from web2py")


def products():
    rows = db(db.product.active == True).select()
    return dict(rows=rows)
```
Define tables in the DAL model before querying them.
Run the bundled server or a WSGI host per the official book.

- Keep secrets and credentials out of examples copied into production configuration.
- Re-test the pinned version after framework or runtime upgrades.
- Document the local setup so a second operator can reproduce the build.
Keep this example aligned with the pinned major documented in Version notes.

## Limitations and trade-offs
- Upstream does not recommend web2py for new projects.
- PyDAL releases on a separate cycle from the framework.
- Admin exposure must be locked down in production.
- The ecosystem trails Django and Flask ecosystems.

- Exact latest stable web2py version was not pinned in this revision; check official web2py releases.
- Exact PyDAL release paired with a given web2py version was not pinned; check the bundled submodule.

## Security and trust
- web2py server code must protect database and session secrets.
- Restrict or disable the admin interface outside development.
- Keep web2py and PyDAL patched to compatible releases.
- License claims are evidenced by ev-001; product claims by ev-002.

- Review the evidence links in the frontmatter before trusting licence or pricing claims.
- Re-check upstream advisories for the pinned version before each release.
- Treat the unknowns below as open checks, not as confirmed negatives.

## Version notes
- Upstream supports Python 3.9+ for current web2py lines.
- Pin web2py and its PyDAL submodule together.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
- Evaluate py4web migration before major new investment.

- Review this record before the 180-day verification interval elapses.
- Major migrations should be rehearsed on a copy of real configuration first.
- Exact latest-stable versions are intentionally not invented where unverified.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | web2py is LGPL-3.0-only Python software supporting Python 3.9+. | https://github.com/web2py/web2py | 2026-12-11 |
| `ev-002` | web2py is a full-stack framework for database-driven Python apps. | https://www.web2py.com/ | 2026-12-11 |

**Unknowns:** Exact latest stable web2py version was not pinned in this revision; check official web2py releases.
Exact PyDAL release paired with a given web2py version was not pinned; check the bundled submodule.
