---
schema_version: "2.0.0"
id: "tech:react-easy-crop"
record_revision: 2
kind: "library"
name: "React Easy Crop"
aliases: []
summary: "React-Easy-Crop image cropping component for React."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "react-easy-crop", github_repo: "ValentinH/react-easy-crop"}
links:
  official_site: "https://ValentinH.github.io/react-easy-crop/"
  documentation: null
  repository: "https://github.com/ValentinH/react-easy-crop"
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
  note: "Listed on the npm registry at version 6.2.5 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.2.5","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2018-06-19"},{"major":"2","status":"eol","released_at":"2020-01-05","snapshot_path":"knowledge/versions/tech-react-easy-crop/2.md","migration_url":"https://registry.npmjs.org/react-easy-crop"},{"major":"3","status":"eol","released_at":"2020-05-15","snapshot_path":"knowledge/versions/tech-react-easy-crop/3.md","migration_url":"https://registry.npmjs.org/react-easy-crop"},{"major":"4","status":"eol","released_at":"2021-11-29","snapshot_path":"knowledge/versions/tech-react-easy-crop/4.md","migration_url":"https://registry.npmjs.org/react-easy-crop"},{"major":"5","status":"unknown","released_at":"2023-06-26"},{"major":"6","status":"current","released_at":"2026-06-10"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: React-Easy-Crop image cropping component for React."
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
    evidence_ids: ["ev-005"]
  - target_id: tech:types-react
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists react-easy-crop version 6.2.5 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/react-easy-crop", "source_tier": "tier2_registry_advisory", "version_scope": "6.2.5", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 6,003,022 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/react-easy-crop", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms react-easy-crop module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/react-easy-crop","source_tier":"tier2_registry_advisory","version_scope":"6.2.5","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:react-easy-crop: maintainer.name, maintainer.type (source: https://registry.npmjs.org/react-easy-crop).'
    source_url: https://registry.npmjs.org/react-easy-crop
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:react for tech:react-easy-crop: npm registry peerDependencies of react-easy-crop@6.2.5: react@>=16.4.0 (source: https://registry.npmjs.org/react-easy-crop).'
    source_url: https://registry.npmjs.org/react-easy-crop
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship integrates_with tech:types-react for tech:react-easy-crop: npm registry marks optional peerDependency @types/react@* for react-easy-crop@6.2.5 (explicitly supported framework integration) (source:…'
    source_url: https://registry.npmjs.org/react-easy-crop
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/react-easy-crop). npm time: major 1 last published 2019-12-28; major 4 first published 2021-11-29; zero publishes since || npm time: major 2 last…'
    source_url: https://registry.npmjs.org/react-easy-crop
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "react-easy-crop"
  install_command: "npm install react-easy-crop"
  module_formats: ["esm", "cjs"]
maintainer:
  name: valentinhervieu
  type: unknown
---

# React Easy Crop

## Overview
React-Easy-Crop image cropping component for React.

## When to use
- You are working on a npm project and need: React-Easy-Crop image cropping component for React.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install react-easy-crop
```

## Configuration and usage
See the upstream documentation at https://ValentinH.github.io/react-easy-crop/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 6.2.5 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists react-easy-crop version 6.2.5 under license MIT (accessed 2026-12-12). | registry.npmjs.org/react-easy-crop | 2026-12-12 |
| `ev-002` | Demand evidence: 6,003,022 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/react-easy-crop | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
