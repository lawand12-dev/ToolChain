---
schema_version: "2.0.0"
id: "tech:global-modules"
record_revision: 3
kind: "library"
name: "global-modules"
aliases: []
summary: "The directory used by npm for globally installed npm modules."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "global-modules", github_repo: "jonschlinkert/global-modules"}
links:
  official_site: null
  documentation: "https://github.com/jonschlinkert/global-modules/blob/HEAD/README.md"
  repository: "https://github.com/jonschlinkert/global-modules"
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
  note: "Listed on the npm registry at version 2.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.0.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-03-06"},{"major":"1","status":"eol","released_at":"2017-06-28","snapshot_path":"knowledge/versions/tech-global-modules/1.md","migration_url":"https://registry.npmjs.org/global-modules"},{"major":"2","status":"current","released_at":"2018-12-15"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: The directory used by npm for globally installed npm modules."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:global-prefix
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "global-modules returns the global node_modules directory used by Node.js tooling."
    status: "verified"
    evidence_ids: ["ev-007"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "global-modules is consumed by Node.js command-line tooling written in JavaScript and TypeScript."
    status: "conditional"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official global-modules LICENSE file states MIT License terms for global-modules.", source_url: "https://raw.githubusercontent.com/jonschlinkert/global-modules/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "2.0.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official global-modules README describes global-modules as the directory used by npm for globally installed npm modules.", source_url: "https://github.com/jonschlinkert/global-modules/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official global-modules package.json defines global-modules version 2.0.0.", source_url: "https://raw.githubusercontent.com/jonschlinkert/global-modules/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "2.0.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official jonschlinkert/global-modules releases page publishes the project versioned release history."
    source_url: "https://github.com/jonschlinkert/global-modules/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official global-modules package.json lists global-prefix ^3.0.0 under dependencies."
    source_url: "https://raw.githubusercontent.com/jonschlinkert/global-modules/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "2.0.0"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official jonschlinkert/global-modules releases page lists published releases used to track the current release line."
    source_url: "https://github.com/jonschlinkert/global-modules/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Node.js website presents Node.js as a JavaScript runtime environment."
    source_url: "https://nodejs.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official TypeScript website presents TypeScript as JavaScript with syntax for types."
    source_url: "https://www.typescriptlang.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "global-modules"
  install_command: "npm install global-modules"
  module_formats: ["cjs"]
maintainer:
  name: jonschlinkert
  type: unknown
---

# global-modules

## Overview
The directory used by npm for globally installed npm modules.

## When to use
- You are working on a npm project and need: The directory used by npm for globally installed npm modules.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install global-modules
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
- Latest stable recorded at creation: 2.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists global-modules version 2.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/global-modules | 2026-12-12 |
| `ev-002` | Demand evidence: 34,302,159 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/global-modules | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
