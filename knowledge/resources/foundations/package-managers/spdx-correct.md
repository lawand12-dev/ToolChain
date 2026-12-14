---
schema_version: "2.0.0"
id: "tech:spdx-correct"
record_revision: 1
kind: "library"
name: "spdx-correct"
aliases: []
summary: spdx-correct corrects invalid SPDX license expressions, turning 'mit' into 'MIT' and 'Apache 2' into 'Apache-2.0', and returns null for licenses it does not recognize.
primary_category: "foundations"
subcategory: "package-managers"
tags: ["open-source"]
external_ids: {"npm_package":"spdx-correct","github_repo":"jslicense/spdx-correct.js"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/jslicense/spdx-correct.js"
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
  note: "Listed on the npm registry at version 4.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "4.0.0", lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: "You are working on a npm project and need: correct invalid SPDX expressions."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:spdx-expression-parse
    relation: requires
    status: unknown
    evidence_ids: ["ev-003"]
  - target_id: tech:spdx-license-ids
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists spdx-correct version 4.0.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/spdx-correct", "source_tier": "tier2_registry_advisory", "version_scope": "4.0.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 53,454,884 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/spdx-correct", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: relationship requires tech:spdx-expression-parse for tech:spdx-correct: npm registry dependencies of spdx-correct@4.0.0: spdx-expression-parse ^5.0.0 (source: https://registry.npmjs.org/spdx-correct).'
    source_url: https://registry.npmjs.org/spdx-correct
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:spdx-license-ids for tech:spdx-correct: npm registry dependencies of spdx-correct@4.0.0: spdx-license-ids ^3.0.0 (source: https://registry.npmjs.org/spdx-correct).'
    source_url: https://registry.npmjs.org/spdx-correct
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:spdx-correct: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/jslicense).'
    source_url: https://github.com/jslicense
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/jslicense/spdx-correct.js). npm registry spdx-correct@4.0.0 (main/types/exports inspected) plus README for jslicense/spdx-correct.js describing “correct invalid SP…'
    source_url: https://github.com/jslicense/spdx-correct.js
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://www.npmjs.com/package/spdx-correct). Registry channel=registry (npm package page for spdx-correct; spec.package_name matches): usage examples "correct(''mit''), ''MIT''", "correct(''Apa…'
    source_url: https://www.npmjs.com/package/spdx-correct
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-008
    claim: 'Staging draft evidence: dead repository link replaced with registry-evidenced successor (source: https://registry.npmjs.org/spdx-correct). (c) npm registry GET https://registry.npmjs.org/spdx-correct: dist-tags.latest=''4.0.0'' versions[''4.0.0''].repository.ur…'
    source_url: https://registry.npmjs.org/spdx-correct
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: jslicense
  type: company
  url: https://github.com/jslicense
spec:
  package_ecosystem: npm
  package_name: spdx-correct
  install_command: npm install spdx-correct
  module_formats:
    - cjs
  runtime_requirements: null
  tree_shakeable: null
  typescript_types: definitely_typed
  zero_dependencies: false
---

# spdx-correct

## Overview
correct invalid SPDX expressions.

## When to use
- You are working on a npm project and need: correct invalid SPDX expressions.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install spdx-correct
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
- Latest stable recorded at creation: 4.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists spdx-correct version 4.0.0 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/spdx-correct | 2026-12-12 |
| `ev-002` | Demand evidence: 53,454,884 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/spdx-correct | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
