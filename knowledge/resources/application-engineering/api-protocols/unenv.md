---
schema_version: "2.0.0"
id: "tech:unenv"
record_revision: 2
kind: "library"
name: "unenv"
aliases: []
summary: "unenv is a framework-agnostic system that allows converting JavaScript code to be platform agnostic and work in any environment including Browsers, Workers, Node.js, or JavaScript runtime."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "unenv", github_repo: "unjs/unenv"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/unjs/unenv"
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
  note: "Listed on the npm registry at version 1.10.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"1.10.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2021-04-21"},{"major":"1","status":"current","released_at":"2022-11-15"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: unenv is a framework-agnostic system that allows converting JavaScript code to be platform agnostic and work in any environment including Browsers, Workers, Node.js, or JavaScript runtime."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:consola
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists unenv version 1.10.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/unenv", "source_tier": "tier2_registry_advisory", "version_scope": "1.10.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 53,419,620 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/unenv", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms unenv module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/unenv","source_tier":"tier2_registry_advisory","version_scope":"1.10.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:unenv: maintainer.name, maintainer.type (source: https://registry.npmjs.org/unenv).'
    source_url: https://registry.npmjs.org/unenv
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:consola for tech:unenv: npm registry dependencies of unenv@1.10.0: ^3.2.3 (source: https://registry.npmjs.org/unenv).'
    source_url: https://registry.npmjs.org/unenv
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/unenv). npm time: major 0 last published 2022-08-30; major 2 first published 2025-01-16; zero publishes since'
    source_url: https://registry.npmjs.org/unenv
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "unenv"
  install_command: "npm install unenv"
  module_formats: ["esm", "cjs"]
maintainer:
  name: pi0
  type: unknown
---

# unenv

## Overview
unenv is a framework-agnostic system that allows converting JavaScript code to be platform agnostic and work in any environment including Browsers, Workers, Node.js, or JavaScript runtime.

## When to use
- You are working on a npm project and need: unenv is a framework-agnostic system that allows converting JavaScript code to be platform agnostic and work in any environment including Browsers, Workers, Node.js, or JavaScript runtime.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install unenv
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
- Latest stable recorded at creation: 1.10.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists unenv version 1.10.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/unenv | 2026-12-12 |
| `ev-002` | Demand evidence: 53,419,620 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/unenv | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
