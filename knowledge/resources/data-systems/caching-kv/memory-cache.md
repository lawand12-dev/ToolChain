---
schema_version: "2.0.0"
id: "tech:memory-cache"
record_revision: 3
kind: "library"
name: "Memory Cache"
aliases: []
summary: "Memory-cache simple in-memory cache for Node.js."
primary_category: "data-systems"
subcategory: "caching-kv"
tags: ["open-source"]
external_ids: {npm_package: "memory-cache", github_repo: "ptarjan/node-cache"}
links:
  official_site: null
  documentation: "https://github.com/ptarjan/node-cache/blob/HEAD/README.md"
  repository: "https://github.com/ptarjan/node-cache"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-2-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-2-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 0.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.2.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2012-03-31"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Memory-cache simple in-memory cache for Node.js."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:lru-cache"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "memory-cache and lru-cache are both in-memory caches for Node.js; memory-cache is a simple store while lru-cache evicts least-recently-used entries."
    status: "conditional"
    evidence_ids: ["ev-005"]
  - target_id: "tech:node-cache"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "memory-cache and node-cache both cache values in memory in Node.js processes with different expiry and cloning semantics."
    status: "conditional"
    evidence_ids: ["ev-005"]
  - target_id: tech:nodejs
    relation: works_with
    status: conditional
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official ptarjan/node-cache LICENSE.md file states BSD license terms for Memory Cache.", source_url: "https://raw.githubusercontent.com/ptarjan/node-cache/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official ptarjan/node-cache README describes memory-cache as a simple in-memory cache for Node.js.", source_url: "https://raw.githubusercontent.com/ptarjan/node-cache/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official ptarjan/node-cache package.json at HEAD defines the Memory Cache package metadata.", source_url: "https://raw.githubusercontent.com/ptarjan/node-cache/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official ptarjan/node-cache repository hosts the Memory Cache source code."
    source_url: "https://github.com/ptarjan/node-cache"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official ptarjan/node-cache README describes Memory Cache and its purpose."
    source_url: "https://raw.githubusercontent.com/ptarjan/node-cache/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "memory-cache"
  install_command: "npm install memory-cache"
  module_formats: ["cjs"]
maintainer:
  name: ptarjan
  type: unknown
---

# Memory Cache

## Overview
Memory-cache simple in-memory cache for Node.js.

## When to use
- You are working on a npm project and need: Memory-cache simple in-memory cache for Node.js.

## When to avoid
- Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install memory-cache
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
- Latest stable recorded at creation: 0.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists memory-cache version 0.2.0 under license BSD-2-Clause (accessed 2026-12-12). | registry.npmjs.org/memory-cache | 2026-12-12 |
| `ev-002` | Demand evidence: 754,798 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/memory-cache | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
