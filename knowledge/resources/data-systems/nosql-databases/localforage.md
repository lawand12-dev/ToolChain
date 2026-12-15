---
schema_version: "2.0.0"
id: "tech:localforage"
record_revision: 3
kind: "library"
name: "Localforage"
aliases: []
summary: "LocalForage async key-value storage with IndexedDB fallback."
primary_category: "data-systems"
subcategory: "nosql-databases"
tags: ["open-source"]
external_ids: {npm_package: "localforage", github_repo: "localForage/localForage"}
links:
  official_site: null
  documentation: https://localforage.github.io/localForage
  repository: "https://github.com/localForage/localForage"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 1.10.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.10.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2014-02-13"}, {major: "1", status: "current", released_at: "2014-10-01"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: LocalForage async key-value storage with IndexedDB fallback."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:nuxt
    relation: works_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:vue
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:angular
    relation: works_with
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: tech:emberjs
    relation: works_with
    status: verified
    evidence_ids: ["ev-009"]
  - target_id: tech:backbone
    relation: works_with
    status: verified
    evidence_ids: ["ev-010"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in the localForage/localForage repository at tag 1.10.0 states Apache-2.0 terms for Localforage.", source_url: "https://github.com/localForage/localForage/blob/1.10.0/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official localForage/localForage repository hosts the Localforage project source and release history.", source_url: "https://github.com/localForage/localForage", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official localForage/localForage package manifest at tag 1.10.0 defines the Localforage package configuration.", source_url: "https://github.com/localForage/localForage/blob/1.10.0/package.json", source_tier: "tier1_official_primary", version_scope: "1.10.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official localForage/localForage repository is maintained under its localForage owner on GitHub."
    source_url: "https://github.com/localForage/localForage"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official localForage/localForage repository provides the Localforage project documentation and README."
    source_url: "https://github.com/localForage/localForage"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official localForage/localForage README: Readme states framework drivers exist, listing a nuxtjs module (nuxt-community/localforage-module)."
    source_url: "https://raw.githubusercontent.com/localForage/localForage/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official localForage/localForage README: Readme states \"we have drivers for the following frameworks\" including vue."
    source_url: "https://raw.githubusercontent.com/localForage/localForage/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official localForage/localForage README: Readme states \"we have drivers for the following frameworks\" including angularjs/angular 4+."
    source_url: "https://raw.githubusercontent.com/localForage/localForage/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official localForage/localForage README: Readme states \"we have drivers for the following frameworks\" including ember."
    source_url: "https://raw.githubusercontent.com/localForage/localForage/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official localForage/localForage README: Readme states \"we have drivers for the following frameworks\" including backbone."
    source_url: "https://raw.githubusercontent.com/localForage/localForage/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "localforage"
  install_command: "npm install localforage"
  module_formats: ["cjs"]
maintainer:
  name: tofumatt
  type: unknown
---

# Localforage

## Overview
LocalForage async key-value storage with IndexedDB fallback.

## When to use
- You are working on a npm project and need: LocalForage async key-value storage with IndexedDB fallback.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install localforage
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
- Latest stable recorded at creation: 1.10.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists localforage version 1.10.0 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/localforage | 2026-12-12 |
| `ev-002` | Demand evidence: 11,239,045 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/localforage | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
