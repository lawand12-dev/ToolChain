---
schema_version: "2.0.0"
id: "tech:tweenjs-tween-js"
record_revision: 2
kind: "library"
name: "Tween.js"
aliases: []
summary: "Tweening engine for JavaScript animations and 3D scene motion."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source"]
external_ids: {npm_package: "@tweenjs/tween.js", github_repo: "tweenjs/tween"}
links:
  official_site: null
  documentation: https://github.com/tweenjs/tween.js
  repository: "https://github.com/tweenjs/tween"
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
  note: "Listed on the npm registry at version 25.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"25.0.0","lts":null,"tracked_majors":[{"major":"16","status":"eol","released_at":"2017-06-11"},{"major":"17","status":"eol","released_at":"2017-07-27","snapshot_path":"knowledge/versions/tech-tweenjs-tween-js/17.md","migration_url":"https://registry.npmjs.org/%40tweenjs%2Ftween.js"},{"major":"18","status":"eol","released_at":"2019-09-01","snapshot_path":"knowledge/versions/tech-tweenjs-tween-js/18.md","migration_url":"https://registry.npmjs.org/%40tweenjs%2Ftween.js"},{"major":"19","status":"eol","released_at":"2023-04-02","snapshot_path":"knowledge/versions/tech-tweenjs-tween-js/19.md","migration_url":"https://registry.npmjs.org/%40tweenjs%2Ftween.js"},{"major":"20","status":"eol","released_at":"2023-04-23","snapshot_path":"knowledge/versions/tech-tweenjs-tween-js/20.md","migration_url":"https://registry.npmjs.org/%40tweenjs%2Ftween.js"},{"major":"21","status":"unknown","released_at":"2023-06-23"},{"major":"22","status":"unknown","released_at":"2024-01-15"},{"major":"23","status":"unknown","released_at":"2024-01-15"},{"major":"24","status":"unknown","released_at":"2024-07-26"},{"major":"25","status":"current","released_at":"2024-07-26"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Tweening engine for JavaScript animations and 3D scene motion."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:typescript
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @tweenjs/tween.js version 25.0.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@tweenjs%2ftween.js", "source_tier": "tier2_registry_advisory", "version_scope": "25.0.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 28,271,433 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@tweenjs/tween.js", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @tweenjs/tween.js module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40tweenjs%2Ftween.js","source_tier":"tier2_registry_advisory","version_scope":"25.0.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:tweenjs-tween-js: maintainer.name, maintainer.type, links.documentation (source: https://registry.npmjs.org/%40tweenjs%2Ftween.js).'
    source_url: https://registry.npmjs.org/%40tweenjs%2Ftween.js
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40tweenjs%2Ftween.js). npm time: major 16 last published 2019-05-27; major 19 first published 2023-04-02; zero publishes since || npm time: majo…'
    source_url: https://registry.npmjs.org/%40tweenjs%2Ftween.js
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:typescript for tech:tweenjs-tween-js: README heading ''# tween.js'' + ''JavaScript (TypeScript) tweening engine for easy animations, incorporating optimised Robert Penner''s equations.'' (source:…'
    source_url: https://raw.githubusercontent.com/tweenjs/tween.js/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@tweenjs/tween.js"
  install_command: "npm install @tweenjs/tween.js"
  module_formats: ["esm", "cjs"]
maintainer:
  name: tweenjsadmin
  type: unknown
---

# Tween.js

## Overview
Tweening engine for JavaScript animations and 3D scene motion.

## When to use
- You are working on a npm project and need: Tweening engine for JavaScript animations and 3D scene motion.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @tweenjs/tween.js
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
- Latest stable recorded at creation: 25.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @tweenjs/tween.js version 25.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@tweenjs%2ftween.js | 2026-12-12 |
| `ev-002` | Demand evidence: 28,271,433 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@tweenjs/tween.js | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
