---
schema_version: "2.0.0"
id: "tech:tweetnacl"
record_revision: 3
kind: "library"
name: "tweetnacl"
aliases: []
summary: "Port of TweetNaCl cryptographic library to JavaScript."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source"]
external_ids: {npm_package: "tweetnacl", github_repo: "dchest/tweetnacl-js"}
links:
  official_site: "https://tweetnacl.js.org"
  documentation: "https://github.com/dchest/tweetnacl-js/blob/HEAD/README.md"
  repository: "https://github.com/dchest/tweetnacl-js"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Unlicense", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Unlicense licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 1.0.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.0.3", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2014-07-08"}, {major: "1", status: "current", released_at: "2017-05-22"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Port of TweetNaCl cryptographic library to JavaScript."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Unlicense terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:nodejs
    relation: works_with
    status: conditional
    evidence_ids: ["ev-005"]
  - target_id: "tech:libsodium-wrappers"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both provide modern cryptography in JavaScript; TweetNaCl.js is a small public-domain NaCl port while Libsodium wrappers expose the broader Libsodium API."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
  - target_id: "tech:node-forge"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both implement cryptography in JavaScript; TweetNaCl.js focuses on NaCl primitives while node-forge covers PKI, ciphers, and network transports."
    status: "conditional"
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official tweetnacl LICENSE file states the software is free and unencumbered and released into the public domain.", source_url: "https://raw.githubusercontent.com/dchest/tweetnacl-js/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official dchest/tweetnacl-js release 1.0.3 confirms tweetnacl version 1.0.3.", source_url: "https://github.com/dchest/tweetnacl-js/releases/tag/1.0.3", source_tier: "tier1_official_primary", version_scope: "1.0.3", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official tweetnacl package.json at HEAD declares tweetnacl as a port of the TweetNaCl cryptographic library to JavaScript.", source_url: "https://raw.githubusercontent.com/dchest/tweetnacl-js/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official dchest/tweetnacl-js repository publishes the TweetNaCl.js source code."
    source_url: "https://github.com/dchest/tweetnacl-js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official TweetNaCl.js README.md describes TweetNaCl.js as a port of TweetNaCl to JavaScript for modern browsers and Node.js."
    source_url: "https://raw.githubusercontent.com/dchest/tweetnacl-js/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Libsodium Wrappers repository describes Libsodium Wrappers as wrappers for modern cryptography in JavaScript."
    source_url: "https://github.com/jedisct1/libsodium.js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official node-forge repository describes node-forge as JavaScript implementations of cryptography, ciphers, PKI, and message digests."
    source_url: "https://github.com/digitalbazaar/forge"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "tweetnacl"
  install_command: "npm install tweetnacl"
  module_formats: ["cjs"]
maintainer:
  name: dchest
  type: unknown
---

# tweetnacl

## Overview
Port of TweetNaCl cryptographic library to JavaScript.

## When to use
- You are working on a npm project and need: Port of TweetNaCl cryptographic library to JavaScript.

## When to avoid
- Your license policy cannot accept Unlicense terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install tweetnacl
```

## Configuration and usage
See the upstream documentation at https://tweetnacl.js.org; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.0.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists tweetnacl version 1.0.3 under license Unlicense (accessed 2026-12-12). | registry.npmjs.org/tweetnacl | 2026-12-12 |
| `ev-002` | Demand evidence: 55,970,908 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/tweetnacl | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
