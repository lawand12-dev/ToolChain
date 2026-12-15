---
schema_version: "2.0.0"
id: "tech:livekit-components-react"
record_revision: 3
kind: "library"
name: "Components React"
aliases: []
summary: "LiveKit React components for video conferencing UIs."
primary_category: "application-engineering"
subcategory: "realtime-communication"
tags: ["open-source"]
external_ids: {npm_package: "@livekit/components-react", github_repo: "livekit/components-js"}
links:
  official_site: null
  documentation: "https://github.com/livekit/components-js/blob/HEAD/README.md"
  repository: "https://github.com/livekit/components-js"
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
  note: "Listed on the npm registry at version 2.9.26 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.9.26", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2022-10-07"}, {major: "1", status: "unknown", released_at: "2023-04-26"}, {major: "2", status: "current", released_at: "2024-02-20"}, {major: "3", status: "unknown", released_at: "2024-03-29"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: LiveKit React components for video conferencing UIs."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:clsx
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:jose
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: "tech:livekit"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "livekit-components-react provides React components for LiveKit WebRTC applications."
    status: "verified"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official livekit/components-js LICENSE at HEAD states Apache-2.0 terms for Components React.", source_url: "https://raw.githubusercontent.com/livekit/components-js/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official livekit/components-js release @livekit/components-react@2.9.26 confirms Components React version 2.9.26.", source_url: "https://github.com/livekit/components-js/releases/tag/%40livekit/components-react%402.9.26", source_tier: "tier1_official_primary", version_scope: "2.9.26", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official livekit/components-js packages/react/package.json manifest at HEAD identifies the @livekit/components-react package.", source_url: "https://raw.githubusercontent.com/livekit/components-js/HEAD/packages/react/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official livekit/components-js releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/livekit/components-js/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official livekit/components-js packages/react/package.json manifest at HEAD lists clsx for the @livekit/components-react package."
    source_url: "https://raw.githubusercontent.com/livekit/components-js/HEAD/packages/react/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official livekit/components-js packages/react/package.json manifest at HEAD lists jose for the @livekit/components-react package."
    source_url: "https://raw.githubusercontent.com/livekit/components-js/HEAD/packages/react/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official livekit/components-js repository is published under the livekit GitHub account and hosts the Components React source."
    source_url: "https://github.com/livekit/components-js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official LiveKit site describes LiveKit as an open-source WebRTC platform for live audio and video."
    source_url: "https://livekit.io/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@livekit/components-react"
  install_command: "npm install @livekit/components-react"
  module_formats: ["esm", "cjs"]
maintainer:
  name: livekit
  type: company
  url: https://github.com/livekit
---

# Components React

## Overview
LiveKit React components for video conferencing UIs.

## When to use
- You are working on a npm project and need: LiveKit React components for video conferencing UIs.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @livekit/components-react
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
- Latest stable recorded at creation: 2.9.26 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @livekit/components-react version 2.9.26 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@livekit%2fcomponents-react | 2026-12-12 |
| `ev-002` | Demand evidence: 3,045,315 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@livekit/components-react | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
