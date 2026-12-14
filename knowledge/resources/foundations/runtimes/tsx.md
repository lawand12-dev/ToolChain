---
schema_version: "2.0.0"
id: "tech:tsx"
record_revision: 1
kind: "runtime_toolchain"
name: "tsx"
aliases: []
summary: "Node.js TypeScript execution with native ESM and CJS support for running TS files directly."
primary_category: "foundations"
subcategory: "runtimes"
tags: [open-source]
external_ids: {npm_package: "tsx", github_repo: "privatenumber/tsx"}
links:
  official_site: null
  documentation: https://tsx.hirok.io
  repository: "https://github.com/privatenumber/tsx"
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
  note: "Listed on the npm registry at version 4.23.15 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.23.15","lts":null,"tracked_majors":[{"major":"2","status":"eol","released_at":"2022-05-10"},{"major":"3","status":"unknown","released_at":"2022-05-17"},{"major":"4","status":"current","released_at":"2023-11-09"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Node.js TypeScript execution with native ESM and CJS support for running TS files directly."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-001"]
relationships:
  - target_id: tech:esbuild
    relation: requires
    status: unknown
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists tsx version 4.23.15 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/tsx", "source_tier": "tier2_registry_advisory", "version_scope": "4.23.15", "observed_at": "2026-12-12"}
  - id: ev-002
    claim: 'Staging draft evidence: registry draft applied to tech:tsx: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/privatenumber/tsx).'
    source_url: https://github.com/privatenumber/tsx
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-003
    claim: 'Staging draft evidence: relationship requires tech:esbuild for tech:tsx: npm registry dependencies of tsx@4.23.16: esbuild ~0.28.0 (source: https://registry.npmjs.org/tsx).'
    source_url: https://registry.npmjs.org/tsx
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:tsx: versions.tracked_majors (source: https://github.com/privatenumber/tsx/releases).'
    source_url: https://github.com/privatenumber/tsx/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/privatenumber/tsx). README for privatenumber/tsx describes “Node.js TypeScript execution with native ESM and CJS support for running TS files directly.”; install t…'
    source_url: https://github.com/privatenumber/tsx
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/tsx). npm time: major 2 last published 2022-05-13; major 4 first published 2023-11-09; zero publishes since'
    source_url: https://registry.npmjs.org/tsx
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: privatenumber
  type: unknown
  url: https://github.com/privatenumber
spec:
  role: runtime
  target_languages:
    - TypeScript
    - JavaScript
  install_methods:
    - npm
  lockfile_formats: []
  supported_specs:
    - Node.js TypeScript execution with native ESM and CJS support
  native_targets:
    - node
---

# tsx

## Overview
Node.js TypeScript execution with native ESM and CJS support for running TS files directly.

## When to use
- You are working on a npm project and need: Node.js TypeScript execution with native ESM and CJS support for running TS files directly.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install tsx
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
- Latest stable recorded at creation: 4.23.15 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists tsx version 4.23.15 under license MIT (accessed 2026-12-12). | registry.npmjs.org/tsx | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
