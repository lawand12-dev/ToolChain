---
schema_version: "2.0.0"
id: "tech:vite-node"
record_revision: 1
kind: "developer_tool"
name: "vite-node"
aliases: []
summary: vite-node executes JavaScript/TypeScript on Node.js using Vite's pipeline, plugins, resolve and aliasing — Vite as a Node runtime, respecting vite.config.ts with HMR and top-level await.
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "vite-node", github_repo: "antfu-collective/vite-node"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/antfu-collective/vite-node"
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
  note: "Listed on the npm registry at version 6.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.0.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2021-10-08"},{"major":"5","status":"unknown","released_at":"2025-11-06"},{"major":"6","status":"current","released_at":"2026-03-13"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Vite as Node.js runtime."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:cac
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:es-module-lexer
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:vite
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists vite-node version 6.0.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/vite-node", "source_tier": "tier2_registry_advisory", "version_scope": "6.0.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 50,313,205 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/vite-node", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:vite-node: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/made-in-common/vite-node).'
    source_url: https://github.com/made-in-common/vite-node
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:cac for tech:vite-node: npm registry dependencies of vite-node@6.0.0: cac ^7.0.0 (source: https://registry.npmjs.org/vite-node).'
    source_url: https://registry.npmjs.org/vite-node
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:es-module-lexer for tech:vite-node: npm registry dependencies of vite-node@6.0.0: es-module-lexer ^2.0.0 (source: https://registry.npmjs.org/vite-node).'
    source_url: https://registry.npmjs.org/vite-node
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:vite for tech:vite-node: npm registry dependencies of vite-node@6.0.0: vite ^8.0.0 (source: https://registry.npmjs.org/vite-node).'
    source_url: https://registry.npmjs.org/vite-node
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: registry draft applied to tech:vite-node: versions.tracked_majors (source: https://github.com/antfu-collective/vite-node/releases).'
    source_url: https://github.com/antfu-collective/vite-node/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/antfu-collective/vite-node). README for antfu-collective/vite-node describes “Vite as Node.js runtime.” (heading: Features); install tokens seen: npm; config files…'
    source_url: https://github.com/antfu-collective/vite-node
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-009
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/vite-node). npm time: major 0 last published 2023-10-02; major 3 first published 2024-12-05; zero publishes since'
    source_url: https://registry.npmjs.org/vite-node
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-010
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/antfu-collective/vite-node). README: ''Vite as Node runtime.''; ''Run JS/TS file on Node.js using Vite''s resolvers and transformers.''; features include ''Vite''s pipeline, pl…'
    source_url: https://github.com/antfu-collective/vite-node
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: made-in-common
  type: company
  url: https://github.com/made-in-common
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - vite_based_node_execution
    - server_side_module_running
  config_files:
    - vite.config.ts
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# vite-node

## Overview
Vite as Node.js runtime.

## When to use
- You are working on a npm project and need: Vite as Node.js runtime.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install vite-node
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
- Latest stable recorded at creation: 6.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists vite-node version 6.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/vite-node | 2026-12-12 |
| `ev-002` | Demand evidence: 50,313,205 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/vite-node | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
