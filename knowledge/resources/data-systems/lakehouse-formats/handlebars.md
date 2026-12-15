---
schema_version: "2.0.0"
id: "tech:handlebars"
record_revision: 3
kind: "library"
name: "handlebars"
aliases: []
summary: "Handlebars provides the power necessary to let you build semantic templates effectively with no frustration."
primary_category: "data-systems"
subcategory: "lakehouse-formats"
tags: ["open-source"]
external_ids: {npm_package: "handlebars", github_repo: "handlebars-lang/handlebars"}
links:
  official_site: "https://handlebarsjs.com/"
  documentation: "https://handlebarsjs.com/guide/"
  repository: "https://github.com/handlebars-lang/handlebars"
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
  note: "Listed on the npm registry at version 4.7.10 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.7.10","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2012-07-23"},{"major":"2","status":"unknown","released_at":"2014-09-02"},{"major":"3","status":"unknown","released_at":"2015-02-10"},{"major":"4","status":"current","released_at":"2015-09-01"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Handlebars provides the power necessary to let you build semantic templates effectively with no frustration."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:minimist
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:ejs"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are JavaScript templating options, while Handlebars uses logic-less templates and EJS embeds JavaScript directly."
    status: "conditional"
    evidence_ids: ["ev-007"]
  - target_id: "tech:express"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Handlebars templates are commonly rendered as views in Express applications."
    status: "conditional"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official handlebars.js LICENSE file contains MIT-style permission terms for Handlebars.", source_url: "https://raw.githubusercontent.com/handlebars-lang/handlebars.js/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "4.7.10", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official Handlebars guide introduces Handlebars templating concepts and usage.", source_url: "https://handlebarsjs.com/guide/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official handlebars 4.7.10 package manifest defines the handlebars package at version 4.7.10 with MIT license metadata.", source_url: "https://raw.githubusercontent.com/handlebars-lang/handlebars.js/v4.7.10/package.json", source_tier: "tier1_official_primary", version_scope: "4.7.10", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official handlebars-lang/handlebars.js releases page publishes the project versioned release history."
    source_url: "https://github.com/handlebars-lang/handlebars.js/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official handlebars 4.7.10 package manifest lists minimist ^1.2.8 under dependencies."
    source_url: "https://raw.githubusercontent.com/handlebars-lang/handlebars.js/v4.7.10/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.7.10"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official handlebars-lang/handlebars.js releases page lists published releases used to track the current release line."
    source_url: "https://github.com/handlebars-lang/handlebars.js/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official EJS website presents EJS as a simple templating language that generates HTML markup with plain JavaScript."
    source_url: "https://ejs.co/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Express website presents Express as a web application framework for Node.js."
    source_url: "https://expressjs.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "handlebars"
  install_command: "npm install handlebars"
  module_formats: ["cjs"]
maintainer:
  name: kpdecker
  type: unknown
---

# handlebars

## Overview
Handlebars provides the power necessary to let you build semantic templates effectively with no frustration.

## When to use
- You are working on a npm project and need: Handlebars provides the power necessary to let you build semantic templates effectively with no frustration.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install handlebars
```

## Configuration and usage
See the upstream documentation at https://handlebarsjs.com/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.7.10 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists handlebars version 4.7.10 under license MIT (accessed 2026-12-12). | registry.npmjs.org/handlebars | 2026-12-12 |
| `ev-002` | Demand evidence: 60,490,390 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/handlebars | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
