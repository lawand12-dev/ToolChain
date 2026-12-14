---
schema_version: "2.0.0"
id: "tech:bip39"
record_revision: 3
kind: "library"
name: "BIP39"
aliases: []
summary: "BIP39 mnemonic seed phrase library for wallets."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "bip39", github_repo: "bitcoinjs/bip39"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/bitcoinjs/bip39"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "ISC", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "ISC licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 3.1.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.1.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2014-03-10"},{"major":"1","status":"eol","released_at":"2014-03-14","snapshot_path":"knowledge/versions/tech-bip39/1.md","migration_url":"https://registry.npmjs.org/bip39"},{"major":"2","status":"unknown","released_at":"2014-08-17"},{"major":"3","status":"current","released_at":"2019-04-03"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: BIP39 mnemonic seed phrase library for wallets."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:bip32", relation: "works_with", status: "conditional", conditions: "BIP39 provides mnemonic seed phrases for wallets, while BIP32 derives hierarchical deterministic wallet keys from a seed.", evidence_ids: ["ev-001"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists bip39 version 3.1.2 under license ISC (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/bip39", "source_tier": "tier2_registry_advisory", "version_scope": "3.1.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,140,981 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/bip39", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms bip39 module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/bip39","source_tier":"tier2_registry_advisory","version_scope":"3.1.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:bip39: maintainer.name, maintainer.type (source: https://registry.npmjs.org/bip39).'
    source_url: https://registry.npmjs.org/bip39
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/bip39). npm time: major 0 last published 2014-03-10; major 3 first published 2019-04-03; zero publishes since || npm time: major 1 last published…'
    source_url: https://registry.npmjs.org/bip39
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "bip39"
  install_command: "npm install bip39"
  module_formats: ["cjs"]
maintainer:
  name: weilu
  type: unknown
---

# BIP39

## Overview
BIP39 mnemonic seed phrase library for wallets.

## When to use
- You are working on a npm project and need: BIP39 mnemonic seed phrase library for wallets.

## When to avoid
- Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install bip39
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
- Latest stable recorded at creation: 3.1.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists bip39 version 3.1.2 under license ISC (accessed 2026-12-12). | registry.npmjs.org/bip39 | 2026-12-12 |
| `ev-002` | Demand evidence: 1,140,981 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/bip39 | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
