---
schema_version: "2.0.0"
id: "tech:cherrypy"
record_revision: 1
kind: "framework"
name: "CherryPy"
aliases: []
summary: "Object-oriented Python web framework exposing Python classes as web services over a built-in multithreaded HTTP server with WSGI support."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "python", "http-framework"]
maintainer: {name: "CherryPy contributors", type: "community", url: "https://cherrypy.dev"}
external_ids: {pypi_package: "cherrypy", purl: "pkg:pypi/cherrypy", github_repo: "cherrypy/cherrypy"}
links: {official_site: "https://cherrypy.dev", documentation: "https://docs.cherrypy.dev/", repository: "https://github.com/cherrypy/cherrypy", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "CherryPy is maintained at a steady, slower cadence; check release activity before adopting for new services."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "18.10.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2015-03-24'
    - major: '2'
      status: eol
      released_at: '2005-12-15'
      snapshot_path: "knowledge/versions/tech-cherrypy/2.md"
      migration_url: "https://pypi.org/pypi/cherrypy/json"
    - major: '3'
      status: eol
      released_at: '2013-03-18'
      snapshot_path: "knowledge/versions/tech-cherrypy/3.md"
      migration_url: "https://pypi.org/pypi/cherrypy/json"
    - major: '4'
      status: eol
      released_at: '2015-12-20'
      snapshot_path: "knowledge/versions/tech-cherrypy/4.md"
      migration_url: "https://pypi.org/pypi/cherrypy/json"
    - major: '5'
      status: eol
      released_at: '2016-02-04'
      snapshot_path: "knowledge/versions/tech-cherrypy/5.md"
      migration_url: "https://pypi.org/pypi/cherrypy/json"
    - major: '6'
      status: eol
      released_at: '2016-06-06'
      snapshot_path: "knowledge/versions/tech-cherrypy/6.md"
      migration_url: "https://pypi.org/pypi/cherrypy/json"
    - major: '7'
      status: eol
      released_at: '2016-07-24'
      snapshot_path: "knowledge/versions/tech-cherrypy/7.md"
      migration_url: "https://pypi.org/pypi/cherrypy/json"
    - major: '8'
      status: eol
      released_at: '2016-09-02'
      snapshot_path: "knowledge/versions/tech-cherrypy/8.md"
      migration_url: "https://pypi.org/pypi/cherrypy/json"
    - major: '9'
      status: eol
      released_at: '2017-01-19'
      snapshot_path: "knowledge/versions/tech-cherrypy/9.md"
      migration_url: "https://pypi.org/pypi/cherrypy/json"
    - major: '10'
      status: eol
      released_at: '2017-01-20'
      snapshot_path: "knowledge/versions/tech-cherrypy/10.md"
      migration_url: "https://pypi.org/pypi/cherrypy/json"
    - major: '11'
      status: unknown
      released_at: '2017-07-08'
    - major: '12'
      status: unknown
      released_at: '2017-11-18'
    - major: '13'
      status: unknown
      released_at: '2017-12-05'
    - major: '14'
      status: unknown
      released_at: '2018-02-04'
    - major: '15'
      status: unknown
      released_at: '2018-05-11'
    - major: '16'
      status: unknown
      released_at: '2018-06-16'
    - major: '17'
      status: unknown
      released_at: '2018-07-13'
    - major: '18'
      status: current
      released_at: '2018-09-01'
fit:
  use_when:
    - {statement: "You expose Python objects as web endpoints and want CherryPy's object dispatch and built-in server model.", evidence_ids: ["ev-002"]}
    - {statement: "You maintain an existing CherryPy service that relies on its tools for sessions, caching, and authentication.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting a new API and prefer a leaner microframework or a full-stack framework with faster releases.", evidence_ids: ["ev-002"]}
    - {statement: "Your endpoints need framework-managed async IO rather than CherryPy's thread-per-request server.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "CherryPy maps classes directly to URLs elegantly, traded against older dispatch conventions and slower releases.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:python", relation: "requires", status: "verified", conditions: "CherryPy applications are Python classes dispatched to URL paths by the CherryPy engine.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:pyramid", relation: "alternative_to", status: "conditional", conditions: "Pyramid focuses on flexible routing and application scaffolding; CherryPy focuses on object dispatch over its own server and tools.", evidence_ids: ["ev-002"]}
  - target_id: tech:more-itertools
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:importlib-metadata
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:docutils
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pyopenssl
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:requests-toolbelt
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:setuptools
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
security:
  execution_model: "network_service"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "CherryPy serves HTTP from Python objects: keep authentication and session tools configured, validate exposed attributes, and patch the engine and dependencies."
evidence:
  - {id: "ev-001", claim: "CherryPy is distributed under the BSD 3-Clause License in the cherrypy/cherrypy repository.", source_url: "https://github.com/cherrypy/cherrypy", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official CherryPy documentation covers the engine, object dispatch, configuration, tools, sessions, caching, and deployment.", source_url: "https://docs.cherrypy.dev/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms cherrypy latest stable version 18.10.0 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/cherrypy/json","source_tier":"tier2_registry_advisory","version_scope":"18.10.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:cherrypy: versions.tracked_majors (source: https://pypi.org/pypi/cherrypy/json).'
    source_url: https://pypi.org/pypi/cherrypy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:more-itertools for tech:cherrypy: PyPI requires_dist of cherrypy@18.10.0: more-itertools (source: https://pypi.org/pypi/cherrypy/json).'
    source_url: https://pypi.org/pypi/cherrypy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:importlib-metadata for tech:cherrypy: PyPI requires_dist of cherrypy@18.10.0: importlib-metadata; python_version <= "3.7" (source: https://pypi.org/pypi/cherrypy/json).'
    source_url: https://pypi.org/pypi/cherrypy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:cherrypy: PyPI requires_dist of cherrypy@18.10.0: sphinx; extra == "docs" (source: https://pypi.org/pypi/cherrypy/json).'
    source_url: https://pypi.org/pypi/cherrypy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:docutils for tech:cherrypy: PyPI requires_dist of cherrypy@18.10.0: docutils; extra == "docs" (source: https://pypi.org/pypi/cherrypy/json).'
    source_url: https://pypi.org/pypi/cherrypy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pyopenssl for tech:cherrypy: PyPI requires_dist of cherrypy@18.10.0: pyOpenSSL; extra == "ssl" (source: https://pypi.org/pypi/cherrypy/json).'
    source_url: https://pypi.org/pypi/cherrypy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:cherrypy: PyPI requires_dist of cherrypy@18.10.0: pytest>=5.3.5; extra == "testing" (source: https://pypi.org/pypi/cherrypy/json).'
    source_url: https://pypi.org/pypi/cherrypy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:cherrypy: PyPI requires_dist of cherrypy@18.10.0: pytest-cov; extra == "testing" (source: https://pypi.org/pypi/cherrypy/json).'
    source_url: https://pypi.org/pypi/cherrypy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:requests-toolbelt for tech:cherrypy: PyPI requires_dist of cherrypy@18.10.0: requests-toolbelt; extra == "testing" (source: https://pypi.org/pypi/cherrypy/json).'
    source_url: https://pypi.org/pypi/cherrypy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:setuptools for tech:cherrypy: PyPI requires_dist of cherrypy@18.10.0: setuptools; extra == "testing" (source: https://pypi.org/pypi/cherrypy/json).'
    source_url: https://pypi.org/pypi/cherrypy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/cherrypy/json). pypi releases: major 0 last published 2015-03-24; major 6 first published 2016-06-06; zero publishes since || pypi releases: major 2 l…'
    source_url: https://pypi.org/pypi/cherrypy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official CherryPy releases."
  - "Current release cadence was not pinned in this revision."
spec:
  domain: "http_web_backend"
  primary_languages: ["Python"]
  rendering_or_execution_model: "Object-dispatch WSGI-style engine with built-in multithreaded HTTP server"
  install_command: "pip install cherrypy"
  routing_model: "object_dispatch"
  deployment_targets: ["linux", "macos", "windows", "docker"]
  built_in_capabilities: ["object_dispatch", "http_server", "sessions", "caching", "templating_tools"]
---

# CherryPy

## Overview
CherryPy is an object-oriented Python web framework. Python classes and attributes exposed on a root object become web services, dispatched to URL paths by CherryPy's engine over its built-in multithreaded server, with a WSGI interface for other servers.

Tools plug in concerns such as sessions, caching, authentication, and encoding around that dispatch model.

## When to use
- You expose Python objects as web endpoints and want CherryPy's object dispatch and built-in server model.
- You maintain an existing CherryPy service that relies on its tools for sessions, caching, and authentication.

## When to avoid
- You are starting a new API and prefer a leaner microframework or a full-stack framework with faster releases.
- Your endpoints need framework-managed async IO rather than CherryPy's thread-per-request server.

## Installation and setup
```bash
pip install cherrypy
```

## Configuration and usage
Expose a Python class method as a web page and start CherryPy:

```python
import cherrypy

class Hello:
    @cherrypy.expose
    def index(self):
        return "Hello from CherryPy"


if __name__ == "__main__":
    cherrypy.quickstart(Hello())
```

## Limitations and trade-offs
- Object dispatch is elegant but exposes attribute names as URLs, so design the exposed tree deliberately.
- Release cadence is slow and conventions predate modern Python web stacks.
- Thread-per-request serving is simple, but async workloads need a different model.

## Security and trust
- CherryPy serves HTTP from Python objects: keep authentication and session tools configured, validate exposed attributes, and patch the engine and dependencies.
- Only expose intended attributes, configure session and auth tools explicitly, and front production with TLS.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- CherryPy versions semantically on the 18.x line; pin a minor and test dispatch and tool configuration per upgrade.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | CherryPy is distributed under the BSD 3-Clause License in the cherrypy/cherrypy repository. | https://github.com/cherrypy/cherrypy | 2026-12-11 |
| `ev-002` | Official CherryPy documentation covers the engine, object dispatch, configuration, tools, sessions, caching, and deployment. | https://docs.cherrypy.dev/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official CherryPy releases. Current release cadence was not pinned in this revision.
