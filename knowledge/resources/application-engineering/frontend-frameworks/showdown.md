---
schema_version: "2.0.0"
id: "tech:showdown"
record_revision: 3
kind: "library"
name: "Showdown"
aliases: []
summary: "Bidirectional Markdown to HTML converter for JavaScript."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "showdown", github_repo: "showdownjs/showdown"}
links:
  official_site: null
  documentation: "https://github.com/showdownjs/showdown/blob/HEAD/README.md"
  repository: "https://github.com/showdownjs/showdown"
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
  note: "Listed on the npm registry at version 2.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.1.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-04-12"},{"major":"1","status":"eol","released_at":"2015-05-27","snapshot_path":"knowledge/versions/tech-showdown/1.md","migration_url":"https://registry.npmjs.org/showdown"},{"major":"2","status":"current","released_at":"2022-02-16"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Bidirectional Markdown to HTML converter for JavaScript."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:commander
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:marked"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Showdown is a Markdown to HTML converter written in JavaScript, as is marked."
    status: "conditional"
    evidence_ids: ["ev-004"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Showdown's package.json declares a CommonJS entry point for Node.js use."
    status: "verified"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official showdownjs/showdown LICENSE file is the license text for Showdown (MIT).", source_url: "https://github.com/showdownjs/showdown/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official showdownjs/showdown release 2.1.0 confirms version 2.1.0 of Showdown.", source_url: "https://github.com/showdownjs/showdown/releases/tag/2.1.0", source_tier: "tier1_official_primary", version_scope: "2.1.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json at HEAD declares Showdown: A Markdown to HTML converter written in Javascript.", source_url: "https://github.com/showdownjs/showdown/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official GitHub repository showdownjs/showdown is the upstream source repository for Showdown."
    source_url: "https://github.com/showdownjs/showdown"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official package.json at HEAD lists commander among Showdown's dependency fields."
    source_url: "https://github.com/showdownjs/showdown/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official README at HEAD is the project README for Showdown in the showdownjs/showdown repository."
    source_url: "https://github.com/showdownjs/showdown/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "showdown"
  install_command: "npm install showdown"
  module_formats: ["cjs"]
maintainer:
  name: tivie
  type: unknown
---

# Showdown

## Overview
Bidirectional Markdown to HTML converter for JavaScript.

## When to use
- You are working on a npm project and need: Bidirectional Markdown to HTML converter for JavaScript.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install showdown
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
- Latest stable recorded at creation: 2.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists showdown version 2.1.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/showdown | 2026-12-12 |
| `ev-002` | Demand evidence: 1,515,680 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/showdown | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
