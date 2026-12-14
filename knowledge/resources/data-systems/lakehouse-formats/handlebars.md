---
schema_version: "2.0.0"
id: "tech:handlebars"
record_revision: 2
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
  documentation: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists handlebars version 4.7.10 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/handlebars", "source_tier": "tier2_registry_advisory", "version_scope": "4.7.10", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 60,490,390 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/handlebars", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms handlebars module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/handlebars","source_tier":"tier2_registry_advisory","version_scope":"4.7.10","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:handlebars: maintainer.name, maintainer.type (source: https://registry.npmjs.org/handlebars).'
    source_url: https://registry.npmjs.org/handlebars
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:minimist for tech:handlebars: npm registry dependencies of handlebars@4.7.10: ^1.2.8 (source: https://registry.npmjs.org/handlebars).'
    source_url: https://registry.npmjs.org/handlebars
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/handlebars). npm time: major 1 last published 2014-01-02; major 3 first published 2015-02-10; zero publishes since'
    source_url: https://registry.npmjs.org/handlebars
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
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
