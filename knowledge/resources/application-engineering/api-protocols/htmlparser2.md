---
schema_version: "2.0.0"
id: "tech:htmlparser2"
record_revision: 3
kind: "library"
name: "htmlparser2"
aliases: []
summary: htmlparser2 is a fast and forgiving HTML/XML parser, described as the fastest HTML parser, with a callback interface for consuming documents.
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "htmlparser2", github_repo: "fb55/htmlparser2"}
links:
  official_site: null
  documentation: "https://github.com/fb55/htmlparser2/blob/HEAD/README.md"
  repository: "https://github.com/fb55/htmlparser2"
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
  note: "Listed on the npm registry at version 12.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"12.0.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2011-08-28"},{"major":"2","status":"eol","released_at":"2011-11-27","snapshot_path":"knowledge/versions/tech-htmlparser2/2.md","migration_url":"https://registry.npmjs.org/htmlparser2"},{"major":"3","status":"eol","released_at":"2013-03-31","snapshot_path":"knowledge/versions/tech-htmlparser2/3.md","migration_url":"https://registry.npmjs.org/htmlparser2"},{"major":"4","status":"eol","released_at":"2019-08-02","snapshot_path":"knowledge/versions/tech-htmlparser2/4.md","migration_url":"https://registry.npmjs.org/htmlparser2"},{"major":"5","status":"eol","released_at":"2020-10-03","snapshot_path":"knowledge/versions/tech-htmlparser2/5.md","migration_url":"https://registry.npmjs.org/htmlparser2"},{"major":"6","status":"eol","released_at":"2020-12-08","snapshot_path":"knowledge/versions/tech-htmlparser2/6.md","migration_url":"https://registry.npmjs.org/htmlparser2"},{"major":"7","status":"eol","released_at":"2021-08-20","snapshot_path":"knowledge/versions/tech-htmlparser2/7.md","migration_url":"https://registry.npmjs.org/htmlparser2"},{"major":"8","status":"eol","released_at":"2022-04-23","snapshot_path":"knowledge/versions/tech-htmlparser2/8.md","migration_url":"https://registry.npmjs.org/htmlparser2"},{"major":"9","status":"unknown","released_at":"2023-05-10"},{"major":"10","status":"unknown","released_at":"2024-12-24"},{"major":"11","status":"unknown","released_at":"2026-03-19"},{"major":"12","status":"current","released_at":"2026-03-20"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Fast & forgiving HTML/XML parser."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:entities
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:cheerio"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Cheerio builds jQuery-style HTML manipulation on parsing performed by htmlparser2."
    status: "verified"
    evidence_ids: ["ev-008"]
  - target_id: "tech:parse5"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both parse HTML in JavaScript, while htmlparser2 is a fast forgiving parser and parse5 implements the HTML5 specification algorithm."
    status: "conditional"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official htmlparser2 LICENSE file contains MIT-style permission terms for htmlparser2.", source_url: "https://raw.githubusercontent.com/fb55/htmlparser2/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "12.0.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official htmlparser2 README describes htmlparser2 as the fast and forgiving HTML and XML parser.", source_url: "https://github.com/fb55/htmlparser2/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official htmlparser2 package.json defines htmlparser2 version 12.0.0.", source_url: "https://raw.githubusercontent.com/fb55/htmlparser2/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "12.0.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official fb55/htmlparser2 releases page publishes the project versioned release history."
    source_url: "https://github.com/fb55/htmlparser2/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official htmlparser2 package.json lists entities ^9.0.0 under dependencies."
    source_url: "https://raw.githubusercontent.com/fb55/htmlparser2/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "12.0.0"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official fb55/htmlparser2 releases page lists published releases used to track the current release line."
    source_url: "https://github.com/fb55/htmlparser2/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/fb55/htmlparser2). README: ''The fast & forgiving HTML/XML parser.'' ''htmlparser2 is the fastest HTML parser'' ''htmlparser2 itself provides a callback interface that allows…'
    source_url: https://github.com/fb55/htmlparser2
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: "ev-008"
    claim: "Official Cheerio website presents Cheerio for parsing and manipulating HTML and XML in JavaScript."
    source_url: "https://cheerio.js.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official inikulin/parse5 repository publishes the parse5 HTML parser source code."
    source_url: "https://github.com/inikulin/parse5"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "htmlparser2"
  install_command: "npm install htmlparser2"
  module_formats: ["esm"]
maintainer:
  name: fb55
  type: unknown
---

# htmlparser2

## Overview
Fast & forgiving HTML/XML parser.

## When to use
- You are working on a npm project and need: Fast & forgiving HTML/XML parser.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install htmlparser2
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
- Latest stable recorded at creation: 12.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists htmlparser2 version 12.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/htmlparser2 | 2026-12-12 |
| `ev-002` | Demand evidence: 155,593,067 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/htmlparser2 | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
