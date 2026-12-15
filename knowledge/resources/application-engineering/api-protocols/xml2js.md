---
schema_version: "2.0.0"
id: "tech:xml2js"
record_revision: 3
kind: "library"
name: "xml2js"
aliases: []
summary: "Simple XML to JavaScript object converter."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "xml2js", github_repo: "Leonidas-from-XIV/node-xml2js"}
links:
  official_site: null
  documentation: "https://github.com/Leonidas-from-XIV/node-xml2js/blob/HEAD/README.md"
  repository: "https://github.com/Leonidas-from-XIV/node-xml2js"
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
  note: "Listed on the npm registry at version 0.6.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.6.2", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2011-04-20"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Simple XML to JavaScript object converter."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:sax
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:xmltodict"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both convert XML to native objects, xml2js in JavaScript and xmltodict in Python for working with XML like JSON."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "xml2js is a Node.js library for converting XML to JavaScript objects."
    status: "verified"
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official xml2js LICENSE file grants permission to use, copy, modify, and distribute the software under its stated terms.", source_url: "https://raw.githubusercontent.com/Leonidas-from-XIV/node-xml2js/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official Leonidas-from-XIV/node-xml2js release 0.6.2 confirms xml2js version 0.6.2.", source_url: "https://github.com/Leonidas-from-XIV/node-xml2js/releases/tag/0.6.2", source_tier: "tier1_official_primary", version_scope: "0.6.2", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official xml2js package.json at HEAD declares xml2js as a simple XML to JavaScript object converter.", source_url: "https://raw.githubusercontent.com/Leonidas-from-XIV/node-xml2js/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official Leonidas-from-XIV/node-xml2js repository publishes the xml2js source code."
    source_url: "https://github.com/Leonidas-from-XIV/node-xml2js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official xml2js package.json at HEAD lists sax among its dependencies."
    source_url: "https://raw.githubusercontent.com/Leonidas-from-XIV/node-xml2js/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official xmltodict repository describes xmltodict as a Python module that makes working with XML feel like working with JSON."
    source_url: "https://github.com/martinblech/xmltodict"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Node.js repository describes Node.js as a cross-platform JavaScript runtime built on V8 and libuv."
    source_url: "https://github.com/nodejs/node"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "xml2js"
  install_command: "npm install xml2js"
  module_formats: ["cjs"]
maintainer:
  name: leonidas
  type: unknown
---

# xml2js

## Overview
Simple XML to JavaScript object converter.

## When to use
- You are working on a npm project and need: Simple XML to JavaScript object converter.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install xml2js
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
- Latest stable recorded at creation: 0.6.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists xml2js version 0.6.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/xml2js | 2026-12-12 |
| `ev-002` | Demand evidence: 69,600,735 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/xml2js | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
