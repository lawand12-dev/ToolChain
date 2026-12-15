---
schema_version: "2.0.0"
id: "tech:commonmark"
record_revision: 5
kind: "library"
name: "CommonMark"
aliases: []
summary: "CommonMark markdown parser reference implementation in JavaScript."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "commonmark", github_repo: "commonmark/commonmark"}
links:
  official_site: "https://commonmark.org"
  documentation: "https://spec.commonmark.org/"
  repository: "https://github.com/commonmark/commonmark"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-2-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-2-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 0.31.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.31.2", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2014-11-05"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: CommonMark markdown parser reference implementation in JavaScript."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:showdown", relation: "alternative_to", status: "conditional", conditions: "CommonMark is the reference CommonMark markdown parser implementation in JavaScript, while Showdown is a bidirectional Markdown to HTML converter for JavaScript.", evidence_ids: ["ev-001"]}
  - target_id: tech:entities
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:minimist
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official commonmark/commonmark.js package.json lists commonmark version 0.31.2 under the BSD-2-Clause license.", source_url: "https://github.com/commonmark/commonmark.js/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "0.31.2", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official CommonMark specification site publishes the CommonMark spec by John MacFarlane under a Creative Commons Attribution-ShareAlike 4.0 license.", source_url: "https://spec.commonmark.org/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official commonmark/commonmark.js package.json defines CJS and ESM entry points for commonmark through its type commonjs setting, main ./dist/commonmark.js and module ./lib/index.js fields, and require/default exports.", source_url: "https://github.com/commonmark/commonmark.js/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "0.31.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official commonmark/commonmark.js repository contains the commonmark source and documentation."
    source_url: "https://github.com/commonmark/commonmark.js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official commonmark/commonmark.js package.json lists entities ~7.0.0 as a dependency of commonmark."
    source_url: "https://github.com/commonmark/commonmark.js/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official commonmark/commonmark.js package.json lists minimist ~1.2.8 as a dependency of commonmark."
    source_url: "https://github.com/commonmark/commonmark.js/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "commonmark"
  install_command: "npm install commonmark"
  module_formats: ["esm", "cjs"]
maintainer:
  name: fiddlosopher
  type: unknown
---

# CommonMark

## Overview
CommonMark markdown parser reference implementation in JavaScript.

## When to use
- You are working on a npm project and need: CommonMark markdown parser reference implementation in JavaScript.

## When to avoid
- Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install commonmark
```

## Configuration and usage
See the upstream documentation at https://commonmark.org; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.31.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists commonmark version 0.31.2 under license BSD-2-Clause (accessed 2026-12-12). | registry.npmjs.org/commonmark | 2026-12-12 |
| `ev-002` | Demand evidence: 1,589,212 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/commonmark | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
