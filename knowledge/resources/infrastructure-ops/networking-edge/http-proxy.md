---
schema_version: "2.0.0"
id: "tech:http-proxy"
record_revision: 3
kind: "library"
name: "http-proxy"
aliases: []
summary: http-proxy is an HTTP programmable proxying library that supports websockets, suitable for implementing reverse proxies and load balancers.
primary_category: "infrastructure-ops"
subcategory: "networking-edge"
tags: ["open-source"]
external_ids: {npm_package: "http-proxy", github_repo: "http-party/node-http-proxy"}
links:
  official_site: null
  documentation: "https://github.com/http-party/node-http-proxy/blob/HEAD/README.md"
  repository: "https://github.com/http-party/node-http-proxy"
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
  note: "Listed on the npm registry at version 1.18.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.18.1", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2011-05-23"}, {major: "1", status: "current", released_at: "2014-01-17"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: HTTP proxying for the masses."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:http-proxy-middleware"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "http-proxy-middleware builds on http-proxy to proxy requests inside Express applications."
    status: "conditional"
    evidence_ids: ["ev-005"]
  - target_id: "tech:haproxy"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "http-proxy and HAProxy both proxy HTTP traffic; http-proxy is a Node.js library while HAProxy is a standalone proxy server."
    status: "conditional"
    evidence_ids: ["ev-006"]
  - target_id: tech:eventemitter3
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official http-party/node-http-proxy LICENSE file states MIT-style permission terms for http-proxy.", source_url: "https://raw.githubusercontent.com/http-party/node-http-proxy/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official http-party/node-http-proxy release 1.18.1 publishes http-proxy version 1.18.1.", source_url: "https://github.com/http-party/node-http-proxy/releases/tag/1.18.1", source_tier: "tier1_official_primary", version_scope: "1.18.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official http-party/node-http-proxy package.json at HEAD defines the http-proxy package metadata.", source_url: "https://raw.githubusercontent.com/http-party/node-http-proxy/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official http-party/node-http-proxy repository hosts the http-proxy source code."
    source_url: "https://github.com/http-party/node-http-proxy"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official http-party/node-http-proxy package.json lists eventemitter3 ^4.0.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/http-party/node-http-proxy/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/http-party/node-http-proxy). README: ''node-http-proxy is an HTTP programmable proxying library that supports websockets. It is suitable for implementing components such…'
    source_url: https://github.com/http-party/node-http-proxy
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "http-proxy"
  install_command: "npm install http-proxy"
  module_formats: ["cjs"]
maintainer:
  name: cronopio
  type: unknown
---

# http-proxy

## Overview
HTTP proxying for the masses.

## When to use
- You are working on a npm project and need: HTTP proxying for the masses.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install http-proxy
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
- Latest stable recorded at creation: 1.18.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists http-proxy version 1.18.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/http-proxy | 2026-12-12 |
| `ev-002` | Demand evidence: 33,994,908 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/http-proxy | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
