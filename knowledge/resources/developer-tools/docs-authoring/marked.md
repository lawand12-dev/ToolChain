---
schema_version: "2.0.0"
id: "tech:marked"
record_revision: 3
kind: "library"
name: "marked"
aliases: []
summary: "Fast, low-level Markdown compiler that converts Markdown to HTML."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: [open-source]
external_ids: {npm_package: "marked", github_repo: "markedjs/marked"}
links:
  official_site: null
  documentation: https://marked.js.org/
  repository: "https://github.com/markedjs/marked"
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
  note: "Listed on the npm registry at version 18.4.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "18.4.1", lts: null, tracked_majors: [{"major": "18", "status": "current", "released_at": "2026-04-07"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Fast, low-level Markdown compiler that converts Markdown to HTML."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-001"]
relationships:
  - {"target_id": "tech:dompurify", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Marked documentation recommends DOMPurify among filtering options to sanitize marked output HTML against XSS when processing unsafe strings.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {target_id: "tech:markdown-it", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Marked and markdown-it both convert Markdown to HTML in JavaScript; Marked is a low-level compiler while markdown-it has a pluggable parser.", status: "conditional", evidence_ids: ["ev-002", "ev-006"]}
  - {target_id: "tech:nodejs", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "The marked npm package runs in Node.js applications to convert Markdown to HTML.", status: "verified", evidence_ids: ["ev-004"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official markedjs/marked LICENSE file states contributions to this project are distributed under the MIT license.", source_url: "https://github.com/markedjs/marked/blob/master/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-002", "claim": "works_with tie to tech:dompurify documented: Marked documentation recommends DOMPurify among filtering options to sanitize marked output HTML against XSS when processing unsafe strings.", "source_url": "https://marked.js.org/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-003", claim: "Official markedjs/marked releases page publishes the Marked release history.", source_url: "https://github.com/markedjs/marked/releases", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official Marked documentation site at marked.js.org provides Marked API documentation and usage guides.", source_url: "https://marked.js.org/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official Marked site at marked.js.org documents the Marked Markdown-to-HTML compiler."
    source_url: "https://marked.js.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official markdown-it repository presents markdown-it as a Markdown parser for JavaScript."
    source_url: "https://github.com/markdown-it/markdown-it"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "marked"
  install_command: "npm install marked"
  module_formats: ["esm"]
maintainer:
  name: chjj
  type: unknown
---

# marked

## Overview
Fast, low-level Markdown compiler that converts Markdown to HTML.

## When to use
- You are working on a npm project and need: Fast, low-level Markdown compiler that converts Markdown to HTML.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install marked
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
- Latest stable recorded at creation: 18.4.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists marked version 18.4.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/marked | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
