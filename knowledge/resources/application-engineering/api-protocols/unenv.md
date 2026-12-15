---
schema_version: "2.0.0"
id: "tech:unenv"
record_revision: 3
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
  documentation: "https://github.com/unjs/unenv/blob/HEAD/README.md"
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "unenv emulates Node.js runtime APIs so JavaScript code can run in non-Node environments such as browsers and edge workers."
    status: "conditional"
    evidence_ids: ["ev-006"]
  - target_id: "tech:cloudflare-workers"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "unenv presets emulate Node.js APIs for runtimes such as Cloudflare Workers."
    status: "conditional"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official unjs/unenv LICENSE file states MIT license terms.", source_url: "https://raw.githubusercontent.com/unjs/unenv/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official unjs/unenv release v1.10.0 confirms version 1.10.0.", source_url: "https://github.com/unjs/unenv/releases/tag/v1.10.0", source_tier: "tier1_official_primary", version_scope: "1.10.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official unenv package.json manifest at HEAD lists the package name unenv.", source_url: "https://raw.githubusercontent.com/unjs/unenv/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official unjs/unenv repository hosts the source code for unenv."
    source_url: "https://github.com/unjs/unenv"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official unenv package.json manifest at tag v1.10.0 lists consola ^3.2.3 among its runtime dependencies."
    source_url: "https://raw.githubusercontent.com/unjs/unenv/v1.10.0/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "1.10.0"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official unjs/unenv releases page publishes the 1.x release history."
    source_url: "https://github.com/unjs/unenv/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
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
