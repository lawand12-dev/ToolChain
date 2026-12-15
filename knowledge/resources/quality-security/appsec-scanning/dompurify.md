---
schema_version: "2.0.0"
id: "tech:dompurify"
record_revision: 3
kind: "library"
name: "DOMPurify"
aliases: []
summary: "DOM-only XSS sanitizer that strips malicious HTML from untrusted markup."
primary_category: "quality-security"
subcategory: "appsec-scanning"
tags: [open-source]
external_ids: {npm_package: "dompurify", github_repo: "cure53/DOMPurify"}
links:
  official_site: null
  documentation: "https://github.com/cure53/DOMPurify/blob/HEAD/README.md"
  repository: "https://github.com/cure53/DOMPurify"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "(MPL-2.0 OR Apache-2.0)", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "(MPL-2.0 OR Apache-2.0) licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 3.5.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.5.1", lts: null, tracked_majors: [{"major": "3", "status": "current", "released_at": "2023-02-13"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: DOM-only XSS sanitizer that strips malicious HTML from untrusted markup."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept (MPL-2.0 OR Apache-2.0) terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:marked", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Marked's documentation warns its output HTML is not sanitized and recommends filtering options including DOMPurify for processing potentially unsafe strings.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:react", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "DOMPurify sanitizes HTML strings before they are injected into React applications.", "status": "conditional", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:rehype-sanitize", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "DOMPurify sanitizes HTML in the browser while rehype-sanitize cleans HTML ASTs in unified pipelines.", "status": "conditional", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official cure53/DOMPurify LICENSE contains the license text for dompurify.", source_url: "https://raw.githubusercontent.com/cure53/DOMPurify/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official cure53/DOMPurify release 3.5.1 confirms latest stable dompurify version 3.5.1.", source_url: "https://github.com/cure53/DOMPurify/releases/tag/3.5.1", source_tier: "tier1_official_primary", version_scope: "3.5.1", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:marked documented: Marked's documentation warns its output HTML is not sanitized and recommends filtering options including DOMPurify for processing potentially unsafe strings.", "source_url": "https://marked.js.org/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official cure53/DOMPurify releases page publishes the 3.x release history used for tracked majors.", source_url: "https://github.com/cure53/DOMPurify/releases", source_tier: "tier1_official_primary", version_scope: "3.x", observed_at: "2026-12-15"}
  - {id: "ev-005", claim: "Official cure53/DOMPurify package.json declares the dompurify package with main, module, and exports entry fields.", source_url: "https://raw.githubusercontent.com/cure53/DOMPurify/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official cure53/DOMPurify repository hosts the dompurify source code."
    source_url: "https://github.com/cure53/DOMPurify"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "dompurify"
  install_command: "npm install dompurify"
  module_formats: ["esm", "cjs"]
maintainer:
  name: cure53
  type: unknown
---

# DOMPurify

## Overview
DOM-only XSS sanitizer that strips malicious HTML from untrusted markup.

## When to use
- You are working on a npm project and need: DOM-only XSS sanitizer that strips malicious HTML from untrusted markup.

## When to avoid
- Your license policy cannot accept (MPL-2.0 OR Apache-2.0) terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install dompurify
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
- Latest stable recorded at creation: 3.5.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists dompurify version 3.5.1 under license (MPL-2.0 OR Apache-2.0) (accessed 2026-12-12). | registry.npmjs.org/dompurify | 2026-12-12 |
| `ev-002` | Demand evidence: 113,949,514 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/dompurify | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
