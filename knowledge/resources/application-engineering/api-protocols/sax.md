---
schema_version: "2.0.0"
id: "tech:sax"
record_revision: 3
kind: "library"
name: "sax"
aliases: []
summary: "An evented streaming XML parser in JavaScript."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "sax", github_repo: "isaacs/sax-js"}
links:
  official_site: null
  documentation: "https://github.com/isaacs/sax-js/blob/HEAD/README.md"
  repository: "https://github.com/isaacs/sax-js"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BlueOak-1.0.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BlueOak-1.0.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 1.6.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.6.1", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2011-02-09"}, {major: "1", status: "current", released_at: "2015-04-21"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: An evented streaming XML parser in JavaScript."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BlueOak-1.0.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:nodejs
    relation: works_with
    status: conditional
    evidence_ids: ["ev-005"]
  - target_id: "tech:xml2js"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "sax emits streaming parse events while xml2js converts XML documents to JavaScript objects; both are JavaScript XML parsers."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
  - target_id: "tech:fast-xml-parser"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "sax is an evented streaming XML parser in JavaScript while fast-xml-parser parses and validates XML in JavaScript; both parse XML in JS runtimes."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official isaacs/sax-js LICENSE.md contains the Blue Oak Model License 1.0.0 terms for sax.", source_url: "https://raw.githubusercontent.com/isaacs/sax-js/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official sax package.json describes sax as an evented streaming XML parser in JavaScript.", source_url: "https://raw.githubusercontent.com/isaacs/sax-js/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official sax package.json sets main lib/sax.js for the sax package.", source_url: "https://raw.githubusercontent.com/isaacs/sax-js/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official sax package.json lists author Isaac Z. Schlueter for sax."
    source_url: "https://raw.githubusercontent.com/isaacs/sax-js/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official sax-js README states sax was designed with Node in mind but should work fine in the browser or other CommonJS implementations."
    source_url: "https://raw.githubusercontent.com/isaacs/sax-js/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official fast-xml-parser GitHub repository describes a fast XML parser and validator for JavaScript."
    source_url: "https://github.com/NaturalIntelligence/fast-xml-parser"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official xml2js GitHub repository describes an XML to JavaScript object converter for Node.js."
    source_url: "https://github.com/Leonidas-from-XIV/node-xml2js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "sax"
  install_command: "npm install sax"
  module_formats: ["cjs"]
maintainer:
  name: isaacs
  type: unknown
---

# sax

## Overview
An evented streaming XML parser in JavaScript.

## When to use
- You are working on a npm project and need: An evented streaming XML parser in JavaScript.

## When to avoid
- Your license policy cannot accept BlueOak-1.0.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install sax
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
- Latest stable recorded at creation: 1.6.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists sax version 1.6.1 under license BlueOak-1.0.0 (accessed 2026-12-12). | registry.npmjs.org/sax | 2026-12-12 |
| `ev-002` | Demand evidence: 144,713,104 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/sax | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
