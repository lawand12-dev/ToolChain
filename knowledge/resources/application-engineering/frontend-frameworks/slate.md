---
schema_version: "2.0.0"
id: "tech:slate"
record_revision: 2
kind: "framework"
name: "Slate Editor"
aliases: []
summary: "Slate rich text editor framework for React."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "slate", github_repo: "ianstormtaylor/slate"}
links:
  official_site: null
  documentation: "https://docs.slatejs.org/"
  repository: "https://github.com/ianstormtaylor/slate"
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
  note: "Listed on the npm registry at version 0.147.8 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.147.8", lts: null, tracked_majors: [{"major": "0", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Slate rich text editor framework for React."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:react
    relation: works_with
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: "tech:lexical"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Slate and Lexical are both rich text editor frameworks; Slate models content as a pluggable React tree while Lexical uses a node-based editor model."
    status: "conditional"
    evidence_ids: ["ev-004", "ev-006"]
  - target_id: "tech:tiptap"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Slate and Tiptap both provide headless rich-text editing; Slate is built as a React contenteditable implementation while Tiptap centres on ProseMirror-schema documents."
    status: "conditional"
    evidence_ids: ["ev-004", "ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official ianstormtaylor/slate packages/slate/package.json declares the slate package version 0.147.8 under the MIT License.", source_url: "https://github.com/ianstormtaylor/slate/blob/main/packages/slate/package.json", source_tier: "tier1_official_primary", version_scope: "0.147.8", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official ianstormtaylor/slate Readme.md describes Slate as a rich text editor framework for React.", source_url: "https://raw.githubusercontent.com/ianstormtaylor/slate/HEAD/Readme.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official ianstormtaylor/slate repository presents Slate, a rich text editor framework built on React."
    source_url: "https://github.com/ianstormtaylor/slate"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/ianstormtaylor/slate). README for ianstormtaylor/slate describes “Slate rich text editor framework for React.”; model/capabilities taken from README feature descri…'
    source_url: https://github.com/ianstormtaylor/slate
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-005"
    claim: "Official ianstormtaylor/slate Readme.md describes Slate as a pluggable implementation of contenteditable built on top of React."
    source_url: "https://raw.githubusercontent.com/ianstormtaylor/slate/HEAD/Readme.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official facebook/lexical repository presents Lexical as an extensible text editor framework."
    source_url: "https://github.com/facebook/lexical"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Tiptap site presents Tiptap as a headless editor framework for rich text applications."
    source_url: "https://tiptap.dev/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: ianstormtaylor
  type: unknown
  url: https://github.com/ianstormtaylor
spec:
  domain: rich_text_editor_framework
  primary_languages:
    - TypeScript
  rendering_or_execution_model: Completely customizable framework for building rich text editors as a React pluginable core model
  install_command: npm install slate
  routing_model: null
  deployment_targets:
    - web
  built_in_capabilities:
    - rich_text_editing
    - customizable_model
    - react_components
  starter_cli: null
---

# Slate Editor

## Overview
Slate rich text editor framework for React.

## When to use
- You are working on a npm project and need: Slate rich text editor framework for React.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install slate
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
- Latest stable recorded at creation: 0.147.8 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists slate version 0.147.8 under license MIT (accessed 2026-12-12). | registry.npmjs.org/slate | 2026-12-12 |
| `ev-002` | Demand evidence: 4,997,680 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/slate | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
