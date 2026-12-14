---
schema_version: "2.0.0"
id: "tech:hono-node-server"
record_revision: 2
kind: "library"
name: "Hono Node Server"
aliases: []
summary: The Hono Node Server adapter allows you to run your Hono application on Node.js using web standard APIs implemented in Node.js.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@hono/node-server", github_repo: "honojs/node-server"}
links:
  official_site: null
  documentation: https://hono.dev
  repository: "https://github.com/honojs/node-server"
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
  note: "Listed on the npm registry at version 2.1.11 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.1.11","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2023-01-07"},{"major":"1","status":"unknown","released_at":"2023-05-19"},{"major":"2","status":"current","released_at":"2026-04-21"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Node.js Adapter for Hono."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:hono
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @hono/node-server version 2.1.11 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@hono%2fnode-server", "source_tier": "tier2_registry_advisory", "version_scope": "2.1.11", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 114,100,886 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@hono%2Fnode-server", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @hono/node-server module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40hono%2Fnode-server","source_tier":"tier2_registry_advisory","version_scope":"2.1.11","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:hono-node-server: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40hono%2Fnode-server).'
    source_url: https://registry.npmjs.org/%40hono%2Fnode-server
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:hono-node-server: links.documentation (source: https://github.com/honojs/node-server).'
    source_url: https://github.com/honojs/node-server
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:hono for tech:hono-node-server: npm registry peerDependencies of @hono/node-server@2.1.12: hono@^4 || ^5.0.0-0 (source: https://registry.npmjs.org/%40hono%2Fnode-server).'
    source_url: https://registry.npmjs.org/%40hono%2Fnode-server
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40hono%2Fnode-server). npm time: major 0 last published 2023-04-27; major 2 first published 2026-03-17; zero publishes since'
    source_url: https://registry.npmjs.org/%40hono%2Fnode-server
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/honojs/node-server). README: ''This adapter @hono/node-server allows you to run your Hono application on Node.js.'' and ''It utilizes web standard APIs implemented in Node.…'
    source_url: https://github.com/honojs/node-server
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@hono/node-server"
  install_command: "npm install @hono/node-server"
  module_formats: ["esm", "cjs"]
maintainer:
  name: yusukebe
  type: unknown
---

# Hono Node Server

## Overview
Node.js Adapter for Hono.

## When to use
- You are working on a npm project and need: Node.js Adapter for Hono.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @hono/node-server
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
- Latest stable recorded at creation: 2.1.11 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @hono/node-server version 2.1.11 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@hono%2fnode-server | 2026-12-12 |
| `ev-002` | Demand evidence: 114,100,886 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@hono%2Fnode-server | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
