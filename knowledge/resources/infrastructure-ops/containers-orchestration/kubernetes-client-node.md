---
schema_version: "2.0.0"
id: "tech:kubernetes-client-node"
record_revision: 3
kind: "library"
name: "Kubernetes Client (Node)"
aliases: []
summary: The JavaScript client for Kubernetes is implemented in TypeScript for server-side use with Node, callable from either JavaScript or TypeScript.
primary_category: "infrastructure-ops"
subcategory: "containers-orchestration"
tags: ["open-source"]
external_ids: {npm_package: "@kubernetes/client-node", github_repo: "kubernetes-client/javascript"}
links:
  official_site: null
  documentation: "https://github.com/kubernetes-client/javascript/blob/HEAD/README.md"
  repository: "https://github.com/kubernetes-client/javascript"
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
  note: "Listed on the npm registry at version 2.0.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.0.2", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2017-12-16"}, {major: "1", status: "unknown", released_at: "2024-12-18"}, {major: "2", status: "current", released_at: "2026-08-12"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: NodeJS client for kubernetes."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:types-node
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:js-yaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:openid-client
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:undici
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:ws
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official kubernetes-client/javascript LICENSE file states Apache-2.0 license terms for the project.", source_url: "https://raw.githubusercontent.com/kubernetes-client/javascript/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official kubernetes-client/javascript repository is the project repository presenting the kubernetes-client-node source.", source_url: "https://github.com/kubernetes-client/javascript", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official kubernetes-client/javascript release 2.0.2 publishes version 2.0.2 of the project.", source_url: "https://github.com/kubernetes-client/javascript/releases/tag/2.0.2", source_tier: "tier1_official_primary", version_scope: "2.0.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official kubernetes-client/javascript repository presents the kubernetes-client-node project maintained in that repository."
    source_url: "https://github.com/kubernetes-client/javascript"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official kubernetes-client/javascript package.json manifest at HEAD lists @types/node in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/kubernetes-client/javascript/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official kubernetes-client/javascript package.json manifest at HEAD lists js-yaml in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/kubernetes-client/javascript/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official kubernetes-client/javascript package.json manifest at HEAD lists openid-client in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/kubernetes-client/javascript/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official kubernetes-client/javascript package.json manifest at HEAD lists undici in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/kubernetes-client/javascript/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official kubernetes-client/javascript package.json manifest at HEAD lists ws in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/kubernetes-client/javascript/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-010
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/kubernetes-client/javascript). README: ''The Javascript clients for Kubernetes is implemented in typescript, but can be called from either Javascript or Typescript. The c…'
    source_url: https://github.com/kubernetes-client/javascript
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@kubernetes/client-node"
  install_command: "npm install @kubernetes/client-node"
  module_formats: ["esm"]
maintainer:
  name: brendandburns
  type: unknown
---

# Kubernetes Client (Node)

## Overview
NodeJS client for kubernetes.

## When to use
- You are working on a npm project and need: NodeJS client for kubernetes.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @kubernetes/client-node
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
- Latest stable recorded at creation: 2.0.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @kubernetes/client-node version 2.0.2 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@kubernetes%2fclient-node | 2026-12-12 |
| `ev-002` | Demand evidence: 5,548,270 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@kubernetes%2Fclient-node | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
