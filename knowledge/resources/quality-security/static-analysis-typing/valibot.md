---
schema_version: "2.0.0"
id: "tech:valibot"
record_revision: 2
kind: "developer_tool"
name: "valibot"
aliases: []
summary: "The modular and type safe schema library for validating structural data."
primary_category: "quality-security"
subcategory: "static-analysis-typing"
tags: ["open-source"]
external_ids: {npm_package: "valibot", github_repo: "open-circle/valibot"}
links:
  official_site: "https://valibot.dev"
  documentation: "https://valibot.dev/api/"
  repository: "https://github.com/open-circle/valibot"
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
  note: "Listed on the npm registry at version 1.6.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.6.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2023-07-12"}, {major: "1", status: "current", released_at: "2025-03-19"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: The modular and type safe schema library for validating structural data."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:typescript
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: "tech:zod"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both validate structural data in TypeScript; Valibot is modular and tree-shakeable while Zod derives static types from runtime schemas."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
  - target_id: "tech:arktype"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are TypeScript-first schema validators; Valibot composes small modular schemas while ArkType uses concise type-scope syntax."
    status: "conditional"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official valibot library package.json at HEAD declares an MIT license for the valibot package.", source_url: "https://raw.githubusercontent.com/open-circle/valibot/HEAD/library/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official open-circle/valibot release v1.6.0 confirms valibot version 1.6.0.", source_url: "https://github.com/open-circle/valibot/releases/tag/v1.6.0", source_tier: "tier1_official_primary", version_scope: "1.6.0", observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official open-circle/valibot repository publishes the Valibot source code."
    source_url: "https://github.com/open-circle/valibot"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official open-circle/valibot releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/open-circle/valibot/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official valibot library package.json at HEAD lists typescript as a peer dependency."
    source_url: "https://raw.githubusercontent.com/open-circle/valibot/HEAD/library/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/open-circle/valibot). README for open-circle/valibot describes “The modular and type safe schema library for validating structural data.” (heading: Valibot); insta…'
    source_url: https://github.com/open-circle/valibot
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official Zod repository describes Zod as a TypeScript-first schema declaration and validation library."
    source_url: "https://github.com/colinhacks/zod"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official ArkType repository describes ArkType as a TypeScript schema validator that parses runtime data and narrows TypeScript types."
    source_url: "https://github.com/arktypeio/arktype"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: open-circle
  type: company
  url: https://github.com/open-circle
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - structural_schema_validation
    - type_safe_parsing
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# valibot

## Overview
The modular and type safe schema library for validating structural data.

## When to use
- You are working on a npm project and need: The modular and type safe schema library for validating structural data.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install valibot
```

## Configuration and usage
See the upstream documentation at https://valibot.dev; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.6.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists valibot version 1.6.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/valibot | 2026-12-12 |
| `ev-002` | Demand evidence: 39,805,225 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/valibot | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
