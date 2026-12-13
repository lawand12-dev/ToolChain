---
schema_version: "2.0.0"
id: "tech:wagmi-core"
record_revision: 2
kind: "library"
name: "Wagmi Core"
aliases: []
summary: "Wagmi core framework-agnostic Ethereum client."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "@wagmi/core", github_repo: "wevm/wagmi"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/wevm/wagmi"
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
  note: "Listed on the npm registry at version 3.6.10 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.6.10", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2022-04-25"}, {major: "1", status: "unknown", released_at: "2023-05-09"}, {major: "2", status: "unknown", released_at: "2023-09-12"}, {major: "3", status: "current", released_at: "2025-11-19"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Wagmi core framework-agnostic Ethereum client."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:eventemitter3
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:zustand
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @wagmi/core version 3.6.10 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@wagmi%2fcore", "source_tier": "tier2_registry_advisory", "version_scope": "3.6.10", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,577,267 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@wagmi/core", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @wagmi/core module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40wagmi%2Fcore","source_tier":"tier2_registry_advisory","version_scope":"3.6.10","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:wagmi-core: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40wagmi%2Fcore).'
    source_url: https://registry.npmjs.org/%40wagmi%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:eventemitter3 for tech:wagmi-core: npm registry dependencies of @wagmi/core@3.6.10: 5.0.1 (source: https://registry.npmjs.org/%40wagmi%2Fcore).'
    source_url: https://registry.npmjs.org/%40wagmi%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:zustand for tech:wagmi-core: npm registry dependencies of @wagmi/core@3.6.10: 5.0.0 (source: https://registry.npmjs.org/%40wagmi%2Fcore).'
    source_url: https://registry.npmjs.org/%40wagmi%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@wagmi/core"
  install_command: "npm install @wagmi/core"
  module_formats: ["esm"]
maintainer:
  name: awkweb
  type: unknown
---

# Wagmi Core

## Overview
Wagmi core framework-agnostic Ethereum client.

## When to use
- You are working on a npm project and need: Wagmi core framework-agnostic Ethereum client.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @wagmi/core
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
- Latest stable recorded at creation: 3.6.10 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @wagmi/core version 3.6.10 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@wagmi%2fcore | 2026-12-12 |
| `ev-002` | Demand evidence: 1,577,267 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@wagmi/core | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
