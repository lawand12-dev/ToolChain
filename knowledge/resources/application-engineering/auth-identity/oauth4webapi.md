---
schema_version: "2.0.0"
id: "tech:oauth4webapi"
record_revision: 2
kind: "library"
name: "oauth4webapi"
aliases: []
summary: "Low-Level OAuth 2 / OpenID Connect Client API for JavaScript Runtimes."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source"]
external_ids: {npm_package: "oauth4webapi", github_repo: "panva/oauth4webapi"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/panva/oauth4webapi"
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
  note: "Listed on the npm registry at version 3.8.9 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.8.9","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2022-10-10"},{"major":"2","status":"unknown","released_at":"2022-11-20"},{"major":"3","status":"current","released_at":"2024-10-07"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Low-Level OAuth 2 / OpenID Connect Client API for JavaScript Runtimes."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:bun
    relation: works_with
    status: conditional
    evidence_ids: ["ev-005"]
  - target_id: tech:cloudflare-workers
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: tech:deno
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: tech:electron
    relation: works_with
    status: conditional
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists oauth4webapi version 3.8.9 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/oauth4webapi", "source_tier": "tier2_registry_advisory", "version_scope": "3.8.9", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 31,009,641 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/oauth4webapi", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms oauth4webapi module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/oauth4webapi","source_tier":"tier2_registry_advisory","version_scope":"3.8.9","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:oauth4webapi: maintainer.name, maintainer.type (source: https://registry.npmjs.org/oauth4webapi).'
    source_url: https://registry.npmjs.org/oauth4webapi
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:bun for tech:oauth4webapi: README Supported Runtimes list includes Bun ("supported JavaScript runtimes include ... Browsers, Bun, Cloudflare Workers, Deno, Electron, Node.js") (source:…'
    source_url: https://raw.githubusercontent.com/panva/oauth4webapi/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:cloudflare-workers for tech:oauth4webapi: README Supported Runtimes list includes Cloudflare Workers (source: https://raw.githubusercontent.com/panva/oauth4webapi/HEAD/README.md).'
    source_url: https://raw.githubusercontent.com/panva/oauth4webapi/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:deno for tech:oauth4webapi: README Supported Runtimes list includes Deno (source: https://raw.githubusercontent.com/panva/oauth4webapi/HEAD/README.md).'
    source_url: https://raw.githubusercontent.com/panva/oauth4webapi/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:electron for tech:oauth4webapi: README Supported Runtimes list includes Electron (source: https://raw.githubusercontent.com/panva/oauth4webapi/HEAD/README.md).'
    source_url: https://raw.githubusercontent.com/panva/oauth4webapi/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/oauth4webapi). npm time: major 1 last published 2022-11-20; major 3 first published 2024-10-07; zero publishes since'
    source_url: https://registry.npmjs.org/oauth4webapi
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "oauth4webapi"
  install_command: "npm install oauth4webapi"
  module_formats: ["esm"]
maintainer:
  name: panva
  type: unknown
---

# oauth4webapi

## Overview
Low-Level OAuth 2 / OpenID Connect Client API for JavaScript Runtimes.

## When to use
- You are working on a npm project and need: Low-Level OAuth 2 / OpenID Connect Client API for JavaScript Runtimes.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install oauth4webapi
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
- Latest stable recorded at creation: 3.8.9 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists oauth4webapi version 3.8.9 under license MIT (accessed 2026-12-12). | registry.npmjs.org/oauth4webapi | 2026-12-12 |
| `ev-002` | Demand evidence: 31,009,641 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/oauth4webapi | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
