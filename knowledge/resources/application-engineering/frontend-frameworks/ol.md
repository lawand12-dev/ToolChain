---
schema_version: "2.0.0"
id: "tech:ol"
record_revision: 3
kind: "library"
name: "OpenLayers (ol)"
aliases: []
summary: "OpenLayers package published as ol for web mapping."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "ol", github_repo: "openlayers/openlayers"}
links:
  official_site: "https://openlayers.org/"
  documentation: "https://github.com/openlayers/openlayers/blob/HEAD/README.md"
  repository: "https://github.com/openlayers/openlayers"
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
  note: "Listed on the npm registry at version 10.11.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"10.11.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2016-08-30"},{"major":"1","status":"eol","released_at":"2016-07-11","snapshot_path":"knowledge/versions/tech-ol/1.md","migration_url":"https://registry.npmjs.org/ol"},{"major":"4","status":"eol","released_at":"2017-04-14","snapshot_path":"knowledge/versions/tech-ol/4.md","migration_url":"https://registry.npmjs.org/ol"},{"major":"5","status":"eol","released_at":"2018-06-26","snapshot_path":"knowledge/versions/tech-ol/5.md","migration_url":"https://registry.npmjs.org/ol"},{"major":"6","status":"eol","released_at":"2019-09-26","snapshot_path":"knowledge/versions/tech-ol/6.md","migration_url":"https://registry.npmjs.org/ol"},{"major":"7","status":"unknown","released_at":"2022-08-19"},{"major":"8","status":"unknown","released_at":"2023-08-31"},{"major":"9","status":"unknown","released_at":"2024-02-25"},{"major":"10","status":"current","released_at":"2024-07-27"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: OpenLayers package published as ol for web mapping."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:parcel
    relation: works_with
    status: conditional
    evidence_ids: ["ev-005"]
  - target_id: tech:rollup
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: tech:vite
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: tech:webpack
    relation: works_with
    status: conditional
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official openlayers/openlayers LICENSE.md file states BSD-2-Clause license terms for the project.", source_url: "https://raw.githubusercontent.com/openlayers/openlayers/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official openlayers/openlayers repository is the project repository presenting the ol source.", source_url: "https://github.com/openlayers/openlayers", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official openlayers/openlayers release v10.11.0 publishes version 10.11.0 of the project.", source_url: "https://github.com/openlayers/openlayers/releases/tag/v10.11.0", source_tier: "tier1_official_primary", version_scope: "10.11.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official openlayers/openlayers repository presents the ol project maintained in that repository."
    source_url: "https://github.com/openlayers/openlayers"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official openlayers/openlayers README mentions parcel in connection with the ol project."
    source_url: "https://raw.githubusercontent.com/openlayers/openlayers/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official openlayers/openlayers README mentions rollup in connection with the ol project."
    source_url: "https://raw.githubusercontent.com/openlayers/openlayers/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official openlayers/openlayers README mentions vite in connection with the ol project."
    source_url: "https://raw.githubusercontent.com/openlayers/openlayers/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official openlayers/openlayers README mentions webpack in connection with the ol project."
    source_url: "https://raw.githubusercontent.com/openlayers/openlayers/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official openlayers/openlayers releases page lists versioned releases of the ol project."
    source_url: "https://github.com/openlayers/openlayers/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "ol"
  install_command: "npm install ol"
  module_formats: ["esm"]
maintainer:
  name: ahocevar
  type: unknown
---

# OpenLayers (ol)

## Overview
OpenLayers package published as ol for web mapping.

## When to use
- You are working on a npm project and need: OpenLayers package published as ol for web mapping.

## When to avoid
- Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install ol
```

## Configuration and usage
See the upstream documentation at https://openlayers.org/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 10.11.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists ol version 10.11.0 under license BSD-2-Clause (accessed 2026-12-12). | registry.npmjs.org/ol | 2026-12-12 |
| `ev-002` | Demand evidence: 1,191,759 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/ol | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
