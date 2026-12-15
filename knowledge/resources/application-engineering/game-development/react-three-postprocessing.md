---
schema_version: "2.0.0"
id: "tech:react-three-postprocessing"
record_revision: 3
kind: "library"
name: "Postprocessing"
aliases: []
summary: "Postprocessing effects integration for React Three Fiber."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source"]
external_ids: {npm_package: "@react-three/postprocessing", github_repo: "pmndrs/react-postprocessing"}
links:
  official_site: null
  documentation: "https://github.com/pmndrs/react-postprocessing/blob/HEAD/README.md"
  repository: "https://github.com/pmndrs/react-postprocessing"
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
  note: "Listed on the npm registry at version 3.2.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.2.2","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2020-09-26"},{"major":"2","status":"unknown","released_at":"2021-04-01"},{"major":"3","status":"current","released_at":"2025-02-19"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Postprocessing effects integration for React Three Fiber."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:maath
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:threejs"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "@react-three/postprocessing declares three as a peer dependency."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:postprocessing"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "@react-three/postprocessing declares postprocessing as a peer dependency and wraps it for React."
    status: "verified"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official pmndrs/react-postprocessing LICENSE file is the license text for Postprocessing (MIT).", source_url: "https://github.com/pmndrs/react-postprocessing/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official pmndrs/react-postprocessing release v3.2.2 confirms version 3.2.2 of Postprocessing.", source_url: "https://github.com/pmndrs/react-postprocessing/releases/tag/v3.2.2", source_tier: "tier1_official_primary", version_scope: "3.2.2", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json at HEAD declares Postprocessing: postprocessing wrapper for React and @react-three/fiber.", source_url: "https://github.com/pmndrs/react-postprocessing/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official GitHub repository pmndrs/react-postprocessing is the upstream source repository for Postprocessing."
    source_url: "https://github.com/pmndrs/react-postprocessing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official package.json at HEAD lists maath among Postprocessing's dependency fields."
    source_url: "https://github.com/pmndrs/react-postprocessing/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official README at HEAD is the project README for Postprocessing in the pmndrs/react-postprocessing repository."
    source_url: "https://github.com/pmndrs/react-postprocessing/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@react-three/postprocessing"
  install_command: "npm install @react-three/postprocessing"
  module_formats: ["esm"]
maintainer:
  name: gsimone
  type: unknown
---

# Postprocessing

## Overview
Postprocessing effects integration for React Three Fiber.

## When to use
- You are working on a npm project and need: Postprocessing effects integration for React Three Fiber.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @react-three/postprocessing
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
- Latest stable recorded at creation: 3.2.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @react-three/postprocessing version 3.2.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@react-three%2fpostprocessing | 2026-12-12 |
| `ev-002` | Demand evidence: 1,415,035 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@react-three/postprocessing | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
