---
schema_version: "2.0.0"
id: "tech:consola"
record_revision: 2
kind: "library"
name: "consola"
aliases: []
summary: consola is an elegant console wrapper that is easy to use, with fancy output fallback for minimal environments and a consistent command line interface experience.
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source"]
external_ids: {npm_package: "consola", github_repo: "unjs/consola"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/unjs/consola"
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
  note: "Listed on the npm registry at version 3.4.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.4.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2018-03-31"},{"major":"1","status":"eol","released_at":"2018-03-31","snapshot_path":"knowledge/versions/tech-consola/1.md","migration_url":"https://registry.npmjs.org/consola"},{"major":"2","status":"eol","released_at":"2018-11-02","snapshot_path":"knowledge/versions/tech-consola/2.md","migration_url":"https://registry.npmjs.org/consola"},{"major":"3","status":"current","released_at":"2023-04-11"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Elegant Console Wrapper."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:nuxt
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists consola version 3.4.2 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/consola", "source_tier": "tier2_registry_advisory", "version_scope": "3.4.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 68,062,494 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/consola", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms consola module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/consola","source_tier":"tier2_registry_advisory","version_scope":"3.4.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:consola: maintainer.name, maintainer.type (source: https://registry.npmjs.org/consola).'
    source_url: https://registry.npmjs.org/consola
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/consola). npm time: major 0 last published 2018-03-31; major 3 first published 2023-03-28; zero publishes since || npm time: major 1 last publish…'
    source_url: https://registry.npmjs.org/consola
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/unjs/consola). README: ''Elegant Console Wrapper'' and ''Easy to use'' ''Fancy output with fallback for minimal environments'' ''Consistent command line interface (CLI) experie…'
    source_url: https://github.com/unjs/consola
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:nuxt for tech:consola: Target-side (Nuxt Kit logging docs): ''Nuxt provides a logger instance that you can use to log messages with extra features.'' + ''Returns a logger instance. It uses consola under the…'
    source_url: https://nuxt.com/docs/4.x/api/kit/logging
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "consola"
  install_command: "npm install consola"
  module_formats: ["esm", "cjs"]
maintainer:
  name: atinux
  type: unknown
---

# consola

## Overview
Elegant Console Wrapper.

## When to use
- You are working on a npm project and need: Elegant Console Wrapper.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install consola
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
- Latest stable recorded at creation: 3.4.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists consola version 3.4.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/consola | 2026-12-12 |
| `ev-002` | Demand evidence: 68,062,494 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/consola | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
