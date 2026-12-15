---
schema_version: "2.0.0"
id: "tech:chai"
record_revision: 3
kind: "library"
name: "chai"
aliases: []
summary: "BDD/TDD assertion library for node.js and the browser."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "chai", github_repo: "chaijs/chai"}
links:
  official_site: null
  documentation: "https://www.chaijs.com/guide/"
  repository: "https://github.com/chaijs/chai"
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
  note: "Listed on the npm registry at version 6.3.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.3.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-12-07"},{"major":"1","status":"eol","released_at":"2012-05-15","snapshot_path":"knowledge/versions/tech-chai/1.md","migration_url":"https://registry.npmjs.org/chai"},{"major":"2","status":"eol","released_at":"2015-02-11","snapshot_path":"knowledge/versions/tech-chai/2.md","migration_url":"https://registry.npmjs.org/chai"},{"major":"3","status":"eol","released_at":"2015-06-03","snapshot_path":"knowledge/versions/tech-chai/3.md","migration_url":"https://registry.npmjs.org/chai"},{"major":"4","status":"unknown","released_at":"2017-05-26"},{"major":"5","status":"unknown","released_at":"2023-12-28"},{"major":"6","status":"current","released_at":"2025-08-22"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: BDD/TDD assertion library for node.js and the browser."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Chai is a BDD and TDD assertion library for Node and the browser that can be paired with any JavaScript testing framework.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:mocha", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Chai is a BDD and TDD assertion library for Node and the browser that can be paired with any JavaScript testing framework such as Mocha.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:jest", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Chai provides BDD and TDD assertions for JavaScript testing, while Jest provides a testing framework with built-in expect assertions.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official chaijs/chai LICENSE file is the MIT license text for chai.", source_url: "https://github.com/chaijs/chai/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official chaijs/chai release tag v6.3.0 confirms version 6.3.0 of chai.", source_url: "https://github.com/chaijs/chai/releases/tag/v6.3.0", source_tier: "tier1_official_primary", version_scope: "6.3.0", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: Chai is a BDD and TDD assertion library for Node and the browser that can be paired with any JavaScript testing framework.", "source_url": "https://github.com/chaijs/chai", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official package manifest at tag v6.3.0 declares type module and a main entry of ./index.js.", source_url: "https://github.com/chaijs/chai/blob/v6.3.0/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official repository README asks What is Chai? and describes the assertion library for Node and the browser."
    source_url: "https://github.com/chaijs/chai/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official package manifest at tag v6.3.0 declares chai under the MIT license with type module and main entry ./index.js."
    source_url: "https://github.com/chaijs/chai/blob/v6.3.0/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "6.3.0"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "chai"
  install_command: "npm install chai"
  module_formats: ["esm"]
maintainer:
  name: chaijs
  type: unknown
---

# chai

## Overview
BDD/TDD assertion library for node.js and the browser.

## When to use
- You are working on a npm project and need: BDD/TDD assertion library for node.js and the browser.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install chai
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
- Latest stable recorded at creation: 6.3.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists chai version 6.3.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/chai | 2026-12-12 |
| `ev-002` | Demand evidence: 235,672,257 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/chai | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
