---
schema_version: "2.0.0"
id: "tech:react-pdf-renderer"
record_revision: 2
kind: "library"
name: "React PDF Renderer"
aliases: []
summary: "React renderer for generating PDF documents declaratively."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@react-pdf/renderer", github_repo: "diegomura/react-pdf"}
links:
  official_site: null
  documentation: https://react-pdf.org
  repository: "https://github.com/diegomura/react-pdf"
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
  note: "Listed on the npm registry at version 4.9.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.9.2","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2018-12-06"},{"major":"2","status":"eol","released_at":"2021-04-06","snapshot_path":"knowledge/versions/tech-react-pdf-renderer/2.md","migration_url":"https://registry.npmjs.org/%40react-pdf%2Frenderer"},{"major":"3","status":"unknown","released_at":"2022-08-30"},{"major":"4","status":"current","released_at":"2024-09-23"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: React renderer for generating PDF documents declaratively."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:react
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @react-pdf/renderer version 4.9.2 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@react-pdf%2frenderer", "source_tier": "tier2_registry_advisory", "version_scope": "4.9.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 10,660,503 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@react-pdf/renderer", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @react-pdf/renderer module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40react-pdf%2Frenderer","source_tier":"tier2_registry_advisory","version_scope":"4.9.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:react-pdf-renderer: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40react-pdf%2Frenderer).'
    source_url: https://registry.npmjs.org/%40react-pdf%2Frenderer
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:react-pdf-renderer: links.documentation (source: https://github.com/diegomura/react-pdf).'
    source_url: https://github.com/diegomura/react-pdf
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:react for tech:react-pdf-renderer: npm registry peerDependencies of @react-pdf/renderer@4.9.2: react@^16.8.0 || ^17.0.0 || ^18.0.0 || ^19.0.0 (source: https://registry.npmjs.org/%40react-pdf%2Frenderer).'
    source_url: https://registry.npmjs.org/%40react-pdf%2Frenderer
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40react-pdf%2Frenderer). npm time: major 1 last published 2021-09-25; major 4 first published 2024-09-23; zero publishes since || npm time: majo…'
    source_url: https://registry.npmjs.org/%40react-pdf%2Frenderer
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@react-pdf/renderer"
  install_command: "npm install @react-pdf/renderer"
  module_formats: ["esm"]
maintainer:
  name: diegomura
  type: unknown
---

# React PDF Renderer

## Overview
React renderer for generating PDF documents declaratively.

## When to use
- You are working on a npm project and need: React renderer for generating PDF documents declaratively.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @react-pdf/renderer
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
- Latest stable recorded at creation: 4.9.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @react-pdf/renderer version 4.9.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@react-pdf%2frenderer | 2026-12-12 |
| `ev-002` | Demand evidence: 10,660,503 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@react-pdf/renderer | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
