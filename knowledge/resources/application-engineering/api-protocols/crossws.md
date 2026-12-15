---
schema_version: "2.0.0"
id: "tech:crossws"
record_revision: 3
kind: "library"
name: "crossws"
aliases: []
summary: "Cross-platform WebSocket Servers for Node.js, Deno, Bun and Cloudflare Workers."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "crossws"}
links:
  official_site: "https://crossws.h3.dev"
  documentation: "https://crossws.h3.dev/guide"
  repository: "https://github.com/h3js/crossws"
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
  note: "Listed on the npm registry at version 0.4.17 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.4.17", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2023-12-06"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Cross-platform WebSocket Servers for Node.js, Deno, Bun and Cloudflare Workers."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:bun
    relation: integrates_with
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:cloudflare-workers
    relation: integrates_with
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:nodejs
    relation: integrates_with
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official h3js/crossws release v0.4.17 confirms crossws version 0.4.17.", source_url: "https://github.com/h3js/crossws/releases/tag/v0.4.17", source_tier: "tier1_official_primary", version_scope: "0.4.17", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official h3js/crossws LICENSE file states the MIT license terms for the repository.", source_url: "https://raw.githubusercontent.com/h3js/crossws/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official crossws package.json at v0.4.17 lists crossws version 0.4.17 under the MIT license.", source_url: "https://raw.githubusercontent.com/h3js/crossws/v0.4.17/package.json", source_tier: "tier1_official_primary", version_scope: "0.4.17", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official h3js/crossws repository is the canonical source repository for crossws."
    source_url: "https://github.com/h3js/crossws"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official crossws site describes adapters for integrating crossws with Bun."
    source_url: "https://crossws.h3.dev"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official crossws site describes integrating crossws with Cloudflare Workers and Durable Objects."
    source_url: "https://crossws.h3.dev"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official crossws site describes integrating crossws with Node.js manually or through uWebSockets.js."
    source_url: "https://crossws.h3.dev"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "crossws"
  install_command: "npm install crossws"
  module_formats: ["esm"]
maintainer:
  name: pi0
  type: unknown
---

# crossws

## Overview
Cross-platform WebSocket Servers for Node.js, Deno, Bun and Cloudflare Workers.

## When to use
- You are working on a npm project and need: Cross-platform WebSocket Servers for Node.js, Deno, Bun and Cloudflare Workers.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install crossws
```

## Configuration and usage
See the upstream documentation at https://crossws.h3.dev; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.4.17 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists crossws version 0.4.17 under license MIT (accessed 2026-12-12). | registry.npmjs.org/crossws | 2026-12-12 |
| `ev-002` | Demand evidence: 38,895,814 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/crossws | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
