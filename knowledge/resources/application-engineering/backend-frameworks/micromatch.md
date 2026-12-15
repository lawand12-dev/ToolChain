---
schema_version: "2.0.0"
id: "tech:micromatch"
record_revision: 3
kind: "library"
name: "micromatch"
aliases: []
summary: Micromatch is glob matching for javascript/node.js, a replacement and faster alternative to minimatch and multimatch.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "micromatch", github_repo: "micromatch/micromatch"}
links:
  official_site: null
  documentation: "https://github.com/micromatch/micromatch/blob/HEAD/README.md"
  repository: "https://github.com/micromatch/micromatch"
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
  note: "Listed on the npm registry at version 4.0.8 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.0.8","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2014-11-25"},{"major":"1","status":"eol","released_at":"2014-12-28","snapshot_path":"knowledge/versions/tech-micromatch/1.md","migration_url":"https://registry.npmjs.org/micromatch"},{"major":"2","status":"eol","released_at":"2015-03-06","snapshot_path":"knowledge/versions/tech-micromatch/2.md","migration_url":"https://registry.npmjs.org/micromatch"},{"major":"3","status":"eol","released_at":"2017-05-29","snapshot_path":"knowledge/versions/tech-micromatch/3.md","migration_url":"https://registry.npmjs.org/micromatch"},{"major":"4","status":"current","released_at":"2019-04-10"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Glob matching for javascript/node.js."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:minimatch", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Micromatch describes itself as a faster drop-in replacement to minimatch for wildcard and glob matching.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:webpack", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Micromatch's repository description lists webpack among projects using micromatch for glob matching.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:picomatch", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "micromatch provides glob matching for JavaScript and Node.js, while picomatch is a lightweight glob matcher for patterns and strings.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official micromatch/micromatch LICENSE file is the MIT license text for micromatch.", source_url: "https://github.com/micromatch/micromatch/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official micromatch/micromatch release tag 4.0.8 confirms version 4.0.8 of micromatch.", source_url: "https://github.com/micromatch/micromatch/releases/tag/4.0.8", source_tier: "tier1_official_primary", version_scope: "4.0.8", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "alternative_to tie to tech:minimatch documented: Micromatch describes itself as a faster drop-in replacement to minimatch for wildcard and glob matching.", "source_url": "https://github.com/micromatch/micromatch", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official package manifest at tag 4.0.8 declares a main entry of index.js for micromatch.", source_url: "https://github.com/micromatch/micromatch/blob/4.0.8/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official package manifest at tag 4.0.8 declares micromatch version 4.0.8 under the MIT license."
    source_url: "https://github.com/micromatch/micromatch/blob/4.0.8/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.0.8"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official repository README describes micromatch as glob matching for javascript/node.js and a faster alternative to minimatch and multimatch."
    source_url: "https://github.com/micromatch/micromatch/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/micromatch/micromatch). README: ''Glob matching for javascript/node.js. A replacement and faster alternative to minimatch and multimatch.'''
    source_url: https://github.com/micromatch/micromatch
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "micromatch"
  install_command: "npm install micromatch"
  module_formats: ["cjs"]
maintainer:
  name: jonschlinkert
  type: unknown
---

# micromatch

## Overview
Glob matching for javascript/node.js.

## When to use
- You are working on a npm project and need: Glob matching for javascript/node.js.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install micromatch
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
- Latest stable recorded at creation: 4.0.8 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists micromatch version 4.0.8 under license MIT (accessed 2026-12-12). | registry.npmjs.org/micromatch | 2026-12-12 |
| `ev-002` | Demand evidence: 224,486,324 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/micromatch | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
