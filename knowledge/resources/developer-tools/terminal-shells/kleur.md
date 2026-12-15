---
schema_version: "2.0.0"
id: "tech:kleur"
record_revision: 3
kind: "library"
name: "kleur"
aliases: []
summary: "The fastest Node.js library for formatting terminal text with ANSI colors~!"
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {npm_package: "kleur", github_repo: "lukeed/kleur"}
links:
  official_site: null
  documentation: "https://github.com/lukeed/kleur/blob/HEAD/readme.md"
  repository: "https://github.com/lukeed/kleur"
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
  note: "Listed on the npm registry at version 4.1.5 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.1.5","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2018-07-08"},{"major":"1","status":"eol","released_at":"2018-07-10","snapshot_path":"knowledge/versions/tech-kleur/1.md","migration_url":"https://registry.npmjs.org/kleur"},{"major":"2","status":"eol","released_at":"2018-07-20","snapshot_path":"knowledge/versions/tech-kleur/2.md","migration_url":"https://registry.npmjs.org/kleur"},{"major":"3","status":"eol","released_at":"2018-11-15","snapshot_path":"knowledge/versions/tech-kleur/3.md","migration_url":"https://registry.npmjs.org/kleur"},{"major":"4","status":"current","released_at":"2020-06-17"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: The fastest Node.js library for formatting terminal text with ANSI colors~!"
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
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: "tech:chalk"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both format terminal text with ANSI colors, while kleur emphasizes lightweight size and chalk provides a broader styling API."
    status: "conditional"
    evidence_ids: ["ev-007"]
  - target_id: "tech:picocolors"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are small terminal color libraries, with different trade-offs in API surface and size."
    status: "conditional"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official kleur license file states MIT License terms for kleur.", source_url: "https://raw.githubusercontent.com/lukeed/kleur/HEAD/license", source_tier: "tier1_official_primary", version_scope: "4.1.5", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official kleur README presents kleur as a Node.js library for formatting terminal text with ANSI colors.", source_url: "https://github.com/lukeed/kleur/blob/HEAD/readme.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official kleur package.json defines kleur version 4.1.5.", source_url: "https://raw.githubusercontent.com/lukeed/kleur/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "4.1.5", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official lukeed/kleur releases page publishes the project versioned release history."
    source_url: "https://github.com/lukeed/kleur/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official lukeed/kleur releases page lists published releases used to track the current release line."
    source_url: "https://github.com/lukeed/kleur/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official kleur README calls kleur the fastest Node.js library for formatting terminal text with ANSI colors."
    source_url: "https://raw.githubusercontent.com/lukeed/kleur/HEAD/readme.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official chalk/chalk repository publishes the Chalk terminal styling library source code."
    source_url: "https://github.com/chalk/chalk"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official alexeyraspopov/picocolors repository publishes the picocolors terminal color library source code."
    source_url: "https://github.com/alexeyraspopov/picocolors"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "kleur"
  install_command: "npm install kleur"
  module_formats: ["esm", "cjs"]
maintainer:
  name: lukeed
  type: unknown
---

# kleur

## Overview
The fastest Node.js library for formatting terminal text with ANSI colors~!

## When to use
- You are working on a npm project and need: The fastest Node.js library for formatting terminal text with ANSI colors~!

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install kleur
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
- Latest stable recorded at creation: 4.1.5 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists kleur version 4.1.5 under license MIT (accessed 2026-12-12). | registry.npmjs.org/kleur | 2026-12-12 |
| `ev-002` | Demand evidence: 185,130,611 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/kleur | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
