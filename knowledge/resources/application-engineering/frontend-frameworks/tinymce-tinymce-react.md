---
schema_version: "2.0.0"
id: "tech:tinymce-tinymce-react"
record_revision: 2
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
  documentation: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @tinymce/tinymce-react version 6.3.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@tinymce%2ftinymce-react", "source_tier": "tier2_registry_advisory", "version_scope": "6.3.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 848,953 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@tinymce/tinymce-react", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @tinymce/tinymce-react module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40tinymce%2Ftinymce-react","source_tier":"tier2_registry_advisory","version_scope":"6.3.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:tinymce-tinymce-react: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40tinymce%2Ftinymce-react).'
    source_url: https://registry.npmjs.org/%40tinymce%2Ftinymce-react
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:react for tech:tinymce-tinymce-react: npm registry peerDependencies of @tinymce/tinymce-react@6.3.1: react@^19.0.0 || ^18.0.0 || ^17.0.1 || ^16.7.0 (source:…'
    source_url: https://registry.npmjs.org/%40tinymce%2Ftinymce-react
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40tinymce%2Ftinymce-react). npm time: major 1 last published 2017-11-07; major 3 first published 2019-02-11; zero publishes since || npm time: m…'
    source_url: https://registry.npmjs.org/%40tinymce%2Ftinymce-react
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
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
