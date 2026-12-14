---
schema_version: "2.0.0"
id: "tech:shiki"
record_revision: 2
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
  documentation: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists shiki version 4.6.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/shiki", "source_tier": "tier2_registry_advisory", "version_scope": "4.6.1", "observed_at": "2026-12-12"}
  - {"id":"ev-002","claim":"npm registry confirms shiki module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/shiki","source_tier":"tier2_registry_advisory","version_scope":"4.6.1","observed_at":"2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:shiki: maintainer.name, maintainer.type (source: https://registry.npmjs.org/shiki).'
    source_url: https://registry.npmjs.org/shiki
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship works_with tech:vscode for tech:shiki: Docs page heading ''# Shiki'' + ''TextMate grammar powered, same engine as your VS Code. Improves with VS Code.'' (source: https://shiki.style/).'
    source_url: https://shiki.style/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:nodejs for tech:shiki: Docs page heading ''# Shiki'' + section ''ESM & Universal'': ''Fully tree-shakable ESM, runs on any JavaScript runtime, Browser, Node.js, Cloudflare Workers, etc.'' (source:…'
    source_url: https://shiki.style/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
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
