---
schema_version: "2.0.0"
id: "tech:prosemirror-view"
record_revision: 3
kind: "library"
name: "prosemirror-view"
aliases: []
summary: prosemirror-view is a core ProseMirror module that exports the editor view, which renders the current document in the browser and handles user events.
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source"]
external_ids: {npm_package: "prosemirror-view"}
links:
  official_site: null
  documentation: "https://prosemirror.net/docs/guide/"
  repository: https://code.haverbeke.berlin/prosemirror/prosemirror-view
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
  note: "Listed on the npm registry at version 1.44.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.44.3", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2016-09-21"}, {major: "1", status: "current", released_at: "2017-10-13"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: ProseMirror's view component."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:prosemirror-model
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "prosemirror-view ships TypeScript type declarations for its editor view API."
    status: "conditional"
    evidence_ids: ["ev-003"]
  - target_id: tech:prosemirror-state
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official prosemirror/prosemirror-view LICENSE contains the license text for prosemirror-view.", source_url: "https://code.haverbeke.berlin/prosemirror/prosemirror-view/src/branch/main/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official prosemirror-view tag 1.44.3 confirms latest stable prosemirror-view version 1.44.3.", source_url: "https://code.haverbeke.berlin/prosemirror/prosemirror-view/src/tag/1.44.3", source_tier: "tier1_official_primary", version_scope: "1.44.3", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official prosemirror/prosemirror-view package.json declares the package name prosemirror-view with type, main, module, types, and exports entry fields.", source_url: "https://code.haverbeke.berlin/prosemirror/prosemirror-view/src/branch/main/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official prosemirror/prosemirror-view repository hosts the prosemirror-view source code."
    source_url: "https://code.haverbeke.berlin/prosemirror/prosemirror-view"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official prosemirror/prosemirror-view package.json declares a dependency on prosemirror-model for prosemirror-view."
    source_url: "https://code.haverbeke.berlin/prosemirror/prosemirror-view/src/branch/main/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official prosemirror/prosemirror-view package.json declares a dependency on prosemirror-state for prosemirror-view."
    source_url: "https://code.haverbeke.berlin/prosemirror/prosemirror-view/src/branch/main/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://code.haverbeke.berlin/prosemirror/prosemirror-view). README: ''This module exports the editor view, which renders the current document in the browser, and handles user events.'''
    source_url: https://code.haverbeke.berlin/prosemirror/prosemirror-view
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "prosemirror-view"
  install_command: "npm install prosemirror-view"
  module_formats: ["esm", "cjs"]
maintainer:
  name: marijn
  type: unknown
---

# prosemirror-view

## Overview
ProseMirror's view component.

## When to use
- You are working on a npm project and need: ProseMirror's view component.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install prosemirror-view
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
- Latest stable recorded at creation: 1.44.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists prosemirror-view version 1.44.3 under license MIT (accessed 2026-12-12). | registry.npmjs.org/prosemirror-view | 2026-12-12 |
| `ev-002` | Demand evidence: 47,229,012 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/prosemirror-view | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
