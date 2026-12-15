---
schema_version: "2.0.0"
id: "tech:tinymce-tinymce-react"
record_revision: 3
kind: "library"
name: "TinyMCE React"
aliases: []
summary: "React wrapper for the TinyMCE rich text editor."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@tinymce/tinymce-react", github_repo: "tinymce/tinymce-react"}
links:
  official_site: null
  documentation: "https://github.com/tinymce/tinymce-react/blob/HEAD/README.md"
  repository: "https://github.com/tinymce/tinymce-react"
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
  note: "Listed on the npm registry at version 6.3.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.3.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2017-11-07"},{"major":"2","status":"eol","released_at":"2017-11-08","snapshot_path":"knowledge/versions/tech-tinymce-tinymce-react/2.md","migration_url":"https://registry.npmjs.org/%40tinymce%2Ftinymce-react"},{"major":"3","status":"eol","released_at":"2019-02-11","snapshot_path":"knowledge/versions/tech-tinymce-tinymce-react/3.md","migration_url":"https://registry.npmjs.org/%40tinymce%2Ftinymce-react"},{"major":"4","status":"unknown","released_at":"2022-04-08"},{"major":"5","status":"unknown","released_at":"2024-03-27"},{"major":"6","status":"current","released_at":"2025-02-21"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: React wrapper for the TinyMCE rich text editor."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:react
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: "tech:quill"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "TinyMCE React and Quill are both rich-text editors for the web; TinyMCE React wraps the TinyMCE editor as a React component."
    status: "conditional"
    evidence_ids: ["ev-006"]
  - target_id: "tech:slate"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "TinyMCE React and Slate both provide rich-text editing in React; TinyMCE wraps a packaged editor while Slate is a framework for building editors."
    status: "conditional"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official tinymce/tinymce-react LICENSE.txt file states MIT license terms.", source_url: "https://raw.githubusercontent.com/tinymce/tinymce-react/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official tinymce/tinymce-react release 6.3.1 confirms version 6.3.1.", source_url: "https://github.com/tinymce/tinymce-react/releases/tag/6.3.1", source_tier: "tier1_official_primary", version_scope: "6.3.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official @tinymce/tinymce-react package.json manifest at HEAD lists react among its peer dependencies.", source_url: "https://raw.githubusercontent.com/tinymce/tinymce-react/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official tinymce/tinymce-react repository hosts the source code for @tinymce/tinymce-react."
    source_url: "https://github.com/tinymce/tinymce-react"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official @tinymce/tinymce-react package.json manifest at HEAD lists react ^19.0.0 || ^18.0.0 as a peer dependency range."
    source_url: "https://raw.githubusercontent.com/tinymce/tinymce-react/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official tinymce-react README describes the official React component wrapping TinyMCE as a React Editor component."
    source_url: "https://raw.githubusercontent.com/tinymce/tinymce-react/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@tinymce/tinymce-react"
  install_command: "npm install @tinymce/tinymce-react"
  module_formats: ["esm", "cjs"]
maintainer:
  name: ephox
  type: unknown
---

# TinyMCE React

## Overview
React wrapper for the TinyMCE rich text editor.

## When to use
- You are working on a npm project and need: React wrapper for the TinyMCE rich text editor.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @tinymce/tinymce-react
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
- Latest stable recorded at creation: 6.3.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @tinymce/tinymce-react version 6.3.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@tinymce%2ftinymce-react | 2026-12-12 |
| `ev-002` | Demand evidence: 848,953 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@tinymce/tinymce-react | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
