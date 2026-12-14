---
schema_version: "2.0.0"
id: "tech:djangorestframework"
record_revision: 1
kind: "framework"
name: "Django REST Framework"
aliases: []
summary: "Powerful, flexible toolkit for building Web APIs on Django with serializers, views and auth."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: [open-source]
external_ids: {pypi_package: "djangorestframework", github_repo: "encode/django-rest-framework"}
links:
  official_site: "https://www.django-rest-framework.org"
  documentation: null
  repository: "https://github.com/encode/django-rest-framework"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 3.18.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.18.3","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-02-21"},{"major":"2","status":"unknown","released_at":"2012-10-30"},{"major":"3","status":"current","released_at":"2014-12-01"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Powerful, flexible toolkit for building Web APIs on Django with serializers, views and auth."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:django", "relation": "requires", "source_version_range": null, "target_version_range": null, "conditions": "Django REST Framework requirements list Django (5.2, 6.0, 6.1) as required, with matching Python versions.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists djangorestframework version 3.18.3 under license BSD-3-Clause (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/djangorestframework/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.18.3", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 30,902,062 PyPI downloads last month (pypistats.org).", "source_url": "https://pypistats.org/packages/djangorestframework", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "requires tie to tech:django documented: Django REST Framework requirements list Django (5.2, 6.0, 6.1) as required, with matching Python versions.", "source_url": "https://www.django-rest-framework.org/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:djangorestframework: versions.tracked_majors (source: https://pypi.org/pypi/djangorestframework/json).'
    source_url: https://pypi.org/pypi/djangorestframework/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:djangorestframework: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/encode/django-rest-framework).'
    source_url: https://github.com/encode/django-rest-framework
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/encode/django-rest-framework). README for encode/django-rest-framework describes “Powerful, flexible toolkit for building Web APIs on Django with serializers, view…'
    source_url: https://github.com/encode/django-rest-framework
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/djangorestframework/json). pypi releases: major 0 last published 2012-08-29; major 3 first published 2014-12-01; zero publishes since'
    source_url: https://pypi.org/pypi/djangorestframework/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: encode
  type: company
  url: https://github.com/encode
spec:
  domain: rest_api_toolkit
  primary_languages:
    - Python
  rendering_or_execution_model: Flexible toolkit for building Web APIs on Django with serializers, views/viewsets and routers
  install_command: pip install djangorestframework
  routing_model: viewset_routers
  deployment_targets: []
  built_in_capabilities:
    - serializers
    - authentication
    - pagination
    - browsable_api
    - viewsets
  starter_cli: null
---

# Django REST Framework

## Overview
Powerful, flexible toolkit for building Web APIs on Django with serializers, views and auth.

## When to use
- You are working on a pypi project and need: Powerful, flexible toolkit for building Web APIs on Django with serializers, views and auth.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install djangorestframework
```

## Configuration and usage
See the upstream documentation at https://www.django-rest-framework.org; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.18.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists djangorestframework version 3.18.3 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/djangorestframework/json | 2026-12-12 |
| `ev-002` | Demand evidence: 30,902,062 PyPI downloads last month (pypistats.org). | pypistats.org/packages/djangorestframework | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
