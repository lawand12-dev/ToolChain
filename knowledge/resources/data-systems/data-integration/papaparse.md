---
schema_version: "2.0.0"
id: "tech:papaparse"
record_revision: 3
kind: "library"
name: "papaparse"
aliases: []
summary: "Fast and powerful CSV parser for the browser that supports web workers and streaming large files."
primary_category: "data-systems"
subcategory: "data-integration"
tags: ["open-source"]
external_ids: {npm_package: "papaparse", github_repo: "mholt/PapaParse"}
links:
  official_site: "https://www.papaparse.com/"
  documentation: "https://www.papaparse.com/docs"
  repository: "https://github.com/mholt/PapaParse"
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
  note: "Listed on the npm registry at version 5.7.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "5.7.1", lts: null, tracked_majors: [{major: "4", status: "unknown", released_at: "2014-11-19"}, {major: "5", status: "current", released_at: "2019-05-30"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Fast and powerful CSV parser for the browser that supports web workers and streaming large files."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:nodejs
    relation: works_with
    status: conditional
    evidence_ids: ["ev-005"]
  - target_id: "tech:d3-dsv"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Papa Parse handles large CSV with web workers and streaming while d3-dsv is D3's parser and formatter for delimiter-separated values."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
  - target_id: "tech:csv-parse"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Papa Parse parses CSV in browser and Node with streaming and workers while csv-parse implements Node.js Transform streams; both convert CSV text to data."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official mholt/PapaParse LICENSE states MIT license terms under Matthew Holt copyright.", source_url: "https://raw.githubusercontent.com/mholt/PapaParse/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official papaparse package.json describes Papa Parse as a fast and powerful CSV parser for the browser supporting web workers and streaming large files.", source_url: "https://raw.githubusercontent.com/mholt/PapaParse/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official papaparse package.json sets main papaparse.js for the Papa Parse package.", source_url: "https://raw.githubusercontent.com/mholt/PapaParse/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official papaparse package.json lists author Matthew Holt for papaparse."
    source_url: "https://raw.githubusercontent.com/mholt/PapaParse/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official PapaParse README contains a 'Papa Parse for Node' section describing parsing a Readable Stream instead of a File in Node.js."
    source_url: "https://raw.githubusercontent.com/mholt/PapaParse/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official node-csv GitHub repository describes CSV parsing implementing the Node.js stream Transform API."
    source_url: "https://github.com/adaltas/node-csv"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official d3-dsv GitHub repository describes a parser and formatter for delimiter-separated values such as CSV and TSV."
    source_url: "https://github.com/d3/d3-dsv"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "papaparse"
  install_command: "npm install papaparse"
  module_formats: ["cjs"]
maintainer:
  name: mholt
  type: unknown
---

# papaparse

## Overview
Fast and powerful CSV parser for the browser that supports web workers and streaming large files.

## When to use
- You are working on a npm project and need: Fast and powerful CSV parser for the browser that supports web workers and streaming large files.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install papaparse
```

## Configuration and usage
See the upstream documentation at https://www.papaparse.com/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 5.7.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists papaparse version 5.7.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/papaparse | 2026-12-12 |
| `ev-002` | Demand evidence: 28,812,871 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/papaparse | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
