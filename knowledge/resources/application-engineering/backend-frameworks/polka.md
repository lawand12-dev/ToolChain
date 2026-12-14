---
schema_version: "2.0.0"
id: "tech:polka"
record_revision: 1
kind: "framework"
name: "Polka"
aliases: []
summary: "A micro web server so fast, it'll make you dance! :dancers:."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "polka", github_repo: "lukeed/polka"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/lukeed/polka"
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
  note: "Listed on the npm registry at version 0.5.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.5.2", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2018-01-12"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: A micro web server so fast, it'll make you dance! :dancers:."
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
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists polka version 0.5.2 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/polka", "source_tier": "tier2_registry_advisory", "version_scope": "0.5.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,475,714 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/polka", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:polka: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/lukeed/polka).'
    source_url: https://github.com/lukeed/polka
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:polka: versions.tracked_majors (source: https://github.com/lukeed/polka/releases).'
    source_url: https://github.com/lukeed/polka/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/lukeed/polka). README for lukeed/polka describes “A micro web server so fast, it''ll make you dance! :dancers:.”; model/capabilities taken from README feature descr…'
    source_url: https://github.com/lukeed/polka
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: relationship alternative_to tech:express for tech:polka: README: "Polka is an extremely minimal, highly performant Express.js alternative" (source: https://raw.githubusercontent.com/lukeed/polka/HEAD/readme.md).'
    source_url: https://raw.githubusercontent.com/lukeed/polka/HEAD/readme.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: lukeed
  type: unknown
  url: https://github.com/lukeed
spec:
  domain: micro_http_server
  primary_languages:
    - JavaScript
  rendering_or_execution_model: Micro Node.js HTTP web server framework with middleware-style routing
  install_command: npm install polka
  routing_model: middleware_routing
  deployment_targets: []
  built_in_capabilities:
    - http_server
    - middleware
    - routing
  starter_cli: null
---

# Polka

## Overview
A micro web server so fast, it'll make you dance! :dancers:.

## When to use
- You are working on a npm project and need: A micro web server so fast, it'll make you dance! :dancers:.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install polka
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
- Latest stable recorded at creation: 0.5.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists polka version 0.5.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/polka | 2026-12-12 |
| `ev-002` | Demand evidence: 1,475,714 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/polka | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
