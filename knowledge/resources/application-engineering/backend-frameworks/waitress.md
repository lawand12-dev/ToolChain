---
schema_version: "2.0.0"
id: "tech:waitress"
record_revision: 3
kind: "library"
name: "waitress"
aliases: []
summary: Waitress is a production-quality pure-Python WSGI server with very acceptable performance, no non-stdlib dependencies, running on CPython and PyPy with HTTP/1.0 and HTTP/1.1 support.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "waitress", github_repo: "Pylons/waitress"}
links:
  official_site: "https://docs.pylonsproject.org/projects/waitress/en/latest/index.html"
  documentation: null
  repository: "https://github.com/Pylons/waitress"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Zope Public License", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Zope Public License licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 3.0.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.0.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-12-30"},{"major":"1","status":"eol","released_at":"2016-09-01","snapshot_path":"knowledge/versions/tech-waitress/1.md","migration_url":"https://pypi.org/pypi/waitress/json"},{"major":"2","status":"eol","released_at":"2021-03-08","snapshot_path":"knowledge/versions/tech-waitress/2.md","migration_url":"https://pypi.org/pypi/waitress/json"},{"major":"3","status":"current","released_at":"2024-02-04"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Waitress WSGI server."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Zope Public License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:gunicorn", relation: "alternative_to", status: "conditional", conditions: "Waitress is a WSGI server for Python applications, while Gunicorn is a Unix WSGI server supporting pre-fork workers and production deployments.", evidence_ids: ["ev-001"]}
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:docutils
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:coverage
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists waitress version 3.0.2 under license Zope Public License (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/waitress/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.0.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 8,139,170 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com).", "source_url": "https://pypistats.org/packages/waitress", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms waitress module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/waitress/json","source_tier":"tier2_registry_advisory","version_scope":"3.0.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:waitress: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/waitress/json).'
    source_url: https://pypi.org/pypi/waitress/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:waitress: PyPI requires_dist of waitress@3.0.2: Sphinx>=1.8.1; extra == "docs" (source: https://pypi.org/pypi/waitress/json).'
    source_url: https://pypi.org/pypi/waitress/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:docutils for tech:waitress: PyPI requires_dist of waitress@3.0.2: docutils; extra == "docs" (source: https://pypi.org/pypi/waitress/json).'
    source_url: https://pypi.org/pypi/waitress/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:waitress: PyPI requires_dist of waitress@3.0.2: pytest; extra == "testing" (source: https://pypi.org/pypi/waitress/json).'
    source_url: https://pypi.org/pypi/waitress/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:waitress: PyPI requires_dist of waitress@3.0.2: pytest-cov; extra == "testing" (source: https://pypi.org/pypi/waitress/json).'
    source_url: https://pypi.org/pypi/waitress/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:coverage for tech:waitress: PyPI requires_dist of waitress@3.0.2: coverage>=7.6.0; extra == "testing" (source: https://pypi.org/pypi/waitress/json).'
    source_url: https://pypi.org/pypi/waitress/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/waitress/json). pypi releases: major 0 last published 2016-04-15; major 2 first published 2020-11-27; zero publishes since || pypi releases: major 1 l…'
    source_url: https://pypi.org/pypi/waitress/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-011
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/Pylons/waitress). README.rst: ''Waitress is a production-quality pure-Python WSGI server with very acceptable performance. It has no dependencies except ones which live i…'
    source_url: https://github.com/Pylons/waitress
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "waitress"
  install_command: "pip install waitress"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Pylons Project
  type: unknown
---

# waitress

## Overview
Waitress WSGI server.

## When to use
- You are working on a pypi project and need: Waitress WSGI server.

## When to avoid
- Your license policy cannot accept Zope Public License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install waitress
```

## Configuration and usage
See the upstream documentation at https://docs.pylonsproject.org/projects/waitress/en/latest/index.html; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.0.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists waitress version 3.0.2 under license Zope Public License (accessed 2026-12-12). | pypi.org/pypi/waitress/json | 2026-12-12 |
| `ev-002` | Demand evidence: 8,139,170 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com). | pypistats.org/packages/waitress | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
