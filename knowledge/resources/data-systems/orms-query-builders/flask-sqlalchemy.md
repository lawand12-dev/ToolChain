---
schema_version: "2.0.0"
id: "tech:flask-sqlalchemy"
record_revision: 2
kind: "library"
name: "Flask-SQLAlchemy"
aliases: []
summary: "Add SQLAlchemy support to your Flask application."
primary_category: "data-systems"
subcategory: "orms-query-builders"
tags: ["open-source"]
external_ids: {pypi_package: "Flask-SQLAlchemy", github_repo: "pallets-eco/flask-sqlalchemy"}
links:
  official_site: "https://flask-sqlalchemy.palletsprojects.com"
  documentation: https://flask-sqlalchemy.readthedocs.io
  repository: "https://github.com/pallets-eco/flask-sqlalchemy"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD License", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD License licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 3.1.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.1.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2010-06-02"},{"major":"1","status":"eol","released_at":"2013-07-20","snapshot_path":"knowledge/versions/tech-flask-sqlalchemy/1.md","migration_url":"https://pypi.org/pypi/Flask-SQLAlchemy/json"},{"major":"2","status":"eol","released_at":"2014-08-29","snapshot_path":"knowledge/versions/tech-flask-sqlalchemy/2.md","migration_url":"https://pypi.org/pypi/Flask-SQLAlchemy/json"},{"major":"3","status":"current","released_at":"2022-10-04"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Add SQLAlchemy support to your Flask application."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:flask
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:sqlalchemy
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists Flask-SQLAlchemy version 3.1.1 under license BSD License (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/Flask-SQLAlchemy/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.1.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 13,154,692 PyPI downloads last month (pypistats.org); ORM/driver territory surfaced via Context.dev web-search (pythondataengineering.net ORM roundup).", "source_url": "https://pypistats.org/packages/flask-sqlalchemy", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms Flask-SQLAlchemy module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/Flask-SQLAlchemy/json","source_tier":"tier2_registry_advisory","version_scope":"3.1.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:flask-sqlalchemy: versions.tracked_majors (source: https://pypi.org/pypi/Flask-SQLAlchemy/json).'
    source_url: https://pypi.org/pypi/Flask-SQLAlchemy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:flask-sqlalchemy: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/pallets-eco/flask-sqlalchemy).'
    source_url: https://github.com/pallets-eco/flask-sqlalchemy
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:flask for tech:flask-sqlalchemy: PyPI requires_dist of Flask-SQLAlchemy@3.1.1: flask>=2.2.5 (source: https://pypi.org/pypi/Flask-SQLAlchemy/json).'
    source_url: https://pypi.org/pypi/Flask-SQLAlchemy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:sqlalchemy for tech:flask-sqlalchemy: PyPI requires_dist of Flask-SQLAlchemy@3.1.1: sqlalchemy>=2.0.16 (source: https://pypi.org/pypi/Flask-SQLAlchemy/json).'
    source_url: https://pypi.org/pypi/Flask-SQLAlchemy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/Flask-SQLAlchemy/json). pypi releases: major 0 last published 2012-04-09; major 1 first published 2013-07-20; zero publishes since || pypi releases: m…'
    source_url: https://pypi.org/pypi/Flask-SQLAlchemy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "Flask-SQLAlchemy"
  install_command: "pip install Flask-SQLAlchemy"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: pallets-eco
  type: company
  url: https://github.com/pallets-eco
---

# Flask-SQLAlchemy

## Overview
Add SQLAlchemy support to your Flask application.

## When to use
- You are working on a pypi project and need: Add SQLAlchemy support to your Flask application.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install Flask-SQLAlchemy
```

## Configuration and usage
See the upstream documentation at https://flask-sqlalchemy.palletsprojects.com; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.1.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists Flask-SQLAlchemy version 3.1.1 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/Flask-SQLAlchemy/json | 2026-12-12 |
| `ev-002` | Demand evidence: 13,154,692 PyPI downloads last month (pypistats.org); ORM/driver territory surfaced via Context.dev web-search (pythondataengineering.net ORM roundup). | pypistats.org/packages/flask-sqlalchemy | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
