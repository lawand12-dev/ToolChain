---
schema_version: "2.0.0"
id: "tech:strawberry-graphql"
record_revision: 2
kind: "library"
name: "Strawberry GraphQL"
aliases: []
summary: "Modern GraphQL library for Python leveraging type hints to define schemas elegantly."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: [open-source]
external_ids: {pypi_package: "strawberry-graphql", github_repo: "sponsors/strawberry-graphql"}
links:
  official_site: "https://strawberry.rocks/"
  documentation: null
  repository: "https://github.com/sponsors/strawberry-graphql"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 0.345.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.345.3", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2019-03-01"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Modern GraphQL library for Python leveraging type hints to define schemas elegantly."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:graphql-core
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:python-dateutil
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:packaging
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:aiohttp
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: tech:protobuf
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-009"]
  - target_id: tech:python-multipart
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-010"]
  - target_id: tech:django
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-011"]
  - target_id: tech:asgiref
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-012"]
  - target_id: tech:typer
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-013"]
  - target_id: tech:pygments
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-014"]
  - target_id: tech:rich
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-015"]
  - target_id: tech:uvicorn
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-016"]
  - target_id: tech:websockets
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-017"]
  - target_id: tech:fastapi
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-018"]
  - target_id: tech:flask
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-019"]
  - target_id: tech:pydantic
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-020"]
  - target_id: tech:pyinstrument
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-021"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists strawberry-graphql version 0.345.3 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/strawberry-graphql/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.345.3", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 7,030,113 PyPI downloads last month (pypistats.org).", "source_url": "https://pypistats.org/packages/strawberry-graphql", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms strawberry-graphql module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/strawberry-graphql/json","source_tier":"tier2_registry_advisory","version_scope":"0.345.3","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:strawberry-graphql: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/strawberry-graphql/json).'
    source_url: https://pypi.org/pypi/strawberry-graphql/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:graphql-core for tech:strawberry-graphql: PyPI requires_dist of strawberry-graphql@0.345.4: graphql-core<3.4.0,>=3.3.0 (source: https://pypi.org/pypi/strawberry-graphql/json).'
    source_url: https://pypi.org/pypi/strawberry-graphql/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:python-dateutil for tech:strawberry-graphql: PyPI requires_dist of strawberry-graphql@0.345.4: python-dateutil>=2.7 (source: https://pypi.org/pypi/strawberry-graphql/json).'
    source_url: https://pypi.org/pypi/strawberry-graphql/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:strawberry-graphql: PyPI requires_dist of strawberry-graphql@0.345.4: packaging>=23 (source: https://pypi.org/pypi/strawberry-graphql/json).'
    source_url: https://pypi.org/pypi/strawberry-graphql/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship integrates_with tech:aiohttp for tech:strawberry-graphql: PyPI extra "aiohttp" of strawberry-graphql@0.345.4 optionally pulls in aiohttp<4,>=3.7.4.post0 (source: https://pypi.org/pypi/strawberry-graphql/json).'
    source_url: https://pypi.org/pypi/strawberry-graphql/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: relationship integrates_with tech:protobuf for tech:strawberry-graphql: PyPI extra "apollo-federation" of strawberry-graphql@0.345.4 optionally pulls in protobuf>=3.20 (source: https://pypi.org/pypi/strawberry-graphql/json).'
    source_url: https://pypi.org/pypi/strawberry-graphql/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-010
    claim: 'Staging draft evidence: relationship integrates_with tech:python-multipart for tech:strawberry-graphql: PyPI extra "asgi" of strawberry-graphql@0.345.4 optionally pulls in python-multipart>=0.0.7 (source: https://pypi.org/pypi/strawberry-graphql/json).'
    source_url: https://pypi.org/pypi/strawberry-graphql/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-011
    claim: 'Staging draft evidence: relationship integrates_with tech:django for tech:strawberry-graphql: PyPI extra "channels" of strawberry-graphql@0.345.4 optionally pulls in django>=5.2 (source: https://pypi.org/pypi/strawberry-graphql/json).'
    source_url: https://pypi.org/pypi/strawberry-graphql/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-012
    claim: 'Staging draft evidence: relationship integrates_with tech:asgiref for tech:strawberry-graphql: PyPI extra "channels" of strawberry-graphql@0.345.4 optionally pulls in asgiref>=3.2 (source: https://pypi.org/pypi/strawberry-graphql/json).'
    source_url: https://pypi.org/pypi/strawberry-graphql/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-013
    claim: 'Staging draft evidence: relationship integrates_with tech:typer for tech:strawberry-graphql: PyPI extra "cli" of strawberry-graphql@0.345.4 optionally pulls in typer>=0.12.4 (source: https://pypi.org/pypi/strawberry-graphql/json).'
    source_url: https://pypi.org/pypi/strawberry-graphql/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-014
    claim: 'Staging draft evidence: relationship integrates_with tech:pygments for tech:strawberry-graphql: PyPI extra "cli" of strawberry-graphql@0.345.4 optionally pulls in pygments>=2.3 (source: https://pypi.org/pypi/strawberry-graphql/json).'
    source_url: https://pypi.org/pypi/strawberry-graphql/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-015
    claim: 'Staging draft evidence: relationship integrates_with tech:rich for tech:strawberry-graphql: PyPI extra "cli" of strawberry-graphql@0.345.4 optionally pulls in rich>=12.0.0 (source: https://pypi.org/pypi/strawberry-graphql/json).'
    source_url: https://pypi.org/pypi/strawberry-graphql/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-016
    claim: 'Staging draft evidence: relationship integrates_with tech:uvicorn for tech:strawberry-graphql: PyPI extra "cli" of strawberry-graphql@0.345.4 optionally pulls in uvicorn>=0.11.6 (source: https://pypi.org/pypi/strawberry-graphql/json).'
    source_url: https://pypi.org/pypi/strawberry-graphql/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-017
    claim: 'Staging draft evidence: relationship integrates_with tech:websockets for tech:strawberry-graphql: PyPI extra "cli" of strawberry-graphql@0.345.4 optionally pulls in websockets<17,>=15.0.1 (source: https://pypi.org/pypi/strawberry-graphql/json).'
    source_url: https://pypi.org/pypi/strawberry-graphql/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-018
    claim: 'Staging draft evidence: relationship integrates_with tech:fastapi for tech:strawberry-graphql: PyPI extra "fastapi" of strawberry-graphql@0.345.4 optionally pulls in fastapi>=0.65.2 (source: https://pypi.org/pypi/strawberry-graphql/json).'
    source_url: https://pypi.org/pypi/strawberry-graphql/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-019
    claim: 'Staging draft evidence: relationship integrates_with tech:flask for tech:strawberry-graphql: PyPI extra "flask" of strawberry-graphql@0.345.4 optionally pulls in flask>=1.1 (source: https://pypi.org/pypi/strawberry-graphql/json).'
    source_url: https://pypi.org/pypi/strawberry-graphql/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-020
    claim: 'Staging draft evidence: relationship integrates_with tech:pydantic for tech:strawberry-graphql: PyPI extra "pydantic" of strawberry-graphql@0.345.4 optionally pulls in pydantic>1.6.1 (source: https://pypi.org/pypi/strawberry-graphql/json).'
    source_url: https://pypi.org/pypi/strawberry-graphql/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-021
    claim: 'Staging draft evidence: relationship integrates_with tech:pyinstrument for tech:strawberry-graphql: PyPI extra "pyinstrument" of strawberry-graphql@0.345.4 optionally pulls in pyinstrument>=4.0.0 (source: https://pypi.org/pypi/strawberry-graphql/json).'
    source_url: https://pypi.org/pypi/strawberry-graphql/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "strawberry-graphql"
  install_command: "pip install strawberry-graphql"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Patrick Arminio
  type: unknown
---

# Strawberry GraphQL

## Overview
Modern GraphQL library for Python leveraging type hints to define schemas elegantly.

## When to use
- You are working on a pypi project and need: Modern GraphQL library for Python leveraging type hints to define schemas elegantly.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install strawberry-graphql
```

## Configuration and usage
See the upstream documentation at https://strawberry.rocks/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.345.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists strawberry-graphql version 0.345.3 under license MIT (accessed 2026-12-12). | pypi.org/pypi/strawberry-graphql/json | 2026-12-12 |
| `ev-002` | Demand evidence: 7,030,113 PyPI downloads last month (pypistats.org). | pypistats.org/packages/strawberry-graphql | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
