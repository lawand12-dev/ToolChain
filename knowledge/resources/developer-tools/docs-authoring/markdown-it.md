---
schema_version: "2.0.0"
id: "tech:markdown-it"
record_revision: 4
kind: "library"
name: "markdown-it"
aliases: []
summary: "Markdown-it - modern pluggable markdown parser."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source"]
external_ids: {npm_package: "markdown-it", github_repo: "markdown-it/markdown-it"}
links:
  official_site: null
  documentation: "https://github.com/markdown-it/markdown-it/blob/HEAD/README.md"
  repository: "https://github.com/markdown-it/markdown-it"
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
  note: "Listed on the npm registry at version 15.0.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"15.0.3","lts":null,"tracked_majors":[{"major":"2","status":"eol","released_at":"2014-12-19"},{"major":"3","status":"eol","released_at":"2015-01-04","snapshot_path":"knowledge/versions/tech-markdown-it/3.md","migration_url":"https://registry.npmjs.org/markdown-it"},{"major":"4","status":"eol","released_at":"2015-03-12","snapshot_path":"knowledge/versions/tech-markdown-it/4.md","migration_url":"https://registry.npmjs.org/markdown-it"},{"major":"5","status":"eol","released_at":"2015-10-05","snapshot_path":"knowledge/versions/tech-markdown-it/5.md","migration_url":"https://registry.npmjs.org/markdown-it"},{"major":"6","status":"eol","released_at":"2016-02-10","snapshot_path":"knowledge/versions/tech-markdown-it/6.md","migration_url":"https://registry.npmjs.org/markdown-it"},{"major":"7","status":"eol","released_at":"2016-06-22","snapshot_path":"knowledge/versions/tech-markdown-it/7.md","migration_url":"https://registry.npmjs.org/markdown-it"},{"major":"8","status":"eol","released_at":"2016-09-16","snapshot_path":"knowledge/versions/tech-markdown-it/8.md","migration_url":"https://registry.npmjs.org/markdown-it"},{"major":"9","status":"eol","released_at":"2019-07-09","snapshot_path":"knowledge/versions/tech-markdown-it/9.md","migration_url":"https://registry.npmjs.org/markdown-it"},{"major":"10","status":"eol","released_at":"2019-09-10","snapshot_path":"knowledge/versions/tech-markdown-it/10.md","migration_url":"https://registry.npmjs.org/markdown-it"},{"major":"11","status":"eol","released_at":"2020-05-19","snapshot_path":"knowledge/versions/tech-markdown-it/11.md","migration_url":"https://registry.npmjs.org/markdown-it"},{"major":"12","status":"eol","released_at":"2020-10-14","snapshot_path":"knowledge/versions/tech-markdown-it/12.md","migration_url":"https://registry.npmjs.org/markdown-it"},{"major":"13","status":"eol","released_at":"2022-04-22","snapshot_path":"knowledge/versions/tech-markdown-it/13.md","migration_url":"https://registry.npmjs.org/markdown-it"},{"major":"14","status":"unknown","released_at":"2023-12-08"},{"major":"15","status":"current","released_at":"2026-07-30"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Markdown-it - modern pluggable markdown parser."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:highlight-js"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Markdown-it output is commonly paired with highlight.js to syntax-highlight fenced code blocks."
    status: "conditional"
    evidence_ids: ["ev-001", "ev-002"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "markdown-it ships TypeScript declarations, so TypeScript projects can consume it with typed imports."
    status: "conditional"
    evidence_ids: ["ev-003"]
  - {target_id: "tech:marked", relation: "alternative_to", status: "conditional", conditions: "Markdown-it is a modern pluggable Markdown parser, while Marked is a fast low-level Markdown compiler that converts Markdown to HTML.", evidence_ids: ["ev-001"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official markdown-it/markdown-it LICENSE file states MIT license terms for markdown-it.", source_url: "https://raw.githubusercontent.com/markdown-it/markdown-it/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official markdown-it/markdown-it release 15.0.3 publishes markdown-it version 15.0.3.", source_url: "https://github.com/markdown-it/markdown-it/releases/tag/15.0.3", source_tier: "tier1_official_primary", version_scope: "15.0.3", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official markdown-it/markdown-it package.json at HEAD defines the markdown-it package metadata.", source_url: "https://raw.githubusercontent.com/markdown-it/markdown-it/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official markdown-it/markdown-it repository hosts the markdown-it source code."
    source_url: "https://github.com/markdown-it/markdown-it"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official markdown-it/markdown-it releases page publishes the markdown-it release history."
    source_url: "https://github.com/markdown-it/markdown-it/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "markdown-it"
  install_command: "npm install markdown-it"
  module_formats: ["esm", "cjs"]
maintainer:
  name: vitaly
  type: unknown
---

# markdown-it

## Overview
Markdown-it - modern pluggable markdown parser.

## When to use
- You are working on a npm project and need: Markdown-it - modern pluggable markdown parser.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install markdown-it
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
- Latest stable recorded at creation: 15.0.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists markdown-it version 15.0.3 under license MIT (accessed 2026-12-12). | registry.npmjs.org/markdown-it | 2026-12-12 |
| `ev-002` | Demand evidence: 43,854,437 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/markdown-it | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
