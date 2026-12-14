---
schema_version: "2.0.0"
id: "tech:serve-static"
record_revision: 1
kind: "library"
name: "serve-static"
aliases: []
summary: "Serve static files (serve-static package)."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "serve-static", github_repo: "expressjs/serve-static"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/expressjs/serve-static"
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
  note: "Listed on the npm registry at version 2.2.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.2.1", lts: null, tracked_majors: [{major: "1", status: "unknown", released_at: "2014-06-12"}, {major: "2", status: "current", released_at: "2024-09-10"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Serve static files (serve-static package)."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Serve-static's examples include serving files with a vanilla node.js http server.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:express", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Serve-static is the Express project's middleware that creates a new middleware function to serve files from a root directory.", "status": "verified", "evidence_ids": ["ev-003"]}
  - target_id: tech:escape-html
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists serve-static version 2.2.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/serve-static", "source_tier": "tier2_registry_advisory", "version_scope": "2.2.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 234,924,080 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/serve-static", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: Serve-static's examples include serving files with a vanilla node.js http server.", "source_url": "https://github.com/expressjs/serve-static", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:serve-static: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/expressjs/serve-static).'
    source_url: https://github.com/expressjs/serve-static
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:escape-html for tech:serve-static: npm registry dependencies of serve-static@2.2.1: escape-html ^1.0.3 (source: https://registry.npmjs.org/serve-static).'
    source_url: https://registry.npmjs.org/serve-static
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:serve-static: versions.tracked_majors (source: https://github.com/expressjs/serve-static/releases).'
    source_url: https://github.com/expressjs/serve-static/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/expressjs/serve-static). npm registry serve-static@2.2.1 (main/types/exports inspected) plus README for expressjs/serve-static describing “Serve static files (serv…'
    source_url: https://github.com/expressjs/serve-static
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: expressjs
  type: company
  url: https://github.com/expressjs
spec:
  package_ecosystem: npm
  package_name: serve-static
  install_command: npm install serve-static
  module_formats:
    - cjs
  runtime_requirements: Node.js with Connect/Express middleware
  tree_shakeable: null
  typescript_types: definitely_typed
  zero_dependencies: false
---

# serve-static

## Overview
Serve static files (serve-static package).

## When to use
- You are working on a npm project and need: Serve static files (serve-static package).

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install serve-static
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
- Latest stable recorded at creation: 2.2.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists serve-static version 2.2.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/serve-static | 2026-12-12 |
| `ev-002` | Demand evidence: 234,924,080 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/serve-static | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
