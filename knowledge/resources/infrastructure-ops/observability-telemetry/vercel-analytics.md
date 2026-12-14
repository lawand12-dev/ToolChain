---
schema_version: "2.0.0"
id: "tech:vercel-analytics"
record_revision: 2
kind: "library"
name: "@vercel/analytics"
aliases: []
summary: "Gain real-time traffic insights with Vercel Web Analytics."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source"]
external_ids: {npm_package: "@vercel/analytics", github_repo: "vercel/analytics"}
links:
  official_site: null
  documentation: https://vercel.com/analytics
  repository: "https://github.com/vercel/analytics"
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
  note: "Listed on the npm registry at version 2.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.0.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2022-10-24"},{"major":"1","status":"unknown","released_at":"2023-04-19"},{"major":"2","status":"current","released_at":"2026-03-10"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Gain real-time traffic insights with Vercel Web Analytics."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:vue
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:nextjs
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:nuxt
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: tech:react
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-009"]
  - target_id: tech:svelte
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-010"]
  - target_id: tech:sveltekit
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-011"]
  - target_id: tech:remix
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-012"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @vercel/analytics version 2.0.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@vercel%2fanalytics", "source_tier": "tier2_registry_advisory", "version_scope": "2.0.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 9,606,835 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@vercel%2Fanalytics", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @vercel/analytics module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40vercel%2Fanalytics","source_tier":"tier2_registry_advisory","version_scope":"2.0.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:vercel-analytics: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40vercel%2Fanalytics).'
    source_url: https://registry.npmjs.org/%40vercel%2Fanalytics
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:vercel-analytics: links.documentation (source: https://github.com/vercel/analytics).'
    source_url: https://github.com/vercel/analytics
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship integrates_with tech:vue for tech:vercel-analytics: npm registry marks optional peerDependency vue@^3 for @vercel/analytics@2.0.1 (explicitly supported framework integration) (source:…'
    source_url: https://registry.npmjs.org/%40vercel%2Fanalytics
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship integrates_with tech:nextjs for tech:vercel-analytics: npm registry marks optional peerDependency next@>= 13 for @vercel/analytics@2.0.1 (explicitly supported framework integration) (source:…'
    source_url: https://registry.npmjs.org/%40vercel%2Fanalytics
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship integrates_with tech:nuxt for tech:vercel-analytics: npm registry marks optional peerDependency nuxt@>= 3 for @vercel/analytics@2.0.1 (explicitly supported framework integration) (source:…'
    source_url: https://registry.npmjs.org/%40vercel%2Fanalytics
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: relationship integrates_with tech:react for tech:vercel-analytics: npm registry marks optional peerDependency react@^18 || ^19 || ^19.0.0-rc for @vercel/analytics@2.0.1 (explicitly supported framework integration) (source:…'
    source_url: https://registry.npmjs.org/%40vercel%2Fanalytics
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-010
    claim: 'Staging draft evidence: relationship integrates_with tech:svelte for tech:vercel-analytics: npm registry marks optional peerDependency svelte@>= 4 for @vercel/analytics@2.0.1 (explicitly supported framework integration) (source:…'
    source_url: https://registry.npmjs.org/%40vercel%2Fanalytics
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-011
    claim: 'Staging draft evidence: relationship integrates_with tech:sveltekit for tech:vercel-analytics: npm registry marks optional peerDependency @sveltejs/kit@^1 || ^2 for @vercel/analytics@2.0.1 (explicitly supported framework integration) (source:…'
    source_url: https://registry.npmjs.org/%40vercel%2Fanalytics
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-012
    claim: 'Staging draft evidence: relationship integrates_with tech:remix for tech:vercel-analytics: npm registry marks optional peerDependency @remix-run/react@^2 for @vercel/analytics@2.0.1 (explicitly supported framework integration) (source:…'
    source_url: https://registry.npmjs.org/%40vercel%2Fanalytics
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-013
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40vercel%2Fanalytics). npm time: major 0 last published 2023-02-28; major 2 first published 2026-02-17; zero publishes since'
    source_url: https://registry.npmjs.org/%40vercel%2Fanalytics
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@vercel/analytics"
  install_command: "npm install @vercel/analytics"
  module_formats: ["esm", "cjs"]
maintainer:
  name: matheuss
  type: unknown
---

# @vercel/analytics

## Overview
Gain real-time traffic insights with Vercel Web Analytics.

## When to use
- You are working on a npm project and need: Gain real-time traffic insights with Vercel Web Analytics.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @vercel/analytics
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
- Latest stable recorded at creation: 2.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @vercel/analytics version 2.0.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@vercel%2fanalytics | 2026-12-12 |
| `ev-002` | Demand evidence: 9,606,835 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@vercel%2Fanalytics | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
