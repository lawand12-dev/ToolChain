---
schema_version: "2.0.0"
id: "tech:shiki"
record_revision: 3
kind: "library"
name: "Shiki"
aliases: []
summary: "Beautiful syntax highlighting using TextMate grammars and VS Code themes."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: [open-source]
external_ids: {npm_package: "shiki", github_repo: "shikijs/shiki"}
links:
  official_site: null
  documentation: "https://shiki.style/guide/"
  repository: "https://github.com/shikijs/shiki"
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
  note: "Listed on the npm registry at version 4.6.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "4.6.1", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2014-05-07"}, {major: "1", status: "unknown", released_at: "2024-02-07"}, {major: "2", status: "unknown", released_at: "2025-01-20"}, {major: "3", status: "unknown", released_at: "2025-02-18"}, {major: "4", status: "current", released_at: "2026-02-27"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Beautiful syntax highlighting using TextMate grammars and VS Code themes."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-001"]
relationships:
  - target_id: tech:vscode
    relation: works_with
    status: conditional
    evidence_ids: ["ev-004"]
  - target_id: tech:nodejs
    relation: works_with
    status: conditional
    evidence_ids: ["ev-005"]
  - target_id: "tech:astro"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Shiki runs on any JavaScript runtime including Node.js, so it can syntax-highlight code inside Astro sites."
    status: "verified"
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official shikijs/shiki LICENSE file is the MIT license text for shiki.", source_url: "https://github.com/shikijs/shiki/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official shikijs/shiki release tag v4.6.1 confirms version 4.6.1 of shiki.", source_url: "https://github.com/shikijs/shiki/releases/tag/v4.6.1", source_tier: "tier1_official_primary", version_scope: "4.6.1", observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official package manifest at tag v4.6.1 declares type module and an exports map with root entry ./dist/index.mjs."
    source_url: "https://github.com/shikijs/shiki/blob/v4.6.1/packages/shiki/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official Shiki site describes Shiki as TextMate grammar powered with the same engine as VS Code."
    source_url: "https://shiki.style/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Shiki site describes Shiki as fully tree-shakable ESM running on any JavaScript runtime including Node.js."
    source_url: "https://shiki.style/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "shiki"
  install_command: "npm install shiki"
  module_formats: ["esm"]
maintainer:
  name: antfu
  type: unknown
---

# Shiki

## Overview
Beautiful syntax highlighting using TextMate grammars and VS Code themes.

## When to use
- You are working on a npm project and need: Beautiful syntax highlighting using TextMate grammars and VS Code themes.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install shiki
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
- Latest stable recorded at creation: 4.6.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists shiki version 4.6.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/shiki | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
