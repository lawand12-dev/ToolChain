---
schema_version: "2.0.0"
id: "tech:graphql-tag"
record_revision: 3
kind: "library"
name: "GraphQL Tag"
aliases: []
summary: "GraphQL template literal parser for gql queries."
primary_category: "application-engineering"
subcategory: "state-data-fetching"
tags: ["open-source"]
external_ids: {npm_package: "graphql-tag", github_repo: "apollographql/graphql-tag"}
links:
  official_site: null
  documentation: "https://github.com/apollographql/graphql-tag/blob/HEAD/README.md"
  repository: "https://github.com/apollographql/graphql-tag"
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
  note: "Listed on the npm registry at version 2.13.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.13.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2016-06-24"}, {major: "1", status: "unknown", released_at: "2016-11-23"}, {major: "2", status: "current", released_at: "2017-03-27"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: GraphQL template literal parser for gql queries."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:apollo-client"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "graphql-tag parses GraphQL documents into ASTs consumed by Apollo Client."
    status: "conditional"
    evidence_ids: ["ev-005"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "graphql-tag ships TypeScript declarations, so TypeScript projects can consume it with typed imports."
    status: "conditional"
    evidence_ids: ["ev-003"]
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official apollographql/graphql-tag LICENSE file states MIT License terms for GraphQL Tag.", source_url: "https://raw.githubusercontent.com/apollographql/graphql-tag/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official apollographql/graphql-tag release v2.13.0 publishes GraphQL Tag version 2.13.0.", source_url: "https://github.com/apollographql/graphql-tag/releases/tag/v2.13.0", source_tier: "tier1_official_primary", version_scope: "2.13.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official apollographql/graphql-tag package.json at HEAD defines the GraphQL Tag package metadata.", source_url: "https://raw.githubusercontent.com/apollographql/graphql-tag/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official apollographql/graphql-tag repository hosts the GraphQL Tag source code."
    source_url: "https://github.com/apollographql/graphql-tag"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official apollographql/graphql-tag package.json lists tslib ^2.1.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/apollographql/graphql-tag/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "graphql-tag"
  install_command: "npm install graphql-tag"
  module_formats: ["esm", "cjs"]
maintainer:
  name: jnwng
  type: unknown
---

# GraphQL Tag

## Overview
GraphQL template literal parser for gql queries.

## When to use
- You are working on a npm project and need: GraphQL template literal parser for gql queries.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install graphql-tag
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.13.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists graphql-tag version 2.13.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/graphql-tag | 2026-12-12 |
| `ev-002` | Demand evidence: 24,320,537 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/graphql-tag | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
