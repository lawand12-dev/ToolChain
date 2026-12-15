---
schema_version: "2.0.0"
id: "tech:cheerio"
record_revision: 3
kind: "library"
name: "cheerio"
aliases: []
summary: "The fast, flexible & elegant library for parsing and manipulating HTML and XML."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "cheerio", github_repo: "cheeriojs/cheerio"}
links:
  official_site: "https://cheerio.js.org/"
  documentation: "https://cheerio.js.org/docs/intro/"
  repository: "https://github.com/cheeriojs/cheerio"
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
  note: "Listed on the npm registry at version 1.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.2.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2011-10-08"}, {major: "1", status: "current", released_at: "2024-08-09"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: The fast, flexible & elegant library for parsing and manipulating HTML and XML."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:htmlparser2
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:parse5
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:undici
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official cheeriojs/cheerio package.json lists cheerio version 1.2.0 under the MIT license.", source_url: "https://github.com/cheeriojs/cheerio/blob/v1.2.0/package.json", source_tier: "tier1_official_primary", version_scope: "1.2.0", observed_at: "2026-12-15"}
  - {"id": "ev-002", "claim": "Demand evidence: 39,481,529 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/cheerio", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {id: "ev-003", claim: "Official cheeriojs/cheerio package.json at v1.2.0 defines CJS and ESM entry points for cheerio through its type module setting, main ./dist/commonjs/index.js and module ./dist/esm/index.js fields, and require/import exports.", source_url: "https://github.com/cheeriojs/cheerio/blob/v1.2.0/package.json", source_tier: "tier1_official_primary", version_scope: "1.2.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official cheeriojs/cheerio repository contains the cheerio source and documentation."
    source_url: "https://github.com/cheeriojs/cheerio"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official cheeriojs/cheerio package.json lists htmlparser2 ^10.1.0 as a dependency of cheerio."
    source_url: "https://github.com/cheeriojs/cheerio/blob/v1.2.0/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official cheeriojs/cheerio package.json lists parse5 ^7.3.0 as a dependency of cheerio."
    source_url: "https://github.com/cheeriojs/cheerio/blob/v1.2.0/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official cheeriojs/cheerio package.json lists undici ^7.19.0 as a dependency of cheerio."
    source_url: "https://github.com/cheeriojs/cheerio/blob/v1.2.0/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "cheerio"
  install_command: "npm install cheerio"
  module_formats: ["esm"]
maintainer:
  name: fb55
  type: unknown
---

# cheerio

## Overview
The fast, flexible & elegant library for parsing and manipulating HTML and XML.

## When to use
- You are working on a npm project and need: The fast, flexible & elegant library for parsing and manipulating HTML and XML.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install cheerio
```

## Configuration and usage
See the upstream documentation at https://cheerio.js.org/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists cheerio version 1.2.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/cheerio | 2026-12-12 |
| `ev-002` | Demand evidence: 39,481,529 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/cheerio | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
