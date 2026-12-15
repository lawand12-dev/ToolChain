---
schema_version: "2.0.0"
id: "tech:he"
record_revision: 3
kind: "library"
name: "he"
aliases: []
summary: "A robust HTML entities encoder/decoder with full Unicode support."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "he", github_repo: "mathiasbynens/he"}
links:
  official_site: "https://mths.be/he"
  documentation: "https://github.com/mathiasbynens/he/blob/HEAD/README.md"
  repository: "https://github.com/mathiasbynens/he"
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
versions: {"scheme":"semver","latest_stable":"2.0.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2013-06-25"},{"major":"1","status":"eol","released_at":"2016-04-05","snapshot_path":"knowledge/versions/tech-he/1.md","migration_url":"https://registry.npmjs.org/he"},{"major":"2","status":"current","released_at":"2026-10-04"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: A robust HTML entities encoder/decoder with full Unicode support."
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
  - target_id: "tech:entities"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both handle HTML entities, while he is a standalone encoder and decoder and entities provides entity tables for parsers."
    status: "conditional"
    evidence_ids: ["ev-007"]
  - target_id: "tech:cheerio"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "he can decode HTML entities in JavaScript HTML processing workflows such as Cheerio applications."
    status: "conditional"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official he LICENSE-MIT.txt file states MIT License terms for he.", source_url: "https://raw.githubusercontent.com/mathiasbynens/he/HEAD/LICENSE-MIT.txt", source_tier: "tier1_official_primary", version_scope: "2.0.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official he README describes he as a robust HTML entity encoder and decoder written in JavaScript.", source_url: "https://github.com/mathiasbynens/he/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official he package.json defines he version 2.0.0 with MIT license metadata and an HTML entities encoder and decoder description.", source_url: "https://raw.githubusercontent.com/mathiasbynens/he/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "2.0.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official mathiasbynens/he releases page publishes the project versioned release history."
    source_url: "https://github.com/mathiasbynens/he/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official mathiasbynens/he releases page lists published releases used to track the current release line."
    source_url: "https://github.com/mathiasbynens/he/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official he README describes he as a robust HTML entity encoder and decoder written in JavaScript for use in JavaScript environments."
    source_url: "https://raw.githubusercontent.com/mathiasbynens/he/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official fb55/entities repository publishes the HTML entities library source code."
    source_url: "https://github.com/fb55/entities"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Cheerio website presents Cheerio for parsing and manipulating HTML and XML in JavaScript."
    source_url: "https://cheerio.js.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "he"
  install_command: "npm install he"
  module_formats: ["esm"]
maintainer:
  name: mathias
  type: unknown
---

# he

## Overview
A robust HTML entities encoder/decoder with full Unicode support.

## When to use
- You are working on a npm project and need: A robust HTML entities encoder/decoder with full Unicode support.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install he
```

## Configuration and usage
See the upstream documentation at https://mths.be/he; this record intentionally does not reproduce upstream API documentation.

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
| `ev-001` | npm registry lists he version 2.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/he | 2026-12-12 |
| `ev-002` | Demand evidence: 59,207,745 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/he | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
