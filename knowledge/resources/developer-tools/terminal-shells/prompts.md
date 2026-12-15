---
schema_version: "2.0.0"
id: "tech:prompts"
record_revision: 3
kind: "library"
name: "prompts"
aliases: []
summary: "Lightweight, beautiful and user-friendly prompts."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {npm_package: "prompts", github_repo: "terkelg/prompts"}
links:
  official_site: null
  documentation: "https://github.com/terkelg/prompts/blob/HEAD/readme.md"
  repository: "https://github.com/terkelg/prompts"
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
  note: "Listed on the npm registry at version 2.4.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.4.2", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2018-02-18"}, {major: "1", status: "unknown", released_at: "2018-08-27"}, {major: "2", status: "current", released_at: "2018-12-06"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Lightweight, beautiful and user-friendly prompts."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:kleur
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "prompts ships a CommonJS main entry (index.js) for Node.js command-line programs."
    status: "conditional"
    evidence_ids: ["ev-003"]
  - target_id: "tech:inquirer"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "prompts is a lightweight CLI prompt library while Inquirer.js provides a collection of interactive command-line interfaces; both collect terminal input."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official terkelg/prompts license file states MIT license terms for prompts.", source_url: "https://raw.githubusercontent.com/terkelg/prompts/HEAD/license", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official terkelg/prompts repository provides a lightweight prompt library for command-line interfaces.", source_url: "https://github.com/terkelg/prompts", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official prompts package.json sets main index.js for the prompts package.", source_url: "https://raw.githubusercontent.com/terkelg/prompts/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official prompts package.json lists author Terkel Gjervig for prompts."
    source_url: "https://raw.githubusercontent.com/terkelg/prompts/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official prompts package.json declares dependency kleur ^4.0.1 for prompts."
    source_url: "https://raw.githubusercontent.com/terkelg/prompts/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Inquirer.js GitHub repository describes a collection of common interactive command line user interfaces."
    source_url: "https://github.com/SBoudrias/Inquirer.js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "prompts"
  install_command: "npm install prompts"
  module_formats: ["cjs"]
maintainer:
  name: terkelg
  type: unknown
---

# prompts

## Overview
Lightweight, beautiful and user-friendly prompts.

## When to use
- You are working on a npm project and need: Lightweight, beautiful and user-friendly prompts.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install prompts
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
- Latest stable recorded at creation: 2.4.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists prompts version 2.4.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/prompts | 2026-12-12 |
| `ev-002` | Demand evidence: 102,741,398 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/prompts | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
