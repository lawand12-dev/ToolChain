---
schema_version: "2.0.0"
id: "tech:cookie-parser"
record_revision: 1
kind: "library"
name: "cookie-parser"
aliases: []
summary: cookie-parser parses the Cookie header and populates req.cookies with an object keyed by the cookie names, with optional signed cookie support.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "cookie-parser", github_repo: "expressjs/cookie-parser"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/expressjs/cookie-parser"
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
  note: "Listed on the npm registry at version 1.4.7 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.4.7", lts: null, tracked_majors: [{major: "1", status: "current", released_at: "2014-05-12"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Parse HTTP request cookies."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:cookie
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists cookie-parser version 1.4.7 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/cookie-parser", "source_tier": "tier2_registry_advisory", "version_scope": "1.4.7", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 17,506,564 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/cookie-parser", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:cookie-parser: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/expressjs/cookie-parser).'
    source_url: https://github.com/expressjs/cookie-parser
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:cookie for tech:cookie-parser: npm registry dependencies of cookie-parser@1.4.7: cookie 0.7.2 (source: https://registry.npmjs.org/cookie-parser).'
    source_url: https://registry.npmjs.org/cookie-parser
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:cookie-parser: versions.tracked_majors (source: https://github.com/expressjs/cookie-parser/releases).'
    source_url: https://github.com/expressjs/cookie-parser/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/expressjs/cookie-parser). npm registry cookie-parser@1.4.7 (main/types/exports inspected) plus README for expressjs/cookie-parser describing “Parse HTTP request co…'
    source_url: https://github.com/expressjs/cookie-parser
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/expressjs/cookie-parser). README: ''Parse Cookie header and populate req.cookies with an object keyed by the cookie names. Optionally you may enable signed cookie support…'
    source_url: https://github.com/expressjs/cookie-parser
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: expressjs
  type: company
  url: https://github.com/expressjs
spec:
  package_ecosystem: npm
  package_name: cookie-parser
  install_command: npm install cookie-parser
  module_formats:
    - cjs
  runtime_requirements: Node.js with Connect/Express middleware
  tree_shakeable: null
  typescript_types: definitely_typed
  zero_dependencies: false
---

# cookie-parser

## Overview
Parse HTTP request cookies.

## When to use
- You are working on a npm project and need: Parse HTTP request cookies.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install cookie-parser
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
- Latest stable recorded at creation: 1.4.7 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists cookie-parser version 1.4.7 under license MIT (accessed 2026-12-12). | registry.npmjs.org/cookie-parser | 2026-12-12 |
| `ev-002` | Demand evidence: 17,506,564 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/cookie-parser | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
