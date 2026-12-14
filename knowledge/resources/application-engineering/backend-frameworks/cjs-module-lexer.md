---
schema_version: "2.0.0"
id: "tech:cjs-module-lexer"
record_revision: 2
kind: "library"
name: "cjs-module-lexer"
aliases: []
summary: "Lexes CommonJS modules, returning their named exports metadata."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "cjs-module-lexer", github_repo: "nodejs/cjs-module-lexer"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/nodejs/cjs-module-lexer"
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
  note: "Listed on the npm registry at version 2.3.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.3.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2020-05-14"},{"major":"1","status":"unknown","released_at":"2020-11-02"},{"major":"2","status":"current","released_at":"2025-01-31"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Lexes CommonJS modules, returning their named exports metadata."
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
  - {"id": "ev-001", "claim": "npm registry lists cjs-module-lexer version 2.3.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/cjs-module-lexer", "source_tier": "tier2_registry_advisory", "version_scope": "2.3.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 172,560,929 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/cjs-module-lexer", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms cjs-module-lexer module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/cjs-module-lexer","source_tier":"tier2_registry_advisory","version_scope":"2.3.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:cjs-module-lexer: maintainer.name, maintainer.type (source: https://registry.npmjs.org/cjs-module-lexer).'
    source_url: https://registry.npmjs.org/cjs-module-lexer
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/cjs-module-lexer). npm time: major 0 last published 2020-11-01; major 2 first published 2025-01-31; zero publishes since'
    source_url: https://registry.npmjs.org/cjs-module-lexer
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:nodejs for tech:cjs-module-lexer: README heading ''# CJS Module Lexer'' + ''This project is used in Node.js core for detecting the named exports available when importing a CJS module into ESM'' (source:…'
    source_url: https://raw.githubusercontent.com/nodejs/cjs-module-lexer/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "cjs-module-lexer"
  install_command: "npm install cjs-module-lexer"
  module_formats: ["esm", "cjs"]
maintainer:
  name: guybedford
  type: unknown
---

# cjs-module-lexer

## Overview
Lexes CommonJS modules, returning their named exports metadata.

## When to use
- You are working on a npm project and need: Lexes CommonJS modules, returning their named exports metadata.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install cjs-module-lexer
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
- Latest stable recorded at creation: 2.3.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists cjs-module-lexer version 2.3.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/cjs-module-lexer | 2026-12-12 |
| `ev-002` | Demand evidence: 172,560,929 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/cjs-module-lexer | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
