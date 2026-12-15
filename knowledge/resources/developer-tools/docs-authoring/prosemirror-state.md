---
schema_version: "2.0.0"
id: "tech:prosemirror-state"
record_revision: 3
kind: "library"
name: "prosemirror-state"
aliases: []
summary: prosemirror-state is a core ProseMirror module that implements the editor state, which tracks the current document and selection and managed plugins.
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source"]
external_ids: {npm_package: "prosemirror-state", github_repo: "prosemirror/prosemirror-state"}
links:
  official_site: null
  documentation: "https://prosemirror.net/docs/ref/"
  repository: "https://github.com/prosemirror/prosemirror-state"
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
  note: "Listed on the npm registry at version 1.4.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"1.4.4","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2016-09-21"},{"major":"1","status":"current","released_at":"2017-10-13"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: ProseMirror editor state."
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
  - target_id: tech:prosemirror-view
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: "tech:tiptap"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "ProseMirror editor state integrates with Tiptap, which builds its editor on ProseMirror."
    status: "conditional"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official prosemirror/prosemirror-state LICENSE at HEAD states MIT terms for prosemirror-state.", source_url: "https://raw.githubusercontent.com/prosemirror/prosemirror-state/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official prosemirror/prosemirror-state release 1.4.4 confirms prosemirror-state version 1.4.4.", source_url: "https://github.com/prosemirror/prosemirror-state/releases/tag/1.4.4", source_tier: "tier1_official_primary", version_scope: "1.4.4", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official prosemirror/prosemirror-state package.json manifest at HEAD identifies the prosemirror-state package.", source_url: "https://raw.githubusercontent.com/prosemirror/prosemirror-state/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official prosemirror/prosemirror-state repository is published under the prosemirror GitHub account and hosts the prosemirror-state source."
    source_url: "https://github.com/prosemirror/prosemirror-state"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official prosemirror/prosemirror-state package.json manifest at HEAD lists prosemirror-model for the prosemirror-state package."
    source_url: "https://raw.githubusercontent.com/prosemirror/prosemirror-state/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official prosemirror/prosemirror-state package.json manifest at HEAD lists prosemirror-view for the prosemirror-state package."
    source_url: "https://raw.githubusercontent.com/prosemirror/prosemirror-state/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official prosemirror/prosemirror-state releases page lists versioned prosemirror-state releases with their publication history."
    source_url: "https://github.com/prosemirror/prosemirror-state/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/prosemirror/prosemirror-state). README: ''This module implements the editor state, which tracks the current document and selection, and managed plugins.'''
    source_url: https://github.com/prosemirror/prosemirror-state
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-009"
    claim: "Official Tiptap site describes Tiptap as a headless editor framework."
    source_url: "https://tiptap.dev/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "prosemirror-state"
  install_command: "npm install prosemirror-state"
  module_formats: ["esm", "cjs"]
maintainer:
  name: marijn
  type: unknown
---

# prosemirror-state

## Overview
ProseMirror editor state.

## When to use
- You are working on a npm project and need: ProseMirror editor state.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install prosemirror-state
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
- Latest stable recorded at creation: 1.4.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists prosemirror-state version 1.4.4 under license MIT (accessed 2026-12-12). | registry.npmjs.org/prosemirror-state | 2026-12-12 |
| `ev-002` | Demand evidence: 45,262,046 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/prosemirror-state | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
