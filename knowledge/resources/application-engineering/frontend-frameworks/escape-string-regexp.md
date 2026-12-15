---
schema_version: "2.0.0"
id: "tech:escape-string-regexp"
record_revision: 3
kind: "library"
name: "escape-string-regexp"
aliases: []
summary: escape-string-regexp escapes RegExp special characters and can escape a string inserted into the middle of a regex, for example into a character class.
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "escape-string-regexp", github_repo: "sindresorhus/escape-string-regexp"}
links:
  official_site: null
  documentation: "https://github.com/sindresorhus/escape-string-regexp/blob/HEAD/readme.md"
  repository: "https://github.com/sindresorhus/escape-string-regexp"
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
  note: "Listed on the npm registry at version 5.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.0.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2014-06-24"},{"major":"2","status":"eol","released_at":"2019-04-17","snapshot_path":"knowledge/versions/tech-escape-string-regexp/2.md","migration_url":"https://registry.npmjs.org/escape-string-regexp"},{"major":"3","status":"eol","released_at":"2020-04-07","snapshot_path":"knowledge/versions/tech-escape-string-regexp/3.md","migration_url":"https://registry.npmjs.org/escape-string-regexp"},{"major":"4","status":"unknown","released_at":"2020-04-23"},{"major":"5","status":"current","released_at":"2021-04-17"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Escape RegExp special characters."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Escape-string-regexp escapes RegExp special characters in a package whose repository requires Node.js 12 and later ESM releases.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:lodash", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "escape-string-regexp escapes RegExp special characters while lodash provides a broader utility library including escape helpers.", "status": "conditional", "evidence_ids": ["ev-007"]}
  - {"target_id": "tech:eslint", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "escape-string-regexp is used by Node.js tooling that builds regular expressions from user strings.", "status": "conditional", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official sindresorhus/escape-string-regexp package.json declares license MIT for escape-string-regexp.", source_url: "https://raw.githubusercontent.com/sindresorhus/escape-string-regexp/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official sindresorhus/escape-string-regexp release v5.0.0 confirms latest stable escape-string-regexp version 5.0.0.", source_url: "https://github.com/sindresorhus/escape-string-regexp/releases/tag/v5.0.0", source_tier: "tier1_official_primary", version_scope: "5.0.0", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: Escape-string-regexp escapes RegExp special characters in a package whose repository requires Node.js 12 and later ESM releases.", "source_url": "https://github.com/sindresorhus/escape-string-regexp", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official sindresorhus/escape-string-regexp package.json declares the escape-string-regexp package with type and exports entry fields.", source_url: "https://raw.githubusercontent.com/sindresorhus/escape-string-regexp/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official sindresorhus/escape-string-regexp repository hosts the escape-string-regexp source code."
    source_url: "https://github.com/sindresorhus/escape-string-regexp"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official sindresorhus/escape-string-regexp releases page publishes the 5.x release history used for tracked majors."
    source_url: "https://github.com/sindresorhus/escape-string-regexp/releases"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/sindresorhus/escape-string-regexp). README: ''Escape RegExp special characters'' and ''You can also use this to escape a string that is inserted into the middle of a regex,…'
    source_url: https://github.com/sindresorhus/escape-string-regexp
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "escape-string-regexp"
  install_command: "npm install escape-string-regexp"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# escape-string-regexp

## Overview
Escape RegExp special characters.

## When to use
- You are working on a npm project and need: Escape RegExp special characters.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install escape-string-regexp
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
- Latest stable recorded at creation: 5.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists escape-string-regexp version 5.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/escape-string-regexp | 2026-12-12 |
| `ev-002` | Demand evidence: 536,341,036 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/escape-string-regexp | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
