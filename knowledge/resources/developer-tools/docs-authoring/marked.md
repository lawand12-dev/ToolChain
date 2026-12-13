---
schema_version: "2.0.0"
id: "tech:marked"
record_revision: 2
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists marked version 18.4.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/marked", "source_tier": "tier2_registry_advisory", "version_scope": "18.4.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "works_with tie to tech:dompurify documented: Marked documentation recommends DOMPurify among filtering options to sanitize marked output HTML against XSS when processing unsafe strings.", "source_url": "https://marked.js.org/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "Tracked majors (18) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/marked", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"npm registry confirms marked module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/marked","source_tier":"tier2_registry_advisory","version_scope":"18.4.1","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:marked: maintainer.name, maintainer.type, links.documentation (source: https://registry.npmjs.org/marked).'
    source_url: https://registry.npmjs.org/marked
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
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
