---
schema_version: "2.0.0"
id: "tech:libsodium-wrappers"
record_revision: 3
kind: "library"
name: "Libsodium Wrappers"
aliases: []
summary: "Libsodium wrappers for modern cryptography in JavaScript."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source"]
external_ids: {npm_package: "libsodium-wrappers", github_repo: "jedisct1/libsodium"}
links:
  official_site: null
  documentation: https://github.com/jedisct1/libsodium.js
  repository: "https://github.com/jedisct1/libsodium"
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
  note: "Listed on the npm registry at version 0.8.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.8.4", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2015-01-25"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Libsodium wrappers for modern cryptography in JavaScript."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:firebase-tools
    relation: works_with
    conditions: "libsodium-wrappers provides cryptographic functions usable from JavaScript applications built with Firebase tools."
    status: conditional
    evidence_ids: ["ev-005"]
  - target_id: "tech:tweetnacl"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "libsodium-wrappers and TweetNaCl.js both provide NaCl cryptography in JavaScript with different API surfaces."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
  - target_id: "tech:node-forge"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "libsodium-wrappers and forge both provide cryptography for JavaScript; libsodium-wrappers wraps Libsodium primitives."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official libsodium.js LICENSE file permits use, copying, modification and distribution subject to including the copyright notice.", source_url: "https://github.com/jedisct1/libsodium.js/blob/master/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official jedisct1/libsodium.js repository presents libsodium.js as modern cryptography for JavaScript.", source_url: "https://github.com/jedisct1/libsodium.js", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official jedisct1/libsodium.js release 0.8.4 confirms libsodium-wrappers version 0.8.4.", source_url: "https://github.com/jedisct1/libsodium.js/releases/tag/0.8.4", source_tier: "tier1_official_primary", version_scope: "0.8.4", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official libsodium.js repository contains JavaScript wrappers for the Libsodium cryptography library."
    source_url: "https://github.com/jedisct1/libsodium.js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official libsodium.js README describes JavaScript bindings for the Libsodium cryptographic library."
    source_url: "https://github.com/jedisct1/libsodium.js/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official TweetNaCl.js site presents TweetNaCl.js as a port of the Networking and Cryptography library to JavaScript."
    source_url: "https://tweetnacl.js.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official forge repository presents forge as a JavaScript toolkit for cryptography and TLS."
    source_url: "https://github.com/digitalbazaar/forge"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "libsodium-wrappers"
  install_command: "npm install libsodium-wrappers"
  module_formats: ["esm", "cjs"]
maintainer:
  name: jedisct1
  type: unknown
---

# Libsodium Wrappers

## Overview
Libsodium wrappers for modern cryptography in JavaScript.

## When to use
- You are working on a npm project and need: Libsodium wrappers for modern cryptography in JavaScript.

## When to avoid
- Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install libsodium-wrappers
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
- Latest stable recorded at creation: 0.8.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists libsodium-wrappers version 0.8.4 under license ISC (accessed 2026-12-12). | registry.npmjs.org/libsodium-wrappers | 2026-12-12 |
| `ev-002` | Demand evidence: 8,439,611 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/libsodium-wrappers | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
