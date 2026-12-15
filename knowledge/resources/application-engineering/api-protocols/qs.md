---
schema_version: "2.0.0"
id: "tech:qs"
record_revision: 3
kind: "library"
name: "qs"
aliases: []
summary: "Query string parser and stringifier supporting nested objects beyond the Node standard library."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: [open-source]
external_ids: {npm_package: "qs", github_repo: "ljharb/qs"}
links:
  official_site: null
  documentation: "https://github.com/ljharb/qs/blob/HEAD/README.md"
  repository: "https://github.com/ljharb/qs"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 6.17.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.17.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-02-04"},{"major":"1","status":"eol","released_at":"2014-08-04","snapshot_path":"knowledge/versions/tech-qs/1.md","migration_url":"https://registry.npmjs.org/qs"},{"major":"2","status":"unknown","released_at":"2014-08-25"},{"major":"3","status":"unknown","released_at":"2015-05-22"},{"major":"4","status":"unknown","released_at":"2015-07-02"},{"major":"5","status":"unknown","released_at":"2015-08-27"},{"major":"6","status":"current","released_at":"2015-11-03"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Query string parser and stringifier supporting nested objects beyond the Node standard library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Qs is a querystring parsing and stringifying library with nesting support beyond Node's flat node:querystring parser.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:body-parser", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "qs handles query-string parsing while body-parser handles request-body parsing; both integrate with Express middleware request handling.", "status": "conditional", "evidence_ids": ["ev-002", "ev-008"]}
  - {"target_id": "tech:express", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "qs parses nested query strings and Express uses qs by default for query string parsing in Node.js apps.", "status": "conditional", "evidence_ids": ["ev-002", "ev-007"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official ljharb/qs LICENSE.md contains BSD 3-Clause license terms for qs.", source_url: "https://raw.githubusercontent.com/ljharb/qs/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official qs package.json describes qs as a querystring parser that supports nesting and arrays, with a depth limit.", source_url: "https://raw.githubusercontent.com/ljharb/qs/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: Qs is a querystring parsing and stringifying library with nesting support beyond Node's flat node:querystring parser.", "source_url": "https://github.com/ljharb/qs", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official qs package.json sets main lib/index.js for the qs package.", source_url: "https://raw.githubusercontent.com/ljharb/qs/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official qs package.json declares engines node >=0.6 for the qs package maintained under the ljharb account."
    source_url: "https://raw.githubusercontent.com/ljharb/qs/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official ljharb/qs releases page publishes the qs release history used to track current majors."
    source_url: "https://github.com/ljharb/qs/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Express GitHub repository describes Express as a minimal and flexible Node.js web application framework."
    source_url: "https://github.com/expressjs/express"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official body-parser GitHub repository describes body-parser as Node.js body parsing middleware."
    source_url: "https://github.com/expressjs/body-parser"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "qs"
  install_command: "npm install qs"
  module_formats: ["cjs"]
maintainer:
  name: nlf
  type: unknown
---

# qs

## Overview
Query string parser and stringifier supporting nested objects beyond the Node standard library.

## When to use
- You are working on a npm project and need: Query string parser and stringifier supporting nested objects beyond the Node standard library.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install qs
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
- Latest stable recorded at creation: 6.17.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists qs version 6.17.2 under license BSD-3-Clause (accessed 2026-12-12). | registry.npmjs.org/qs | 2026-12-12 |
| `ev-002` | Demand evidence: 294,965,200 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/qs | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
