---
schema_version: "2.0.0"
id: "tech:rollup-plugin-visualizer"
record_revision: 1
kind: "runtime_toolchain"
name: "rollup-plugin-visualizer"
aliases: []
summary: "Visualize and analyze bundle sizes and module dependencies in Rollup, Rolldown, and Vite."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "rollup-plugin-visualizer", github_repo: "btd/rollup-plugin-visualizer"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/btd/rollup-plugin-visualizer"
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
  note: "Listed on the npm registry at version 7.3.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "7.3.0", lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Visualize and analyze bundle sizes and module dependencies in Rollup, Rolldown, and Vite."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:open
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:picomatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:yargs
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists rollup-plugin-visualizer version 7.3.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/rollup-plugin-visualizer", "source_tier": "tier2_registry_advisory", "version_scope": "7.3.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 12,786,519 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/rollup-plugin-visualizer", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:rollup-plugin-visualizer: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/btd/rollup-plugin-visualizer).'
    source_url: https://github.com/btd/rollup-plugin-visualizer
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:open for tech:rollup-plugin-visualizer: npm registry dependencies of rollup-plugin-visualizer@7.3.0: open ^11.0.0 (source: https://registry.npmjs.org/rollup-plugin-visualizer).'
    source_url: https://registry.npmjs.org/rollup-plugin-visualizer
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:picomatch for tech:rollup-plugin-visualizer: npm registry dependencies of rollup-plugin-visualizer@7.3.0: picomatch ^4.0.5 (source: https://registry.npmjs.org/rollup-plugin-visualizer).'
    source_url: https://registry.npmjs.org/rollup-plugin-visualizer
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:yargs for tech:rollup-plugin-visualizer: npm registry dependencies of rollup-plugin-visualizer@7.3.0: yargs ^18.1.0 (source: https://registry.npmjs.org/rollup-plugin-visualizer).'
    source_url: https://registry.npmjs.org/rollup-plugin-visualizer
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/btd/rollup-plugin-visualizer). README for btd/rollup-plugin-visualizer describes “Visualize and analyze bundle sizes and module dependencies in Rollup, Rolldown, a…'
    source_url: https://github.com/btd/rollup-plugin-visualizer
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: btd
  type: unknown
  url: https://github.com/btd
spec:
  role: bundler
  target_languages:
    - JavaScript
    - TypeScript
  install_methods:
    - npm
    - npx
    - yarn
  lockfile_formats: []
  supported_specs:
    - Rollup/Rolldown/Vite bundle analysis visualization
  native_targets:
    - node
    - web
---

# rollup-plugin-visualizer

## Overview
Visualize and analyze bundle sizes and module dependencies in Rollup, Rolldown, and Vite.

## When to use
- You are working on a npm project and need: Visualize and analyze bundle sizes and module dependencies in Rollup, Rolldown, and Vite.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install rollup-plugin-visualizer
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
- Latest stable recorded at creation: 7.3.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists rollup-plugin-visualizer version 7.3.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/rollup-plugin-visualizer | 2026-12-12 |
| `ev-002` | Demand evidence: 12,786,519 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/rollup-plugin-visualizer | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
