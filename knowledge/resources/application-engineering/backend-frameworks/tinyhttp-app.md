---
schema_version: "2.0.0"
id: "tech:tinyhttp-app"
record_revision: 1
kind: "framework"
name: "Tinyhttp"
aliases: []
summary: "0-legacy, tiny & fast web framework as a replacement of Express."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@tinyhttp/app", github_repo: "tinyhttp/tinyhttp"}
links:
  official_site: "https://tinyhttp.v1rtl.site"
  documentation: null
  repository: "https://github.com/tinyhttp/tinyhttp"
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
  note: "Listed on the npm registry at version 3.0.20 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.0.20","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2020-09-18"},{"major":"1","status":"current","released_at":"2020-11-24"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: 0-legacy, tiny & fast web framework as a replacement of Express."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:express
    relation: alternative_to
    status: verified
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @tinyhttp/app version 3.0.20 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@tinyhttp%2fapp", "source_tier": "tier2_registry_advisory", "version_scope": "3.0.20", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,059,820 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@tinyhttp%2Fapp", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:tinyhttp-app: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/tinyhttp/tinyhttp).'
    source_url: https://github.com/tinyhttp/tinyhttp
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:tinyhttp-app: versions.tracked_majors (source: https://github.com/tinyhttp/tinyhttp/releases).'
    source_url: https://github.com/tinyhttp/tinyhttp/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship alternative_to tech:express for tech:tinyhttp-app: README subtitle: "Tiny web framework as a replacement of Express" - explicitly positioned as an Express replacement. (source:…'
    source_url: https://raw.githubusercontent.com/tinyhttp/tinyhttp/master/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/tinyhttp/tinyhttp). README for tinyhttp/tinyhttp describes “0-legacy, tiny & fast web framework as a replacement of Express.”; model/capabilities taken from README…'
    source_url: https://github.com/tinyhttp/tinyhttp
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40tinyhttp%2Fapp). npm time: major 0 last published 2020-11-24; major 3 first published 2025-09-14; zero publishes since'
    source_url: https://registry.npmjs.org/%40tinyhttp%2Fapp
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: tinyhttp
  type: company
  url: https://github.com/tinyhttp
spec:
  domain: http_api_framework
  primary_languages:
    - TypeScript
  rendering_or_execution_model: Modern Express-like TypeScript web framework compiled to native ESM with middleware routing
  install_command: npm install @tinyhttp/app
  routing_model: middleware_routing
  deployment_targets: []
  built_in_capabilities:
    - http_server
    - middleware
    - routing
    - esm
  starter_cli: null
---

# Tinyhttp

## Overview
0-legacy, tiny & fast web framework as a replacement of Express.

## When to use
- You are working on a npm project and need: 0-legacy, tiny & fast web framework as a replacement of Express.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @tinyhttp/app
```

## Configuration and usage
See the upstream documentation at https://tinyhttp.v1rtl.site; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.0.20 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @tinyhttp/app version 3.0.20 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@tinyhttp%2fapp | 2026-12-12 |
| `ev-002` | Demand evidence: 1,059,820 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@tinyhttp%2Fapp | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
