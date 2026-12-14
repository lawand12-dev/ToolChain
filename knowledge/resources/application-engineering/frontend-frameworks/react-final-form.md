---
schema_version: "2.0.0"
id: "tech:react-final-form"
record_revision: 2
kind: "library"
name: "React Final Form"
aliases: []
summary: "React Final Form subscription-based form state library."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "react-final-form", github_repo: "final-form/react-final-form"}
links:
  official_site: null
  documentation: https://final-form.org/react
  repository: "https://github.com/final-form/react-final-form"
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
  note: "Listed on the npm registry at version 7.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.0.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2017-08-03"},{"major":"1","status":"eol","released_at":"2017-11-27","snapshot_path":"knowledge/versions/tech-react-final-form/1.md","migration_url":"https://registry.npmjs.org/react-final-form"},{"major":"2","status":"eol","released_at":"2017-12-18","snapshot_path":"knowledge/versions/tech-react-final-form/2.md","migration_url":"https://registry.npmjs.org/react-final-form"},{"major":"3","status":"eol","released_at":"2018-01-12","snapshot_path":"knowledge/versions/tech-react-final-form/3.md","migration_url":"https://registry.npmjs.org/react-final-form"},{"major":"4","status":"eol","released_at":"2018-11-15","snapshot_path":"knowledge/versions/tech-react-final-form/4.md","migration_url":"https://registry.npmjs.org/react-final-form"},{"major":"5","status":"eol","released_at":"2019-05-15","snapshot_path":"knowledge/versions/tech-react-final-form/5.md","migration_url":"https://registry.npmjs.org/react-final-form"},{"major":"6","status":"eol","released_at":"2019-05-27","snapshot_path":"knowledge/versions/tech-react-final-form/6.md","migration_url":"https://registry.npmjs.org/react-final-form"},{"major":"7","status":"current","released_at":"2025-06-07"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: React Final Form subscription-based form state library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:final-form
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:react
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists react-final-form version 7.0.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/react-final-form", "source_tier": "tier2_registry_advisory", "version_scope": "7.0.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 718,594 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/react-final-form", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms react-final-form module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/react-final-form","source_tier":"tier2_registry_advisory","version_scope":"7.0.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:react-final-form: maintainer.name, maintainer.type (source: https://registry.npmjs.org/react-final-form).'
    source_url: https://registry.npmjs.org/react-final-form
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:react-final-form: links.documentation (source: https://github.com/final-form/react-final-form).'
    source_url: https://github.com/final-form/react-final-form
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:final-form for tech:react-final-form: npm registry peerDependencies of react-final-form@7.0.1: final-form@^5.0.0 (source: https://registry.npmjs.org/react-final-form).'
    source_url: https://registry.npmjs.org/react-final-form
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:react for tech:react-final-form: npm registry peerDependencies of react-final-form@7.0.1: react@^16.8.0 || ^17.0.0 || ^18.0.0 || ^19.0.0 (source: https://registry.npmjs.org/react-final-form).'
    source_url: https://registry.npmjs.org/react-final-form
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/react-final-form). npm time: major 0 last published 2017-11-27; major 5 first published 2019-05-15; zero publishes since || npm time: major 1 las…'
    source_url: https://registry.npmjs.org/react-final-form
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "react-final-form"
  install_command: "npm install react-final-form"
  module_formats: ["esm", "cjs"]
maintainer:
  name: erikras
  type: unknown
---

# React Final Form

## Overview
React Final Form subscription-based form state library.

## When to use
- You are working on a npm project and need: React Final Form subscription-based form state library.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install react-final-form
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
- Latest stable recorded at creation: 7.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists react-final-form version 7.0.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/react-final-form | 2026-12-12 |
| `ev-002` | Demand evidence: 718,594 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/react-final-form | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
