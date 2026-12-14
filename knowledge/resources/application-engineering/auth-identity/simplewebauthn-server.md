---
schema_version: "2.0.0"
id: "tech:simplewebauthn-server"
record_revision: 2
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @simplewebauthn/server version 14.2.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@simplewebauthn%2fserver", "source_tier": "tier2_registry_advisory", "version_scope": "14.2.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 14,606,347 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@simplewebauthn/server", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @simplewebauthn/server module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40simplewebauthn%2Fserver","source_tier":"tier2_registry_advisory","version_scope":"14.2.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:simplewebauthn-server: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40simplewebauthn%2Fserver).'
    source_url: https://registry.npmjs.org/%40simplewebauthn%2Fserver
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:simplewebauthn-server: links.documentation (source: https://github.com/MasterKale/SimpleWebAuthn).'
    source_url: https://github.com/MasterKale/SimpleWebAuthn
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:simplewebauthn-browser for tech:simplewebauthn-server: Repo README presents @simplewebauthn/server and @simplewebauthn/browser as the paired server/client packages of SimpleWebAuthn. (source:…'
    source_url: https://raw.githubusercontent.com/MasterKale/SimpleWebAuthn/master/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with resource:webauthn-specification for tech:simplewebauthn-server: Repo README presents SimpleWebAuthn server package as a WebAuthn framework/library implementing WebAuthn authentication. (source:…'
    source_url: https://raw.githubusercontent.com/MasterKale/SimpleWebAuthn/master/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40simplewebauthn%2Fserver). npm time: major 0 last published 2020-12-31; major 5 first published 2022-04-02; zero publishes since || npm time: m…'
    source_url: https://registry.npmjs.org/%40simplewebauthn%2Fserver
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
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
