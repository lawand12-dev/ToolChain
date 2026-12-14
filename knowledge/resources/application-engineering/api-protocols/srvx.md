---
schema_version: "2.0.0"
id: "tech:srvx"
record_revision: 2
kind: "library"
name: "srvx"
aliases: []
summary: srvx is a universal server based on web standards that works with Node.js, Deno and Bun.
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "srvx"}
links:
  official_site: "https://srvx.h3.dev"
  documentation: null
  repository: null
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
  note: "Listed on the npm registry at version 1.0.10 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.0.10", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2024-09-16"}, {major: "1", status: "current", released_at: "2026-09-02"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Universal Server (srvx package)."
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
  - target_id: tech:deno
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: tech:nodejs
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists srvx version 1.0.10 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/srvx", "source_tier": "tier2_registry_advisory", "version_scope": "1.0.10", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 38,384,356 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/srvx", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms srvx module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/srvx","source_tier":"tier2_registry_advisory","version_scope":"1.0.10","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:srvx: maintainer.name, maintainer.type (source: https://registry.npmjs.org/srvx).'
    source_url: https://registry.npmjs.org/srvx
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:bun for tech:srvx: README intro: "Universal Server based on web standards. Works with Deno, Bun and Node.js" (source: https://raw.githubusercontent.com/h3js/srvx/HEAD/README.md).'
    source_url: https://raw.githubusercontent.com/h3js/srvx/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:deno for tech:srvx: README intro: "Universal Server based on web standards. Works with Deno, Bun and Node.js" (source: https://raw.githubusercontent.com/h3js/srvx/HEAD/README.md).'
    source_url: https://raw.githubusercontent.com/h3js/srvx/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:nodejs for tech:srvx: README intro: "Universal Server based on web standards. Works with Deno, Bun and Node.js" (source: https://raw.githubusercontent.com/h3js/srvx/HEAD/README.md).'
    source_url: https://raw.githubusercontent.com/h3js/srvx/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://srvx.h3.dev). Official site: ''Universal Server'' ''Based on web standards. Works with Node.js, Deno and Bun.'''
    source_url: https://srvx.h3.dev
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "srvx"
  install_command: "npm install srvx"
  module_formats: ["esm"]
maintainer:
  name: pi0
  type: unknown
---

# srvx

## Overview
Universal Server (srvx package).

## When to use
- You are working on a npm project and need: Universal Server (srvx package).

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install srvx
```

## Configuration and usage
See the upstream documentation at https://srvx.h3.dev; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.0.10 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists srvx version 1.0.10 under license MIT (accessed 2026-12-12). | registry.npmjs.org/srvx | 2026-12-12 |
| `ev-002` | Demand evidence: 38,384,356 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/srvx | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
