---
schema_version: "2.0.0"
id: "tech:graphql-http"
record_revision: 3
kind: "library"
name: "graphql-http"
aliases: []
summary: "Simple, pluggable, zero-dependency, GraphQL over HTTP spec compliant server, client and audit suite."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "graphql-http", github_repo: "graphql/graphql-http"}
links:
  official_site: null
  documentation: https://graphql-http.com
  repository: "https://github.com/graphql/graphql-http"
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
  note: "Listed on the npm registry at version 1.23.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"1.23.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2016-05-26"},{"major":"1","status":"current","released_at":"2022-08-04"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Simple, pluggable, zero-dependency, GraphQL over HTTP spec compliant server, client and audit suite."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:express
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:fastify
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:koa
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: tech:netlify
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE.md file in the graphql/graphql-http repository at tag v1.23.1 states MIT terms for graphql-http.", source_url: "https://github.com/graphql/graphql-http/blob/v1.23.1/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official graphql/graphql-http repository hosts the graphql-http project source and release history.", source_url: "https://github.com/graphql/graphql-http", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official graphql/graphql-http package manifest at tag v1.23.1 defines the graphql-http package configuration.", source_url: "https://github.com/graphql/graphql-http/blob/v1.23.1/package.json", source_tier: "tier1_official_primary", version_scope: "1.23.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official graphql/graphql-http repository is maintained under its graphql owner on GitHub."
    source_url: "https://github.com/graphql/graphql-http"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official graphql/graphql-http repository provides the graphql-http project documentation and README."
    source_url: "https://github.com/graphql/graphql-http"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official graphql/graphql-http README: Readme has a dedicated integration example section \"with express\"."
    source_url: "https://raw.githubusercontent.com/graphql/graphql-http/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official graphql/graphql-http README: Readme has a dedicated integration example section \"with fastify\"."
    source_url: "https://raw.githubusercontent.com/graphql/graphql-http/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official graphql/graphql-http README: Readme has a dedicated integration example section \"with koa\"."
    source_url: "https://raw.githubusercontent.com/graphql/graphql-http/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official graphql/graphql-http README: Readme has a dedicated integration example section \"with netlify functions\"."
    source_url: "https://raw.githubusercontent.com/graphql/graphql-http/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official graphql/graphql-http releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/graphql/graphql-http/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "graphql-http"
  install_command: "npm install graphql-http"
  module_formats: ["esm", "cjs"]
maintainer:
  name: benjie
  type: unknown
---

# graphql-http

## Overview
Simple, pluggable, zero-dependency, GraphQL over HTTP spec compliant server, client and audit suite.

## When to use
- You are working on a npm project and need: Simple, pluggable, zero-dependency, GraphQL over HTTP spec compliant server, client and audit suite.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install graphql-http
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
- Latest stable recorded at creation: 1.23.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists graphql-http version 1.23.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/graphql-http | 2026-12-12 |
| `ev-002` | Demand evidence: 2,580,955 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/graphql-http | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
