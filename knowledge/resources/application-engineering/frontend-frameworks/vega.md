---
schema_version: "2.0.0"
id: "tech:vega"
record_revision: 2
kind: "library"
name: "Vega"
aliases: []
summary: "Data visualization grammar for declarative interactive charts."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "vega", github_repo: "vega/vega"}
links:
  official_site: "https://github.com/vega/vega/tree/main/packages/vega#readme"
  documentation: https://vega.github.io/vega
  repository: "https://github.com/vega/vega"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 6.4.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.4.2","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2013-04-02"},{"major":"2","status":"eol","released_at":"2015-07-13","snapshot_path":"knowledge/versions/tech-vega/2.md","migration_url":"https://registry.npmjs.org/vega"},{"major":"3","status":"eol","released_at":"2017-08-10","snapshot_path":"knowledge/versions/tech-vega/3.md","migration_url":"https://registry.npmjs.org/vega"},{"major":"4","status":"eol","released_at":"2018-07-03","snapshot_path":"knowledge/versions/tech-vega/4.md","migration_url":"https://registry.npmjs.org/vega"},{"major":"5","status":"unknown","released_at":"2019-03-05"},{"major":"6","status":"current","released_at":"2025-03-27"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Data visualization grammar for declarative interactive charts."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:d3
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:vega-lite
    relation: works_with
    status: verified
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists vega version 6.4.2 under license BSD-3-Clause (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/vega", "source_tier": "tier2_registry_advisory", "version_scope": "6.4.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 2,626,023 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/vega", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms vega module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/vega","source_tier":"tier2_registry_advisory","version_scope":"6.4.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:vega: maintainer.name, maintainer.type (source: https://registry.npmjs.org/vega).'
    source_url: https://registry.npmjs.org/vega
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:vega: links.documentation (source: https://github.com/vega/vega).'
    source_url: https://github.com/vega/vega
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/vega). npm time: major 1 last published 2015-07-01; major 3 first published 2016-11-03; zero publishes since || npm time: major 2 last published…'
    source_url: https://registry.npmjs.org/vega
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:d3 for tech:vega: Official docs: ''Vega is one such tool, and Vega uses D3 heavily within its implementation.'' + ''Vega provides a higher-level visualization specification language on top of D3.'' (source:…'
    source_url: https://vega.github.io/vega/about/vega-and-d3/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:vega-lite for tech:vega: Official Vega-Lite site (Context web-scrape highlights): ''Compared to Vega, Vega-Lite provides a more concise and convenient form to author common visualizations. As Vega-Lite can…'
    source_url: https://vega.github.io/vega-lite/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "vega"
  install_command: "npm install vega"
  module_formats: ["esm"]
maintainer:
  name: domoritz
  type: unknown
---

# Vega

## Overview
Data visualization grammar for declarative interactive charts.

## When to use
- You are working on a npm project and need: Data visualization grammar for declarative interactive charts.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install vega
```

## Configuration and usage
See the upstream documentation at https://github.com/vega/vega/tree/main/packages/vega#readme; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 6.4.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists vega version 6.4.2 under license BSD-3-Clause (accessed 2026-12-12). | registry.npmjs.org/vega | 2026-12-12 |
| `ev-002` | Demand evidence: 2,626,023 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/vega | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
