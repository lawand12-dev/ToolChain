---
schema_version: "2.0.0"
id: "tech:livekit-client"
record_revision: 3
kind: "library"
name: "Livekit Client"
aliases: []
summary: "LiveKit JS client SDK for realtime audio video and data."
primary_category: "application-engineering"
subcategory: "realtime-communication"
tags: ["open-source"]
external_ids: {npm_package: "livekit-client", github_repo: "livekit/client-sdk-js"}
links:
  official_site: null
  documentation: "https://github.com/livekit/client-sdk-js/blob/HEAD/README.md"
  repository: "https://github.com/livekit/client-sdk-js"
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
  note: "Listed on the npm registry at version 2.26.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.26.3", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2021-01-24"}, {major: "1", status: "unknown", released_at: "2022-05-17"}, {major: "2", status: "current", released_at: "2024-02-02"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: LiveKit JS client SDK for realtime audio video and data."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:jose
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "livekit-client is the JavaScript and TypeScript client SDK for LiveKit media sessions."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official livekit/client-sdk-js LICENSE contains the license text for livekit-client.", source_url: "https://raw.githubusercontent.com/livekit/client-sdk-js/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official livekit/client-sdk-js release v2.26.3 confirms latest stable livekit-client version 2.26.3.", source_url: "https://github.com/livekit/client-sdk-js/releases/tag/v2.26.3", source_tier: "tier1_official_primary", version_scope: "2.26.3", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official livekit/client-sdk-js package.json declares the package name livekit-client.", source_url: "https://raw.githubusercontent.com/livekit/client-sdk-js/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official livekit/client-sdk-js repository hosts the livekit-client source code."
    source_url: "https://github.com/livekit/client-sdk-js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official livekit/client-sdk-js package.json declares a dependency on jose for livekit-client."
    source_url: "https://raw.githubusercontent.com/livekit/client-sdk-js/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official livekit/client-sdk-js package.json declares a dependency on tslib for livekit-client."
    source_url: "https://raw.githubusercontent.com/livekit/client-sdk-js/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "livekit-client"
  install_command: "npm install livekit-client"
  module_formats: ["esm", "cjs"]
maintainer:
  name: thedavidzhao
  type: unknown
---

# Livekit Client

## Overview
LiveKit JS client SDK for realtime audio video and data.

## When to use
- You are working on a npm project and need: LiveKit JS client SDK for realtime audio video and data.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install livekit-client
```

## Configuration and usage
See the upstream documentation at https://github.com/livekit/client-sdk-js#readme; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.26.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists livekit-client version 2.26.3 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/livekit-client | 2026-12-12 |
| `ev-002` | Demand evidence: 9,310,536 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/livekit-client | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
