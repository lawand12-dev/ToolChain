---
schema_version: "2.0.0"
id: "tech:html-webpack-plugin"
record_revision: 1
kind: "runtime_toolchain"
name: "html-webpack-plugin"
aliases: []
summary: "Simplifies creation of HTML files to serve your webpack bundles."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "html-webpack-plugin", github_repo: "jantimon/html-webpack-plugin"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/jantimon/html-webpack-plugin"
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
  note: "Listed on the npm registry at version 5.6.8 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "5.6.8", lts: null, tracked_majors: [{major: "2", status: "current", released_at: "2015-06-30"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Simplifies creation of HTML files to serve your webpack bundles."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:lodash
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:tapable
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists html-webpack-plugin version 5.6.8 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/html-webpack-plugin", "source_tier": "tier2_registry_advisory", "version_scope": "5.6.8", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 18,175,032 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/html-webpack-plugin", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:html-webpack-plugin: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/jantimon/html-webpack-plugin).'
    source_url: https://github.com/jantimon/html-webpack-plugin
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:lodash for tech:html-webpack-plugin: npm registry dependencies of html-webpack-plugin@5.6.8: lodash ^4.17.21 (source: https://registry.npmjs.org/html-webpack-plugin).'
    source_url: https://registry.npmjs.org/html-webpack-plugin
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:tapable for tech:html-webpack-plugin: npm registry dependencies of html-webpack-plugin@5.6.8: tapable ^2.0.0 (source: https://registry.npmjs.org/html-webpack-plugin).'
    source_url: https://registry.npmjs.org/html-webpack-plugin
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:html-webpack-plugin: versions.tracked_majors (source: https://github.com/jantimon/html-webpack-plugin/releases).'
    source_url: https://github.com/jantimon/html-webpack-plugin/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/jantimon/html-webpack-plugin). README for jantimon/html-webpack-plugin describes “Simplifies creation of HTML files to serve your webpack bundles.”; install tokens…'
    source_url: https://github.com/jantimon/html-webpack-plugin
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: jantimon
  type: unknown
  url: https://github.com/jantimon
spec:
  role: bundler
  target_languages:
    - JavaScript
    - HTML
  install_methods:
    - npm
    - yarn
  lockfile_formats: []
  supported_specs:
    - webpack HTML generation
    - template handling
  native_targets:
    - node
---

# html-webpack-plugin

## Overview
Simplifies creation of HTML files to serve your webpack bundles.

## When to use
- You are working on a npm project and need: Simplifies creation of HTML files to serve your webpack bundles.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install html-webpack-plugin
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
- Latest stable recorded at creation: 5.6.8 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists html-webpack-plugin version 5.6.8 under license MIT (accessed 2026-12-12). | registry.npmjs.org/html-webpack-plugin | 2026-12-12 |
| `ev-002` | Demand evidence: 18,175,032 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/html-webpack-plugin | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
