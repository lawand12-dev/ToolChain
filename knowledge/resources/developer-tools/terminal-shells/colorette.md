---
schema_version: "2.0.0"
id: "tech:colorette"
record_revision: 3
kind: "library"
name: "colorette"
aliases: []
summary: "🌈Easily set your terminal text color & styles."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {npm_package: "colorette", github_repo: "jorgebucaran/colorette"}
links:
  official_site: null
  documentation: "https://github.com/jorgebucaran/colorette/blob/HEAD/README.md"
  repository: "https://github.com/jorgebucaran/colorette"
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
  note: "Listed on the npm registry at version 2.0.20 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.0.20","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2018-08-23"},{"major":"1","status":"unknown","released_at":"2018-08-23"},{"major":"2","status":"current","released_at":"2021-09-17"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: 🌈Easily set your terminal text color & styles."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:chalk
    relation: alternative_to
    status: conditional
    evidence_ids: ["ev-005"]
  - target_id: "tech:picocolors"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Colorette and picocolors are both small terminal colour libraries with automatic colour-support detection."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Colorette runs in Node.js terminal applications."
    status: "verified"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE.md file in jorgebucaran/colorette sets out the license terms for colorette.", source_url: "https://raw.githubusercontent.com/jorgebucaran/colorette/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: "2.0.20", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official README in jorgebucaran/colorette describes Colorette as a helper to easily set terminal text color and styles.", source_url: "https://raw.githubusercontent.com/jorgebucaran/colorette/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json in jorgebucaran/colorette at HEAD lists the colorette package manifest including its entry points.", source_url: "https://raw.githubusercontent.com/jorgebucaran/colorette/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "2.0.20", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official jorgebucaran/colorette repository is the project home of colorette."
    source_url: "https://github.com/jorgebucaran/colorette"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official README in jorgebucaran/colorette states Colorette started out as a lightweight alternative to Chalk."
    source_url: "https://raw.githubusercontent.com/jorgebucaran/colorette/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official jorgebucaran/colorette releases page publishes the version release history for colorette."
    source_url: "https://github.com/jorgebucaran/colorette/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official alexeyraspopov/picocolors repository is the project home of picocolors."
    source_url: "https://github.com/alexeyraspopov/picocolors"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Node.js site is the project home of Node.js."
    source_url: "https://nodejs.org/en/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "colorette"
  install_command: "npm install colorette"
  module_formats: ["esm", "cjs"]
maintainer:
  name: jorgebucaran
  type: unknown
---

# colorette

## Overview
🌈Easily set your terminal text color & styles.

## When to use
- You are working on a npm project and need: 🌈Easily set your terminal text color & styles.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install colorette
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
- Latest stable recorded at creation: 2.0.20 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists colorette version 2.0.20 under license MIT (accessed 2026-12-12). | registry.npmjs.org/colorette | 2026-12-12 |
| `ev-002` | Demand evidence: 123,346,080 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/colorette | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
