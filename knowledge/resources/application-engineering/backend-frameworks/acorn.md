---
schema_version: "2.0.0"
id: "tech:acorn"
record_revision: 3
kind: "library"
name: "acorn"
aliases: []
summary: Acorn is a tiny, fast JavaScript parser written completely in JavaScript.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "acorn", github_repo: "acornjs/acorn"}
links:
  official_site: null
  documentation: "https://github.com/acornjs/acorn/blob/HEAD/README.md"
  repository: "https://github.com/acornjs/acorn"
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
  note: "Listed on the npm registry at version 8.19.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "8.19.2", lts: null, tracked_majors: [{"major": "8", "status": "current", "released_at": "2020-08-12"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: ECMAScript parser (acorn package)."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:espree", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Acorn is a tiny fast JavaScript parser written completely in JavaScript, while espree is an Esprima-compatible JavaScript parser built on Acorn.", "status": "verified", "evidence_ids": ["ev-004"]}
  - {"target_id": "tech:esprima", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Acorn is a tiny fast JavaScript parser written in JavaScript, while Esprima provides ECMAScript parsing infrastructure.", "status": "verified", "evidence_ids": ["ev-004"]}
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Acorn is written completely in JavaScript for Node.js tooling that parses JavaScript source.", "status": "verified", "evidence_ids": ["ev-007"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official package manifest at tag 8.19.2 declares the MIT license for acorn.", source_url: "https://github.com/acornjs/acorn/blob/8.19.2/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official acornjs/acorn release tag 8.19.2 confirms version 8.19.2 of acorn.", source_url: "https://github.com/acornjs/acorn/releases/tag/8.19.2", source_tier: "tier1_official_primary", version_scope: "8.19.2", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official AUTHORS file lists Acorn contributors headed by a list updated before every release.", source_url: "https://github.com/acornjs/acorn/blob/HEAD/AUTHORS", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "alternative_to tie to tech:espree documented: Acorn is a tiny fast JavaScript parser written completely in JavaScript, while espree is an Esprima-compatible JavaScript parser built on Acorn.", "source_url": "https://github.com/acornjs/acorn", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official package manifest at tag 8.19.2 declares the MIT license and repository for acorn.", source_url: "https://github.com/acornjs/acorn/blob/8.19.2/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official repository README documents Acorn community resources for the JavaScript parser."
    source_url: "https://github.com/acornjs/acorn/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/acornjs/acorn). README: ''A tiny, fast JavaScript parser, written completely in JavaScript.'''
    source_url: https://github.com/acornjs/acorn
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "acorn"
  install_command: "npm install acorn"
  module_formats: ["esm", "cjs"]
maintainer:
  name: marijn
  type: unknown
---

# acorn

## Overview
ECMAScript parser (acorn package).

## When to use
- You are working on a npm project and need: ECMAScript parser (acorn package).

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install acorn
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
- Latest stable recorded at creation: 8.19.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists acorn version 8.19.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/acorn | 2026-12-12 |
| `ev-002` | Demand evidence: 369,155,836 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/acorn | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
