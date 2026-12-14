---
schema_version: "2.0.0"
id: "tech:webpack-cli"
record_revision: 1
kind: "runtime_toolchain"
name: "webpack-cli"
aliases: []
summary: 'webpack-cli is the official command line interface of webpack: it provides the interface of options from webpack''s configuration file, with CLI options overriding config-file options.'
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "webpack-cli", github_repo: "webpack/webpack-cli"}
links:
  official_site: null
  documentation: https://webpack.js.org/api/cli
  repository: "https://github.com/webpack/webpack-cli"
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
  note: "Listed on the npm registry at version 7.3.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.3.3","lts":null,"tracked_majors":[{"major":"2","status":"eol","released_at":"2018-01-08"},{"major":"3","status":"current","released_at":"2018-06-02"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: CLI for webpack & friends."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:commander
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:webpack-merge
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists webpack-cli version 7.3.3 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/webpack-cli", "source_tier": "tier2_registry_advisory", "version_scope": "7.3.3", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 14,626,700 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/webpack-cli", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:webpack-cli: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/webpack/webpack-cli).'
    source_url: https://github.com/webpack/webpack-cli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:commander for tech:webpack-cli: npm registry dependencies of webpack-cli@7.3.3: commander ^14.0.3 (source: https://registry.npmjs.org/webpack-cli).'
    source_url: https://registry.npmjs.org/webpack-cli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:webpack-merge for tech:webpack-cli: npm registry dependencies of webpack-cli@7.3.3: webpack-merge ^6.0.1 (source: https://registry.npmjs.org/webpack-cli).'
    source_url: https://registry.npmjs.org/webpack-cli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:webpack-cli: versions.tracked_majors (source: https://github.com/webpack/webpack-cli/releases).'
    source_url: https://github.com/webpack/webpack-cli/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/webpack/webpack-cli). README for webpack/webpack-cli describes “CLI for webpack & friends.”; install tokens seen: npm, npx, yarn, pnpm.'
    source_url: https://github.com/webpack/webpack-cli
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/webpack-cli). npm time: major 2 last published 2018-06-01; major 5 first published 2022-11-17; zero publishes since'
    source_url: https://registry.npmjs.org/webpack-cli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-009
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/webpack/webpack-cli). README: ''The official Command Line Interface of webpack''; ''Webpack CLI provides the interface of options webpack uses in its configuration file. Th…'
    source_url: https://github.com/webpack/webpack-cli
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: webpack
  type: company
  url: https://github.com/webpack
spec:
  role: bundler
  target_languages:
    - JavaScript
  install_methods:
    - npm
    - npx
    - yarn
    - pnpm
  lockfile_formats: []
  supported_specs:
    - webpack CLI commands
    - webpack configuration loading
  native_targets:
    - node
---

# webpack-cli

## Overview
CLI for webpack & friends.

## When to use
- You are working on a npm project and need: CLI for webpack & friends.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install webpack-cli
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
- Latest stable recorded at creation: 7.3.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists webpack-cli version 7.3.3 under license MIT (accessed 2026-12-12). | registry.npmjs.org/webpack-cli | 2026-12-12 |
| `ev-002` | Demand evidence: 14,626,700 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/webpack-cli | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
