---
schema_version: "2.0.0"
id: "tech:graphql-core"
record_revision: 4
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
  documentation: "https://graphql-core-3.readthedocs.io/en/stable/"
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - target_id: "tech:graphql"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "GraphQL-core is a Python implementation of the GraphQL specification."
    status: "verified"
    evidence_ids: ["ev-001", "ev-002"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "GraphQL-core is a Python package installed and imported in Python applications."
    status: "conditional"
    evidence_ids: ["ev-003"]
  - {target_id: "tech:strawberry-graphql", relation: "alternative_to", status: "conditional", conditions: "GraphQL-core is a Python port of the JavaScript GraphQL.js reference implementation, while Strawberry GraphQL defines schemas with Python type hints.", evidence_ids: ["ev-001"]}
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official graphql-python/graphql-core LICENSE file states MIT License terms for graphql-core.", source_url: "https://raw.githubusercontent.com/graphql-python/graphql-core/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official graphql-python/graphql-core release v3.3.2 publishes graphql-core version 3.3.2.", source_url: "https://github.com/graphql-python/graphql-core/releases/tag/v3.3.2", source_tier: "tier1_official_primary", version_scope: "3.3.2", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official graphql-python/graphql-core pyproject.toml at HEAD defines the graphql-core package metadata.", source_url: "https://raw.githubusercontent.com/graphql-python/graphql-core/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official graphql-python/graphql-core releases page publishes the graphql-core release history."
    source_url: "https://github.com/graphql-python/graphql-core/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official graphql-python/graphql-core releases page publishes the graphql-core release history."
    source_url: "https://github.com/graphql-python/graphql-core/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
