---
schema_version: "2.0.0"
id: "tech:pyramid"
record_revision: 1
kind: "framework"
name: "Pyramid (Python)"
aliases: ["Pyramid"]
summary: "Python web framework emphasizing small, composable components for building everything from minimal services to large applications with explicit configuration."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["python", "open-source", "http-framework", "api-first", "extensible"]
maintainer: {name: "Pylons Project", type: "community", url: "https://docs.pylonsproject.org/projects/pyramid/"}
external_ids: {pypi_package: "pyramid", purl: "pkg:pypi/pyramid", github_repo: "Pylons/pyramid"}
links: {official_site: "https://docs.pylonsproject.org/projects/pyramid/", documentation: "https://docs.pylonsproject.org/projects/pyramid/en/latest/", repository: "https://github.com/Pylons/pyramid", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause open-source Python framework."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Pyramid is mature and configuration-first; explicit wiring is a feature, so budget time for project setup conventions."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.1"
  lts: null
  tracked_majors: [{"major": "2", "status": "current", "released_at": "2021-03-01"}]
fit:
  use_when:
    - {statement: "You build a Python WSGI service and want small composable components wired explicitly in config.", evidence_ids: ["ev-002"]}
    - {statement: "Your team prefers choosing its own ORM, templates, and auth pieces around a lean routing core.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want Django-style batteries included admin, ORM, and forms by default.", evidence_ids: ["ev-002"]}
    - {statement: "Your team expects implicit discovery instead of explicit Pyramid configuration.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Pyramid starts minimal and composes well, traded against assembling and wiring your own supporting libraries.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:python", relation: "requires", status: "verified", conditions: "Pyramid applications are written in Python.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:flask", relation: "alternative_to", status: "conditional", conditions: "Flask is a microframework with extensions; Pyramid emphasizes configuration, routing, and traversal components.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:django", relation: "alternative_to", status: "conditional", conditions: "Django bundles ORM, admin, and forms; Pyramid leaves those choices to separate libraries.", evidence_ids: ["ev-002"]}
  - target_id: tech:setuptools
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_listen"]
  trust_notes: "Pyramid apps are WSGI server code: keep secrets in environment config, pin Pyramid and plugins, and audit WSGI middleware you add."
evidence:
  - {id: "ev-001", claim: "The Pylons/pyramid repository distributes Pyramid under BSD-3-Clause terms.", source_url: "https://github.com/Pylons/pyramid", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Pyramid documentation presents Pyramid as a small, surveyable Python web framework built from composable components.", source_url: "https://docs.pylonsproject.org/projects/pyramid/en/latest/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms pyramid latest stable version 2.1 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/pyramid/json","source_tier":"tier2_registry_advisory","version_scope":"2.1","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (2) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/pyramid/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:setuptools for tech:pyramid: PyPI requires_dist of pyramid@2.1: setuptools<82 (source: https://pypi.org/pypi/pyramid/json).'
    source_url: https://pypi.org/pypi/pyramid/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable pyramid version was not pinned in this revision; check official Pyramid releases."
  - "Exact supported Python range per Pyramid release was not pinned in this revision."
spec:
  domain: "python_web_framework"
  primary_languages: ["Python"]
  rendering_or_execution_model: "WSGI framework with routed views, traversal, tweens, and explicit configuration"
  install_command: "pip install pyramid"
  routing_model: "route_map_and_traversal"
  deployment_targets: ["linux", "macos", "windows", "cloud"]
  built_in_capabilities: ["routing", "views", "tween_middleware", "asset_managed_config", "security_helpers"]
  starter_cli: null
---
# Pyramid (Python)

## Overview
Pyramid is a Python web framework from the Pylons Project.
It aims to start small and grow through components.
Configuration explicitly wires routes, views, and settings.
Views handle requests matched by routes or traversal.
Tweens wrap the WSGI pipeline for cross-cutting concerns.
Supporting libraries for ORM and templates are your choice.

For evaluation, compare Pyramid (Python) against the fit, licence, and platform conditions recorded in the frontmatter.
Recorded platforms are ["linux", "macos", "windows", "cloud"], with languages ["Python"].
The decision usually turns on fit and operating cost rather than feature lists alone.

## When to use
- Python WSGI services built from explicit components.
- Teams wanting routing without a full batteries-included stack.
- Long-lived apps that value surveyable, explicit wiring.
- Services mixing route maps with traversal-based resources.
- See the fit evidence IDs in the frontmatter for the documented basis.

- Recorded licence position: spdx: "BSD-3-Clause" (see the licence evidence in the frontmatter).
- Platform fit: ["linux", "macos", "windows", "cloud"] environments matching the languages listed above.

## When to avoid
- Django-style admin, ORM, and forms expected by default.
- Teams unwilling to choose and pin supporting libraries.
- Non-Python or non-WSGI deployment targets.
- Prototypes needing implicit magic over explicit config.

- Environments outside the recorded platforms need a different record or companion tooling.
- Teams that cannot accept the unknowns listed at the end of this record should verify them first.

## Installation and setup
Install Pyramid with pip:

```bash
pip install pyramid
```

Pin the exact version you deploy and record it with your lockfile or deployment manifest.
Verify downloads or packages come from the official source linked in the frontmatter.
Test the pinned build in staging before promoting it to production.
- Record the installation source and version in your project documentation.
- Keep a clean-environment reinstall in your release checklist.

## Configuration and usage
Wire a route and view in configuration:

```python
from pyramid.config import Configurator


def home(request):
    return {"name": request.params.get("name", "world")}


with Configurator() as config:
    config.add_route("home", "/")
    config.add_view(home, route_name="home")
    app = config.make_wsgi_app()
```
Serve the WSGI app with your production WSGI server.
Add tweens or security helpers through configuration.

- Keep secrets and credentials out of examples copied into production configuration.
- Re-test the pinned version after framework or runtime upgrades.
- Document the local setup so a second operator can reproduce the build.
Keep this example aligned with the pinned major documented in Version notes.

## Limitations and trade-offs
- ORM, templates, forms, and admin are separate choices.
- Explicit configuration adds setup ceremony to tiny apps.
- Plugin compatibility must be checked per Pyramid major.
- Hiring pool is smaller than Django and Flask pools.

- Exact latest stable pyramid version was not pinned in this revision; check official Pyramid releases.
- Exact supported Python range per Pyramid release was not pinned in this revision.

## Security and trust
- Pyramid apps run as WSGI services holding your secrets.
- Keep credentials in environment settings, not config committed to git.
- Review tween and middleware order for auth coverage.
- License claims are evidenced by ev-001; product claims by ev-002.

- Review the evidence links in the frontmatter before trusting licence or pricing claims.
- Re-check upstream advisories for the pinned version before each release.
- Treat the unknowns below as open checks, not as confirmed negatives.

## Version notes
- Pyramid majors evolve configuration and Python support.
- Pin Pyramid with chosen plugins and Python version together.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
- Check upgrade notes for route and view API changes.

- Review this record before the 180-day verification interval elapses.
- Major migrations should be rehearsed on a copy of real configuration first.
- Exact latest-stable versions are intentionally not invented where unverified.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Pyramid is BSD-3-Clause Python software in Pylons/pyramid. | https://github.com/Pylons/pyramid | 2026-12-11 |
| `ev-002` | Pyramid is a small composable Python web framework. | https://docs.pylonsproject.org/projects/pyramid/en/latest/ | 2026-12-11 |

**Unknowns:** Exact latest stable pyramid version was not pinned in this revision; check official Pyramid releases.
Exact supported Python range per Pyramid release was not pinned in this revision.
