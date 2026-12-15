---
schema_version: "2.0.0"
id: "tech:vite-plugin-pwa"
record_revision: 2
kind: "runtime_toolchain"
name: "vite-plugin-pwa"
aliases: []
summary: vite-plugin-pwa is a zero-config, framework-agnostic PWA plugin for Vite, generating a service worker for offline support via Workbox and auto-injecting the Web App Manifest.
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "vite-plugin-pwa", github_repo: "vite-pwa/vite-plugin-pwa"}
links:
  official_site: null
  documentation: https://vite-pwa-org.netlify.app/
  repository: "https://github.com/vite-pwa/vite-plugin-pwa"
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
  note: "Listed on the npm registry at version 2.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.0.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2020-10-27"}, {major: "1", status: "unknown", released_at: "2025-03-29"}, {major: "2", status: "current", released_at: "2026-10-03"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Zero-config PWA for Vite."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:debug
    relation: requires
    conditions: "The vite-plugin-pwa package.json declares debug as a dependency."
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: "tech:vite"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "vite-plugin-pwa is a plugin for Vite that generates a service worker and web app manifest."
    status: "verified"
    evidence_ids: ["ev-002", "ev-008"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "vite-plugin-pwa runs as a Vite plugin in Node.js build processes."
    status: "verified"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official vite-pwa/vite-plugin-pwa LICENSE file contains MIT License text for vite-plugin-pwa.", source_url: "https://github.com/vite-pwa/vite-plugin-pwa/blob/main/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official vite-plugin-pwa repository presents a zero-config PWA plugin for Vite generating a service worker via Workbox.", source_url: "https://github.com/vite-pwa/vite-plugin-pwa", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official vite-pwa/vite-plugin-pwa repository contains the vite-plugin-pwa plugin source code."
    source_url: "https://github.com/vite-pwa/vite-plugin-pwa"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official vite-plugin-pwa package.json declares debug ^4.3.6 as a dependency."
    source_url: "https://github.com/vite-pwa/vite-plugin-pwa/blob/main/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official vite-pwa/vite-plugin-pwa release v2.0.0 confirms vite-plugin-pwa version 2.0.0."
    source_url: "https://github.com/vite-pwa/vite-plugin-pwa/releases/tag/v2.0.0"
    source_tier: "tier1_official_primary"
    version_scope: "2.0.0"
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/vite-pwa/vite-plugin-pwa). README for vite-pwa/vite-plugin-pwa describes “Zero-config PWA for Vite.”; install tokens seen: npm, yarn, pnpm.'
    source_url: https://github.com/vite-pwa/vite-plugin-pwa
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/vite-pwa/vite-plugin-pwa). README: ''Zero-config PWA Framework-agnostic Plugin for Vite''; ''Offline Support: generate service worker with offline support (via Workbox)''; ''…'
    source_url: https://github.com/vite-pwa/vite-plugin-pwa
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-008"
    claim: "Official Vite site presents Vite as next-generation frontend tooling and build tooling."
    source_url: "https://vite.dev/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: vite-pwa
  type: company
  url: https://github.com/vite-pwa
spec:
  role: bundler
  target_languages:
    - JavaScript
    - TypeScript
  install_methods:
    - npm
    - yarn
    - pnpm
  lockfile_formats: []
  supported_specs:
    - Vite plugin API
    - PWA manifest and service worker generation
  native_targets:
    - node
    - web
---

# vite-plugin-pwa

## Overview
Zero-config PWA for Vite.

## When to use
- You are working on a npm project and need: Zero-config PWA for Vite.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install vite-plugin-pwa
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
- Latest stable recorded at creation: 2.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists vite-plugin-pwa version 2.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/vite-plugin-pwa | 2026-12-12 |
| `ev-002` | Demand evidence: 8,331,129 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/vite-plugin-pwa | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
