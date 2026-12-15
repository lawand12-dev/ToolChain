---
schema_version: "2.0.0"
id: "tech:pptxgenjs"
record_revision: 3
kind: "library"
name: "PptxGenJS"
aliases: []
summary: "PowerPoint .pptx generator library for JavaScript."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "pptxgenjs", github_repo: "gitbrent/PptxGenJS"}
links:
  official_site: "https://gitbrent.github.io/PptxGenJS/"
  documentation: "https://github.com/gitbrent/PptxGenJS/blob/HEAD/README.md"
  repository: "https://github.com/gitbrent/PptxGenJS"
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
  note: "Listed on the npm registry at version 4.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.0.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2016-09-03"},{"major":"2","status":"eol","released_at":"2018-01-24","snapshot_path":"knowledge/versions/tech-pptxgenjs/2.md","migration_url":"https://registry.npmjs.org/pptxgenjs"},{"major":"3","status":"unknown","released_at":"2020-01-03"},{"major":"4","status":"current","released_at":"2025-05-04"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: PowerPoint .pptx generator library for JavaScript."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:types-node
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "PptxGenJS package.json exports TypeScript types alongside ESM and CJS builds."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "PptxGenJS runs in Node.js and browsers to create PowerPoint presentations from JavaScript."
    status: "verified"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official gitbrent/PptxGenJS LICENSE file is the license text for PptxGenJS (MIT).", source_url: "https://github.com/gitbrent/PptxGenJS/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official gitbrent/PptxGenJS release v4.0.1 confirms version 4.0.1 of PptxGenJS.", source_url: "https://github.com/gitbrent/PptxGenJS/releases/tag/v4.0.1", source_tier: "tier1_official_primary", version_scope: "4.0.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json at HEAD declares PptxGenJS: Create JavaScript PowerPoint Presentations.", source_url: "https://github.com/gitbrent/PptxGenJS/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official GitHub repository gitbrent/PptxGenJS is the upstream source repository for PptxGenJS."
    source_url: "https://github.com/gitbrent/PptxGenJS"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official package.json at HEAD lists @types/node among PptxGenJS's dependency fields."
    source_url: "https://github.com/gitbrent/PptxGenJS/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official README at HEAD is the project README for PptxGenJS in the gitbrent/PptxGenJS repository."
    source_url: "https://github.com/gitbrent/PptxGenJS/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "pptxgenjs"
  install_command: "npm install pptxgenjs"
  module_formats: ["esm", "cjs"]
maintainer:
  name: brentely
  type: unknown
---

# PptxGenJS

## Overview
PowerPoint .pptx generator library for JavaScript.

## When to use
- You are working on a npm project and need: PowerPoint .pptx generator library for JavaScript.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install pptxgenjs
```

## Configuration and usage
See the upstream documentation at https://gitbrent.github.io/PptxGenJS/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists pptxgenjs version 4.0.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/pptxgenjs | 2026-12-12 |
| `ev-002` | Demand evidence: 8,115,412 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/pptxgenjs | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
