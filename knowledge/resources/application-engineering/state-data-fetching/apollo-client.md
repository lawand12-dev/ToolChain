---
schema_version: "2.0.0"
id: "tech:apollo-client"
record_revision: 2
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @apollo/client version 4.3.11 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@apollo%2fclient", "source_tier": "tier2_registry_advisory", "version_scope": "4.3.11", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 9,300,268 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@apollo/client", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "Tracked majors (4) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/%40apollo%2Fclient", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"npm registry confirms @apollo/client module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40apollo%2Fclient","source_tier":"tier2_registry_advisory","version_scope":"4.3.11","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:apollo-client: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40apollo%2Fclient).'
    source_url: https://registry.npmjs.org/%40apollo%2Fclient
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:graphql-tag for tech:apollo-client: npm registry dependencies of @apollo/client@4.3.11: ^2.13.0 (source: https://registry.npmjs.org/%40apollo%2Fclient).'
    source_url: https://registry.npmjs.org/%40apollo%2Fclient
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:tslib for tech:apollo-client: npm registry dependencies of @apollo/client@4.3.11: ^2.3.0 (source: https://registry.npmjs.org/%40apollo%2Fclient).'
    source_url: https://registry.npmjs.org/%40apollo%2Fclient
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: registry draft applied to tech:apollo-client: links.documentation (source: https://github.com/apollographql/apollo-client).'
    source_url: https://github.com/apollographql/apollo-client
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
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
