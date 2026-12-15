---
schema_version: "2.0.0"
id: "tech:fast-xml-parser"
record_revision: 3
kind: "library"
name: "fast-xml-parser"
aliases: []
summary: "Validate XML, Parse XML, Build XML without C/C++ based libraries."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "fast-xml-parser", github_repo: "NaturalIntelligence/fast-xml-parser"}
links:
  official_site: null
  documentation: https://naturalintelligence.github.io/fast-xml-parser/
  repository: "https://github.com/NaturalIntelligence/fast-xml-parser"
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
  note: "Listed on the npm registry at version 5.12.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.12.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2017-01-28"},{"major":"2","status":"eol","released_at":"2017-02-01","snapshot_path":"knowledge/versions/tech-fast-xml-parser/2.md","migration_url":"https://registry.npmjs.org/fast-xml-parser"},{"major":"3","status":"eol","released_at":"2018-02-08","snapshot_path":"knowledge/versions/tech-fast-xml-parser/3.md","migration_url":"https://registry.npmjs.org/fast-xml-parser"},{"major":"4","status":"unknown","released_at":"2022-01-06"},{"major":"5","status":"current","released_at":"2025-02-19"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Validate XML, Parse XML, Build XML without C/C++ based libraries."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:google-cloud-storage
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: "tech:xml2js"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "fast-xml-parser and xml2js both parse XML into JavaScript objects in Node.js, with fast-xml-parser also validating and building XML."
    status: "conditional"
    evidence_ids: ["ev-008"]
  - target_id: "tech:sax"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "fast-xml-parser parses and builds XML objects, while sax provides an event-driven SAX parser for XML in Node.js."
    status: "conditional"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official NaturalIntelligence/fast-xml-parser LICENSE file states the MIT license terms for fast-xml-parser.", source_url: "https://raw.githubusercontent.com/NaturalIntelligence/fast-xml-parser/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official NaturalIntelligence/fast-xml-parser README presents the fast-xml-parser project.", source_url: "https://raw.githubusercontent.com/NaturalIntelligence/fast-xml-parser/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official NaturalIntelligence/fast-xml-parser release v5.12.1 confirms fast-xml-parser version 5.12.1.", source_url: "https://github.com/NaturalIntelligence/fast-xml-parser/releases/tag/v5.12.1", source_tier: "tier1_official_primary", version_scope: "5.12.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official NaturalIntelligence/fast-xml-parser repository contains the fast-xml-parser source code and project files."
    source_url: "https://github.com/NaturalIntelligence/fast-xml-parser"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official NaturalIntelligence/fast-xml-parser repository presents the fast-xml-parser project and its source code."
    source_url: "https://github.com/NaturalIntelligence/fast-xml-parser"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official NaturalIntelligence/fast-xml-parser releases page lists versioned releases of fast-xml-parser."
    source_url: "https://github.com/NaturalIntelligence/fast-xml-parser/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official NaturalIntelligence/fast-xml-parser repository presents the fast-xml-parser project and its source code."
    source_url: "https://github.com/NaturalIntelligence/fast-xml-parser"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Leonidas-from-XIV/node-xml2js repository presents xml2js."
    source_url: "https://github.com/Leonidas-from-XIV/node-xml2js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official isaacs/sax-js repository presents sax."
    source_url: "https://github.com/isaacs/sax-js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "fast-xml-parser"
  install_command: "npm install fast-xml-parser"
  module_formats: ["esm", "cjs"]
maintainer:
  name: amitgupta
  type: unknown
---

# fast-xml-parser

## Overview
Validate XML, Parse XML, Build XML without C/C++ based libraries.

## When to use
- You are working on a npm project and need: Validate XML, Parse XML, Build XML without C/C++ based libraries.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install fast-xml-parser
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
- Latest stable recorded at creation: 5.12.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists fast-xml-parser version 5.12.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/fast-xml-parser | 2026-12-12 |
| `ev-002` | Demand evidence: 119,835,296 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/fast-xml-parser | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
