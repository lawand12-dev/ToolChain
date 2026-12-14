---
schema_version: "2.0.0"
id: "tech:bip32"
record_revision: 2
kind: "library"
name: "BIP32"
aliases: []
summary: "BIP32 hierarchical deterministic wallet library."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "bip32", github_repo: "bitcoinjs/bip32"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/bitcoinjs/bip32"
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
  note: "Listed on the npm registry at version 5.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.0.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-06-03"},{"major":"1","status":"eol","released_at":"2015-06-03","snapshot_path":"knowledge/versions/tech-bip32/1.md","migration_url":"https://registry.npmjs.org/bip32"},{"major":"2","status":"eol","released_at":"2019-03-19","snapshot_path":"knowledge/versions/tech-bip32/2.md","migration_url":"https://registry.npmjs.org/bip32"},{"major":"3","status":"eol","released_at":"2021-11-11","snapshot_path":"knowledge/versions/tech-bip32/3.md","migration_url":"https://registry.npmjs.org/bip32"},{"major":"4","status":"eol","released_at":"2023-02-25","snapshot_path":"knowledge/versions/tech-bip32/4.md","migration_url":"https://registry.npmjs.org/bip32"},{"major":"5","status":"current","released_at":"2025-10-02"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: BIP32 hierarchical deterministic wallet library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:valibot
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists bip32 version 5.0.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/bip32", "source_tier": "tier2_registry_advisory", "version_scope": "5.0.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,090,903 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/bip32", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms bip32 module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/bip32","source_tier":"tier2_registry_advisory","version_scope":"5.0.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:bip32: maintainer.name, maintainer.type (source: https://registry.npmjs.org/bip32).'
    source_url: https://registry.npmjs.org/bip32
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:valibot for tech:bip32: npm registry dependencies of bip32@5.0.1: ^1.2.0 (source: https://registry.npmjs.org/bip32).'
    source_url: https://registry.npmjs.org/bip32
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/bip32). npm time: major 0 last published 2018-05-24; major 3 first published 2021-11-11; zero publishes since || npm time: major 1 last published…'
    source_url: https://registry.npmjs.org/bip32
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "bip32"
  install_command: "npm install bip32"
  module_formats: ["esm", "cjs"]
maintainer:
  name: fanatid
  type: unknown
---

# BIP32

## Overview
BIP32 hierarchical deterministic wallet library.

## When to use
- You are working on a npm project and need: BIP32 hierarchical deterministic wallet library.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install bip32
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
- Latest stable recorded at creation: 5.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists bip32 version 5.0.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/bip32 | 2026-12-12 |
| `ev-002` | Demand evidence: 1,090,903 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/bip32 | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
