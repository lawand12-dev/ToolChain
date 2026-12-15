---
schema_version: "2.0.0"
id: "tech:wagmi-core"
record_revision: 3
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
  documentation: "https://github.com/wevm/wagmi/blob/HEAD/packages/core/README.md"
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - target_id: "tech:viem"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "@wagmi/core builds Ethereum client interactions on viem."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: tech:zustand
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official wevm/wagmi LICENSE contains the license text for @wagmi/core.", source_url: "https://raw.githubusercontent.com/wevm/wagmi/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official wevm/wagmi release @wagmi/core@3.6.10 confirms latest stable @wagmi/core version 3.6.10.", source_url: "https://github.com/wevm/wagmi/releases/tag/%40wagmi%2Fcore%403.6.10", source_tier: "tier1_official_primary", version_scope: "3.6.10", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official wevm/wagmi packages/core/package.json declares the package name @wagmi/core.", source_url: "https://raw.githubusercontent.com/wevm/wagmi/HEAD/packages/core/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official wevm/wagmi repository hosts the monorepo package at packages/core for @wagmi/core."
    source_url: "https://github.com/wevm/wagmi"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official wevm/wagmi packages/core/package.json declares a dependency on eventemitter3 for @wagmi/core."
    source_url: "https://raw.githubusercontent.com/wevm/wagmi/HEAD/packages/core/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official wevm/wagmi packages/core/package.json declares a dependency on zustand for @wagmi/core."
    source_url: "https://raw.githubusercontent.com/wevm/wagmi/HEAD/packages/core/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
