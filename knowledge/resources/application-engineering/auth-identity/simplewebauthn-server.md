---
schema_version: "2.0.0"
id: "tech:simplewebauthn-server"
record_revision: 3
kind: "library"
name: "Server"
aliases: []
summary: "SimpleWebAuthn server library for WebAuthn registration."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source"]
external_ids: {npm_package: "@simplewebauthn/server", github_repo: "MasterKale/SimpleWebAuthn"}
links:
  official_site: "https://github.com/MasterKale/SimpleWebAuthn/tree/master/packages/server#readme"
  documentation: https://simplewebauthn.dev
  repository: "https://github.com/MasterKale/SimpleWebAuthn"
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
  note: "Listed on the npm registry at version 14.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"14.2.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2020-05-26"},{"major":"1","status":"eol","released_at":"2021-01-21","snapshot_path":"knowledge/versions/tech-simplewebauthn-server/1.md","migration_url":"https://registry.npmjs.org/%40simplewebauthn%2Fserver"},{"major":"2","status":"eol","released_at":"2021-02-05","snapshot_path":"knowledge/versions/tech-simplewebauthn-server/2.md","migration_url":"https://registry.npmjs.org/%40simplewebauthn%2Fserver"},{"major":"3","status":"eol","released_at":"2021-04-18","snapshot_path":"knowledge/versions/tech-simplewebauthn-server/3.md","migration_url":"https://registry.npmjs.org/%40simplewebauthn%2Fserver"},{"major":"4","status":"eol","released_at":"2021-08-27","snapshot_path":"knowledge/versions/tech-simplewebauthn-server/4.md","migration_url":"https://registry.npmjs.org/%40simplewebauthn%2Fserver"},{"major":"5","status":"eol","released_at":"2022-04-02","snapshot_path":"knowledge/versions/tech-simplewebauthn-server/5.md","migration_url":"https://registry.npmjs.org/%40simplewebauthn%2Fserver"},{"major":"6","status":"eol","released_at":"2022-08-17","snapshot_path":"knowledge/versions/tech-simplewebauthn-server/6.md","migration_url":"https://registry.npmjs.org/%40simplewebauthn%2Fserver"},{"major":"7","status":"eol","released_at":"2023-01-05","snapshot_path":"knowledge/versions/tech-simplewebauthn-server/7.md","migration_url":"https://registry.npmjs.org/%40simplewebauthn%2Fserver"},{"major":"8","status":"unknown","released_at":"2023-08-22"},{"major":"9","status":"unknown","released_at":"2024-01-21"},{"major":"10","status":"unknown","released_at":"2024-04-12"},{"major":"11","status":"unknown","released_at":"2024-10-13"},{"major":"12","status":"unknown","released_at":"2024-11-25"},{"major":"13","status":"unknown","released_at":"2024-12-09"},{"major":"14","status":"current","released_at":"2026-09-02"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: SimpleWebAuthn server library for WebAuthn registration."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:simplewebauthn-browser
    relation: works_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: resource:webauthn-specification
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: "tech:typescript"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "The server deno.json at tag v14.2.0 exports the TypeScript entry point ./src/index.ts."
    status: "verified"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official MasterKale/SimpleWebAuthn LICENSE.md file contains the MIT License text.", source_url: "https://raw.githubusercontent.com/MasterKale/SimpleWebAuthn/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official MasterKale/SimpleWebAuthn release v14.2.0 is the @simplewebauthn/server 14.2.0 release recorded for this package.", source_url: "https://github.com/MasterKale/SimpleWebAuthn/releases/tag/v14.2.0", source_tier: "tier1_official_primary", version_scope: "14.2.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official packages/server/deno.json at tag v14.2.0 names @simplewebauthn/server version 14.2.0 and exports ./src/index.ts and ./src/helpers/index.ts.", source_url: "https://raw.githubusercontent.com/MasterKale/SimpleWebAuthn/v14.2.0/packages/server/deno.json", source_tier: "tier1_official_primary", version_scope: "14.2.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official SimpleWebAuthn README presents SimpleWebAuthn server and browser packages for WebAuthn authentication."
    source_url: "https://raw.githubusercontent.com/MasterKale/SimpleWebAuthn/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official SimpleWebAuthn documentation is published at simplewebauthn.dev."
    source_url: "https://simplewebauthn.dev"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official SimpleWebAuthn README presents @simplewebauthn/server and @simplewebauthn/browser as the paired server and client packages."
    source_url: "https://raw.githubusercontent.com/MasterKale/SimpleWebAuthn/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official SimpleWebAuthn README presents the server package as a WebAuthn library implementing WebAuthn registration and authentication."
    source_url: "https://raw.githubusercontent.com/MasterKale/SimpleWebAuthn/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official MasterKale/SimpleWebAuthn releases page lists the 14.x release history for this package."
    source_url: "https://github.com/MasterKale/SimpleWebAuthn/releases"
    source_tier: "tier1_official_primary"
    version_scope: "14.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@simplewebauthn/server"
  install_command: "npm install @simplewebauthn/server"
  module_formats: ["esm", "cjs"]
maintainer:
  name: iamkale
  type: unknown
---

# Server

## Overview
SimpleWebAuthn server library for WebAuthn registration.

## When to use
- You are working on a npm project and need: SimpleWebAuthn server library for WebAuthn registration.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @simplewebauthn/server
```

## Configuration and usage
See the upstream documentation at https://github.com/MasterKale/SimpleWebAuthn/tree/master/packages/server#readme; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 14.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @simplewebauthn/server version 14.2.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@simplewebauthn%2fserver | 2026-12-12 |
| `ev-002` | Demand evidence: 14,606,347 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@simplewebauthn/server | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
