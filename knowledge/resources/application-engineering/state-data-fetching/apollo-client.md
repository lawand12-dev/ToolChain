---
schema_version: "2.0.0"
id: "tech:apollo-client"
record_revision: 3
kind: "library"
name: "Apollo Client"
aliases: []
summary: "Apollo Client GraphQL state and data fetching for React."
primary_category: "application-engineering"
subcategory: "state-data-fetching"
tags: ["open-source"]
external_ids: {npm_package: "@apollo/client", github_repo: "apollographql/apollo-client"}
links:
  official_site: "https://www.apollographql.com/docs/react/"
  documentation: https://apollographql.com/client
  repository: "https://github.com/apollographql/apollo-client"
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
  note: "Listed on the npm registry at version 4.3.11 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "4.3.11", lts: null, tracked_majors: [{"major": "4", "status": "current", "released_at": "2025-08-21"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Apollo Client GraphQL state and data fetching for React."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:graphql-tag
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: "tech:urql"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Apollo Client and urql are both GraphQL clients; Apollo Client highlights zero-config caching while urql highlights customisable exchanges."
    status: "conditional"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official apollographql/apollo-client LICENSE file contains The MIT License text for Apollo Client.", source_url: "https://raw.githubusercontent.com/apollographql/apollo-client/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official apollographql/apollo-client release @apollo/client@4.3.11 is the @apollo/client 4.3.11 release recorded for this package.", source_url: "https://github.com/apollographql/apollo-client/releases/tag/%40apollo%2Fclient%404.3.11", source_tier: "tier1_official_primary", version_scope: "4.3.11", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official apollographql/apollo-client releases page lists the 4.x release history for this package.", source_url: "https://github.com/apollographql/apollo-client/releases", source_tier: "tier1_official_primary", version_scope: "4.x", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official package.json at tag @apollo/client@4.3.11 sets name @apollo/client, version 4.3.11, license MIT, type module, main ./dist/__cjs/core/index.cjs and module ./dist/core/index.js.", source_url: "https://raw.githubusercontent.com/apollographql/apollo-client/%40apollo%2Fclient%404.3.11/package.json", source_tier: "tier1_official_primary", version_scope: "4.3.11", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official Apollo Client README describes a GraphQL client for TypeScript, JavaScript, React, Vue, Angular and more, with caching and developer tools."
    source_url: "https://raw.githubusercontent.com/apollographql/apollo-client/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official package.json at tag @apollo/client@4.3.11 lists graphql-tag ^2.13.0 as a dependency of @apollo/client."
    source_url: "https://raw.githubusercontent.com/apollographql/apollo-client/%40apollo%2Fclient%404.3.11/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.3.11"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official package.json at tag @apollo/client@4.3.11 lists tslib ^2.3.0 as a dependency of @apollo/client."
    source_url: "https://raw.githubusercontent.com/apollographql/apollo-client/%40apollo%2Fclient%404.3.11/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.3.11"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Apollo Client React documentation is published at apollographql.com/docs/react."
    source_url: "https://www.apollographql.com/docs/react/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official urql-graphql/urql repository describes urql as a highly customisable and versatile GraphQL client for React, Preact, Vue, Solid and Svelte."
    source_url: "https://github.com/urql-graphql/urql"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@apollo/client"
  install_command: "npm install @apollo/client"
  module_formats: ["esm", "cjs"]
maintainer:
  name: phryneas
  type: unknown
---

# Apollo Client

## Overview
Apollo Client GraphQL state and data fetching for React.

## When to use
- You are working on a npm project and need: Apollo Client GraphQL state and data fetching for React.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @apollo/client
```

## Configuration and usage
See the upstream documentation at https://www.apollographql.com/docs/react/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.3.11 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @apollo/client version 4.3.11 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@apollo%2fclient | 2026-12-12 |
| `ev-002` | Demand evidence: 9,300,268 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@apollo/client | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
