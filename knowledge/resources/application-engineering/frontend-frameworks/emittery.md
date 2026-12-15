---
schema_version: "2.0.0"
id: "tech:emittery"
record_revision: 3
kind: "library"
name: "emittery"
aliases: []
summary: Emittery is a simple and modern async event emitter that works in Node.js and the browser using a bundler.
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "emittery", github_repo: "sindresorhus/emittery"}
links:
  official_site: null
  documentation: "https://github.com/sindresorhus/emittery/blob/HEAD/readme.md"
  repository: "https://github.com/sindresorhus/emittery"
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
  note: "Listed on the npm registry at version 2.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.2.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2017-11-27"},{"major":"1","status":"unknown","released_at":"2022-09-06"},{"major":"2","status":"current","released_at":"2026-03-04"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Simple and modern async event emitter."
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
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: "tech:mitt"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are small event emitters, while emittery is async-first and mitt keeps a minimal synchronous emitter API."
    status: "conditional"
    evidence_ids: ["ev-008"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "emittery is used from JavaScript and TypeScript projects in Node.js and the browser."
    status: "verified"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official emittery license file states MIT License terms for emittery.", source_url: "https://raw.githubusercontent.com/sindresorhus/emittery/HEAD/license", source_tier: "tier1_official_primary", version_scope: "2.2.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official emittery README describes a simple and modern async event emitter that works in Node.js and the browser.", source_url: "https://github.com/sindresorhus/emittery/blob/HEAD/readme.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official emittery package.json defines emittery version 2.2.0 with MIT license metadata.", source_url: "https://raw.githubusercontent.com/sindresorhus/emittery/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "2.2.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official sindresorhus/emittery releases page publishes the project versioned release history."
    source_url: "https://github.com/sindresorhus/emittery/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official emittery README states it works in Node.js and the browser using a bundler."
    source_url: "https://raw.githubusercontent.com/sindresorhus/emittery/HEAD/readme.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official sindresorhus/emittery releases page lists published releases used to track the current release line."
    source_url: "https://github.com/sindresorhus/emittery/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/sindresorhus/emittery). README: ''Simple and modern async event emitter'' and ''It works in Node.js and the browser (using a bundler).'''
    source_url: https://github.com/sindresorhus/emittery
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: "ev-008"
    claim: "Official developit/mitt repository publishes the mitt tiny event emitter source code."
    source_url: "https://github.com/developit/mitt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official TypeScript website presents TypeScript as JavaScript with syntax for types."
    source_url: "https://www.typescriptlang.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "emittery"
  install_command: "npm install emittery"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# emittery

## Overview
Simple and modern async event emitter.

## When to use
- You are working on a npm project and need: Simple and modern async event emitter.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install emittery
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
- Latest stable recorded at creation: 2.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists emittery version 2.2.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/emittery | 2026-12-12 |
| `ev-002` | Demand evidence: 64,586,305 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/emittery | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
