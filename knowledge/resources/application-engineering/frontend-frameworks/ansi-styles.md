---
schema_version: "2.0.0"
id: "tech:ansi-styles"
record_revision: 3
kind: "library"
name: "ansi-styles"
aliases: []
summary: "ANSI escape codes for styling strings in the terminal."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "ansi-styles", github_repo: "chalk/ansi-styles"}
links:
  official_site: null
  documentation: "https://github.com/chalk/ansi-styles/blob/HEAD/readme.md"
  repository: "https://github.com/chalk/ansi-styles"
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
  note: "Listed on the npm registry at version 7.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "7.0.0", lts: null, tracked_majors: [{"major": "7", "status": "current", "released_at": "2026-07-26"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: ANSI escape codes for styling strings in the terminal."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Ansi-styles provides ANSI escape codes for styling terminal strings in a package whose repository requires Node.js 22.", "status": "verified", "evidence_ids": ["ev-004"]}
  - {"target_id": "tech:picocolors", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Ansi-styles provides ANSI escape codes for styling terminal strings, while picocolors formats terminal output with ANSI colors.", "status": "verified", "evidence_ids": ["ev-004"]}
  - {"target_id": "tech:chalk", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "ansi-styles provides the ANSI escape codes that Chalk builds on for terminal styles.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official package.json in chalk/ansi-styles at HEAD declares ansi-styles version 7.0.0 under the MIT license.", source_url: "https://github.com/chalk/ansi-styles/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "7.0.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official ansi-styles readme describes ANSI escape codes for styling strings in the terminal and points users who want styling to Chalk.", source_url: "https://github.com/chalk/ansi-styles/blob/HEAD/readme.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official chalk/ansi-styles release v7.0.0 is published upstream for the ansi-styles package.", source_url: "https://github.com/chalk/ansi-styles/releases/tag/v7.0.0", source_tier: "tier1_official_primary", version_scope: "7.0.0", observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "works_with tie to tech:nodejs documented: Ansi-styles provides ANSI escape codes for styling terminal strings in a package whose repository requires Node.js 22.", "source_url": "https://github.com/chalk/ansi-styles", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official package.json in chalk/ansi-styles at tag v7.0.0 declares ansi-styles version 7.0.0 with type module.", source_url: "https://github.com/chalk/ansi-styles/blob/v7.0.0/package.json", source_tier: "tier1_official_primary", version_scope: "7.0.0", observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official chalk/ansi-styles releases page lists the upstream releases of the ansi-styles package."
    source_url: "https://github.com/chalk/ansi-styles/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "ansi-styles"
  install_command: "npm install ansi-styles"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# ansi-styles

## Overview
ANSI escape codes for styling strings in the terminal.

## When to use
- You are working on a npm project and need: ANSI escape codes for styling strings in the terminal.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install ansi-styles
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
- Latest stable recorded at creation: 7.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists ansi-styles version 7.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/ansi-styles | 2026-12-12 |
| `ev-002` | Demand evidence: 989,274,881 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/ansi-styles | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
