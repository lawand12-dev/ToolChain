---
schema_version: "2.0.0"
id: "tech:arg"
record_revision: 4
kind: "library"
name: "arg"
aliases: []
summary: "Unopinionated, no-frills CLI argument parser."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {npm_package: "arg", github_repo: "vercel/arg"}
links:
  official_site: null
  documentation: https://npmjs.com/arg
  repository: "https://github.com/vercel/arg"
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
  note: "Listed on the npm registry at version 5.0.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "5.0.2", lts: null, tracked_majors: [{"major": "5", "status": "current", "released_at": "2020-11-17"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Unopinionated, no-frills CLI argument parser."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:yargs", relation: "alternative_to", status: "conditional", conditions: "Arg is an unopinionated no-frills CLI argument parser, while Yargs builds interactive CLI tools with demand and option definitions.", evidence_ids: ["ev-001"]}
  - {target_id: "tech:commander", relation: "alternative_to", status: "conditional", conditions: "Both parse CLI arguments in Node.js; arg is an unopinionated no-frills parser while Commander provides a fuller CLI framework with subcommands.", evidence_ids: ["ev-003", "ev-007"]}
  - {target_id: "tech:nodejs", relation: "works_with", status: "verified", conditions: "arg is a Node.js CLI argument parser library configured with plain option definitions.", evidence_ids: ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official vercel/arg LICENSE.md file states the MIT license terms for the project.", source_url: "https://raw.githubusercontent.com/vercel/arg/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official vercel/arg release 5.0.2 confirms version 5.0.2 of arg is published.", source_url: "https://github.com/vercel/arg/releases/tag/5.0.2", source_tier: "tier1_official_primary", version_scope: "5.0.2", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official vercel/arg README describes arg as an unopinionated, no-frills CLI argument parser for Node.js.", source_url: "https://raw.githubusercontent.com/vercel/arg/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official vercel/arg repository is the source repository for the arg CLI argument parser.", source_url: "https://github.com/vercel/arg", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official vercel/arg releases page publishes the 5.x release history for arg."
    source_url: "https://github.com/vercel/arg/releases"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official vercel/arg tags page lists the 5.0.2 tag for arg."
    source_url: "https://github.com/vercel/arg/tags"
    source_tier: "tier1_official_primary"
    version_scope: "5.0.2"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official tj/commander.js repository presents Commander as a Node.js CLI framework with option parsing and subcommands."
    source_url: "https://github.com/tj/commander.js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "arg"
  install_command: "npm install arg"
  module_formats: ["cjs"]
maintainer:
  name: vercel-release-bot
  type: unknown
---

# arg

## Overview
Unopinionated, no-frills CLI argument parser.

## When to use
- You are working on a npm project and need: Unopinionated, no-frills CLI argument parser.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install arg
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
- Latest stable recorded at creation: 5.0.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists arg version 5.0.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/arg | 2026-12-12 |
| `ev-002` | Demand evidence: 143,902,533 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/arg | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
