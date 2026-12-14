---
schema_version: "2.0.0"
id: "tech:sentry-react"
record_revision: 2
kind: "library"
name: "Sentry React SDK"
aliases: []
summary: '@sentry/react is the official Sentry SDK for monitoring React applications, with React-specific features documented.'
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source"]
external_ids: {npm_package: "@sentry/react", github_repo: "getsentry/sentry-javascript"}
links:
  official_site: null
  documentation: https://github.com/getsentry/sentry-javascript/tree/master/packages/react
  repository: https://github.com/getsentry/sentry-javascript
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
  note: "Listed on the npm registry at version 11.27.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"11.27.0","lts":null,"tracked_majors":[{"major":"5","status":"eol","released_at":"2020-06-03"},{"major":"6","status":"eol","released_at":"2021-01-19","snapshot_path":"knowledge/versions/tech-sentry-react/6.md","migration_url":"https://registry.npmjs.org/%40sentry%2Freact"},{"major":"7","status":"unknown","released_at":"2022-05-30"},{"major":"8","status":"unknown","released_at":"2024-05-13"},{"major":"9","status":"unknown","released_at":"2025-02-10"},{"major":"10","status":"unknown","released_at":"2025-07-31"},{"major":"11","status":"current","released_at":"2026-09-23"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Official Sentry SDK for React.js."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:sentry-browser
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @sentry/react version 11.27.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@sentry%2freact", "source_tier": "tier2_registry_advisory", "version_scope": "11.27.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 44,586,762 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@sentry%2Freact", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @sentry/react module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40sentry%2Freact","source_tier":"tier2_registry_advisory","version_scope":"11.27.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:sentry-react: maintainer.name, maintainer.type, links.documentation (source: https://registry.npmjs.org/%40sentry%2Freact).'
    source_url: https://registry.npmjs.org/%40sentry%2Freact
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:sentry-react: links.repository (source: https://github.com/getsentry/sentry-javascript).'
    source_url: https://github.com/getsentry/sentry-javascript
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:sentry-browser for tech:sentry-react: npm registry dependencies of @sentry/react@11.27.0: 11.27.0 (source: https://registry.npmjs.org/%40sentry%2Freact).'
    source_url: https://registry.npmjs.org/%40sentry%2Freact
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40sentry%2Freact). npm time: major 5 last published 2021-01-13; major 7 first published 2022-04-11; zero publishes since || npm time: major 6 la…'
    source_url: https://registry.npmjs.org/%40sentry%2Freact
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/getsentry/sentry-javascript). README at packages/react/README.md: ''# Official Sentry SDK for ReactJS'' ''The official Sentry SDK for monitoring React applications.'' Docume…'
    source_url: https://github.com/getsentry/sentry-javascript
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@sentry/react"
  install_command: "npm install @sentry/react"
  module_formats: ["esm", "cjs"]
maintainer:
  name: sentry-bot
  type: unknown
---

# Sentry React SDK

## Overview
Official Sentry SDK for React.js.

## When to use
- You are working on a npm project and need: Official Sentry SDK for React.js.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @sentry/react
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
- Latest stable recorded at creation: 11.27.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @sentry/react version 11.27.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@sentry%2freact | 2026-12-12 |
| `ev-002` | Demand evidence: 44,586,762 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@sentry%2Freact | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
