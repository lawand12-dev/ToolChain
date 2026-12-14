---
schema_version: "2.0.0"
id: "tech:node-cache"
record_revision: 2
kind: "library"
name: "Node Cache"
aliases: []
summary: "NodeCache simple in-memory caching module for Node.js."
primary_category: "data-systems"
subcategory: "caching-kv"
tags: ["open-source"]
external_ids: {npm_package: "node-cache", github_repo: "node-cache/node-cache"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/node-cache/node-cache"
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
  note: "Listed on the npm registry at version 5.1.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.1.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-10-20"},{"major":"1","status":"eol","released_at":"2014-04-09","snapshot_path":"knowledge/versions/tech-node-cache/1.md","migration_url":"https://registry.npmjs.org/node-cache"},{"major":"2","status":"eol","released_at":"2015-04-17","snapshot_path":"knowledge/versions/tech-node-cache/2.md","migration_url":"https://registry.npmjs.org/node-cache"},{"major":"3","status":"eol","released_at":"2015-05-29","snapshot_path":"knowledge/versions/tech-node-cache/3.md","migration_url":"https://registry.npmjs.org/node-cache"},{"major":"4","status":"unknown","released_at":"2016-09-20"},{"major":"5","status":"current","released_at":"2019-10-23"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: NodeCache simple in-memory caching module for Node.js."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:nodejs
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists node-cache version 5.1.2 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/node-cache", "source_tier": "tier2_registry_advisory", "version_scope": "5.1.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 6,479,181 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/node-cache", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms node-cache module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/node-cache","source_tier":"tier2_registry_advisory","version_scope":"5.1.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:node-cache: maintainer.name, maintainer.type (source: https://registry.npmjs.org/node-cache).'
    source_url: https://registry.npmjs.org/node-cache
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/node-cache). npm time: major 0 last published 2014-02-26; major 3 first published 2015-05-29; zero publishes since || npm time: major 1 last publ…'
    source_url: https://registry.npmjs.org/node-cache
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:nodejs for tech:node-cache: README heading ''# Simple and fast NodeJS internal caching.'' in node-cache repository (badge alt ''node-cache'') (source:…'
    source_url: https://raw.githubusercontent.com/node-cache/node-cache/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "node-cache"
  install_command: "npm install node-cache"
  module_formats: ["cjs"]
maintainer:
  name: erdii
  type: unknown
---

# Node Cache

## Overview
NodeCache simple in-memory caching module for Node.js.

## When to use
- You are working on a npm project and need: NodeCache simple in-memory caching module for Node.js.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install node-cache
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
- Latest stable recorded at creation: 5.1.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists node-cache version 5.1.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/node-cache | 2026-12-12 |
| `ev-002` | Demand evidence: 6,479,181 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/node-cache | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
