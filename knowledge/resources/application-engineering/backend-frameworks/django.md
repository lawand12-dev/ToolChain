---
schema_version: "2.0.0"
id: "tech:django"
record_revision: 1
kind: "framework"
name: "Django"
aliases: ["Django Python"]
summary: "Batteries-included Python web framework providing ORM, routing, templates, auth, and an admin site for server-rendered applications and APIs."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "python", "http-framework", "orm", "routing", "fullstack"]
maintainer: {name: "Django Software Foundation", type: "foundation", url: "https://www.djangoproject.com"}
external_ids: {context7_id: "/django/django", pypi_package: "Django", purl: "pkg:pypi/django", github_repo: "django/django"}
links:
  official_site: "https://www.djangoproject.com"
  documentation: "https://docs.djangoproject.com/en/stable/"
  repository: "https://github.com/django/django"
  changelog: "https://docs.djangoproject.com/en/stable/releases/"
  security_advisories: "https://github.com/django/django/security/advisories"
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-licensed open-source Python web framework."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  note: "Long-term-support releases follow Django release policy; upgrade between LTS versions deliberately."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "6.1.4"
  tracked_majors: [{"major": "6", "status": "current", "released_at": "2025-12-03"}]
fit:
  use_when:
    - {statement: "You are building a server-rendered web application or admin-backed product that benefits from Django ORM, migrations, authentication, and forms included together.", evidence_ids: ["ev-002"]}
    - {statement: "You need mature PostgreSQL, MySQL, or SQLite data access with migrations, validation, and an ORM-backed admin without assembling separate packages.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You only need a minimal JSON microservice or ASGI API and prefer a small explicit framework over Django's full-stack conventions.", evidence_ids: ["ev-002"]}
    - {statement: "Your team standardizes on TypeScript across frontend and backend and does not want a separate Python service tier.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Django's included ORM, templates, and admin speed internal tools, but its conventional project layout constrains package structure and API-only designs.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:python", relation: "works_with", conditions: "Django applications are written in Python and use its standard HTTP and database tooling.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:postgresql", relation: "works_with", conditions: "Django ORM and migrations support PostgreSQL as a production database backend.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:sqlite", relation: "works_with", conditions: "SQLite is supported for development and small deployments through Django database settings.", status: "conditional", evidence_ids: ["ev-002"]}
  - target_id: tech:asgiref
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:sqlparse
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:argon2-cffi
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:bcrypt
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Set a secret DEBUG=False in production, restrict ALLOWED_HOSTS, rotate SECRET_KEY, and patch Django security releases promptly."
evidence:
  - id: "ev-001"
    claim: "Django is distributed under the BSD 3-Clause License in the django/django repository."
    source_url: "https://github.com/django/django"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Django documentation describes the ORM, request/response views, URL routing, templates, and the built-in admin."
    source_url: "https://docs.djangoproject.com/en/stable/topics/http/views/"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "PyPI registry confirms Django latest stable version 6.1.4 (accessed 2026-12-12)."
    source_url: https://pypi.org/pypi/Django/json
    source_tier: tier2_registry_advisory
    version_scope: "6.1.4"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: "Tracked majors (6) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://pypi.org/pypi/Django/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:asgiref for tech:django: PyPI requires_dist of Django@6.1.4: asgiref>=3.9.1 (source: https://pypi.org/pypi/Django/json).'
    source_url: https://pypi.org/pypi/Django/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:sqlparse for tech:django: PyPI requires_dist of Django@6.1.4: sqlparse>=0.5.0 (source: https://pypi.org/pypi/Django/json).'
    source_url: https://pypi.org/pypi/Django/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:argon2-cffi for tech:django: PyPI requires_dist of Django@6.1.4: argon2-cffi>=23.1.0; extra == "argon2" (source: https://pypi.org/pypi/Django/json).'
    source_url: https://pypi.org/pypi/Django/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:bcrypt for tech:django: PyPI requires_dist of Django@6.1.4: bcrypt>=4.1.1; extra == "bcrypt" (source: https://pypi.org/pypi/Django/json).'
    source_url: https://pypi.org/pypi/Django/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns: ["Exact latest stable patch version was not verified in this revision; check the official Django download page."]
spec:
  domain: "http_web_backend"
  primary_languages: ["Python"]
  rendering_or_execution_model: "WSGI/ASGI request-response with server-rendered templates"
  install_command: "python -m pip install Django"
  routing_model: "urlconf_path_converters"
  deployment_targets: ["wsgi_server", "asgi_server", "docker", "cloud"]
  built_in_capabilities: ["orm_and_migrations", "auth_and_sessions", "admin_site", "forms", "templates"]
  starter_cli: "django-admin startproject"
---

# Django

## Overview
Django is a high-level Python web framework that includes an object-relational mapper, migrations, URL routing, templates, forms, authentication, sessions, and a generated admin site. It follows a conventional model-view-template structure and favors explicit settings and reusable applications over assembling many independent components.

## When to use
- Server-rendered applications, content platforms, and internal tools that need an ORM, user management, and admin screens in one framework.
- Teams wanting a mature LTS upgrade path and a large ecosystem of reusable Django apps.

## When to avoid
- A tiny stateless JSON API where a micro-framework keeps startup, routing, and deployment simpler.
- A JavaScript/TypeScript-first product that shares types between client and server at build time.

## Installation and setup
Install Django into a Python environment and create a project:

```bash
python -m pip install Django
django-admin startproject myproject
cd myproject
python manage.py runserver
```

## Configuration and usage
Map a URL to a view in `urls.py`:

```python
from django.contrib import admin
from django.http import JsonResponse
from django.urls import path

def health(request):
    return JsonResponse({"ok": True})

urlpatterns = [path("health/", health), path("admin/", admin.site.urls)]
```

## Limitations and trade-offs
- The batteries-included scope is heavier than a micro-framework for a single endpoint service.
- Django settings, middleware order, and app registry conventions must be learned to avoid project-wide surprises.

## Security and trust
- Never run with `DEBUG=True` in production and keep `SECRET_KEY` and database credentials out of source control.
- Apply Django security releases promptly and audit third-party reusable apps before enabling their admin or auth features.

## Version notes
- Django publishes feature releases roughly annually with LTS releases supported for about three years; check the official release policy before upgrading.
- `manage.py migrate` applies the schema changes declared by model migrations; test upgrades on a database copy.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | BSD 3-Clause license | https://github.com/django/django | 2026-12-11 |
| `ev-002` | Official Django views documentation | https://docs.djangoproject.com/en/stable/topics/http/views/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Django download page.
