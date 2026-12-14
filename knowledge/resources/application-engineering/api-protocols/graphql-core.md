---
schema_version: "2.0.0"
id: "tech:graphql-core"
record_revision: 3
kind: "library"
name: "graphql-core"
aliases: []
summary: "GraphQL-core is a Python port of GraphQL.js, the JavaScript reference implementation for GraphQL."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "graphql-core", github_repo: "graphql-python/graphql-core"}
links:
  official_site: "https://graphql-core-3.readthedocs.io/"
  documentation: null
  repository: "https://github.com/graphql-python/graphql-core"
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
  note: "Listed on the PyPI registry at version 3.3.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.3.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-11-17"},{"major":"1","status":"eol","released_at":"2016-09-26","snapshot_path":"knowledge/versions/tech-graphql-core/1.md","migration_url":"https://pypi.org/pypi/graphql-core/json"},{"major":"2","status":"unknown","released_at":"2017-10-25"},{"major":"3","status":"current","released_at":"2019-11-30"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: GraphQL-core is a Python port of GraphQL.js, the JavaScript reference implementation for GraphQL."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:strawberry-graphql", relation: "alternative_to", status: "conditional", conditions: "GraphQL-core is a Python port of the JavaScript GraphQL.js reference implementation, while Strawberry GraphQL defines schemas with Python type hints.", evidence_ids: ["ev-001"]}
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists graphql-core version 3.3.2 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/graphql-core/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.3.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 83,853,434 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/graphql-core", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms graphql-core module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/graphql-core/json","source_tier":"tier2_registry_advisory","version_scope":"3.3.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:graphql-core: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/graphql-core/json).'
    source_url: https://pypi.org/pypi/graphql-core/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/graphql-core/json). pypi releases: major 0 last published 2016-06-21; major 2 first published 2017-10-25; zero publishes since || pypi releases: major…'
    source_url: https://pypi.org/pypi/graphql-core/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "graphql-core"
  install_command: "pip install graphql-core"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Christoph Zwerschke
  type: unknown
---

# graphql-core

## Overview
GraphQL-core is a Python port of GraphQL.js, the JavaScript reference implementation for GraphQL.

## When to use
- You are working on a pypi project and need: GraphQL-core is a Python port of GraphQL.js, the JavaScript reference implementation for GraphQL.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install graphql-core
```

## Configuration and usage
See the upstream documentation at https://graphql-core-3.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.3.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists graphql-core version 3.3.2 under license MIT (accessed 2026-12-12). | pypi.org/pypi/graphql-core/json | 2026-12-12 |
| `ev-002` | Demand evidence: 83,853,434 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/graphql-core | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
