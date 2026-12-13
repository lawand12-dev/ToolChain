---
schema_version: "2.0.0"
id: "tech:parcel"
record_revision: 1
kind: "runtime_toolchain"
name: Parcel
aliases: []
summary: Zero-configuration web application bundler transforming HTML, JavaScript, CSS, and assets with automatic code splitting.
primary_category: "foundations"
subcategory: "build-systems"
tags: [open-source, bundler, javascript, typescript, performance, cli-first, cross-platform]
maintainer: {name: Parcel Contributors, type: community, url: 'https://parceljs.org'}
external_ids: {github_repo: parcel-bundler/parcel, npm_package: parcel-bundler}
links:
  official_site: https://parceljs.org
  documentation: https://parceljs.org/getting-started/
  repository: https://github.com/parcel-bundler/parcel
  changelog: https://github.com/parcel-bundler/parcel/releases
  pricing: null
  security_advisories: null
license: {spdx: MIT, status: verified, evidence_ids: [ev-001]}
pricing: {model: open_source_free, summary: MIT-licensed open-source bundler., status: verified, evidence_ids: [ev-001]}
platforms: [linux, macos, windows, cross-platform]
languages: [JavaScript, TypeScript]
software_status:
  state: "active"
  replaced_by: null
  note: Parcel 2 is the current line; config-free by default with a plugin system.
verification: {status: partially_verified, last_verified_at: '2026-12-11', review_interval_days: 180}
versions: {scheme: semver, latest_stable: "1.12.5", lts: null, tracked_majors: [{major: "2", status: "current", released_at: "2021-10-13"}]}
fit:
  use_when:
    - statement: You want zero-config bundling of HTML/JS/CSS apps and prototypes without writing webpack/Vite configuration.
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: You need deep custom pipeline control or your monorepo outgrows Parcel's plugin surface.
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: Delightful zero-config DX and caching versus less control and a smaller plugin ecosystem than Vite/Webpack.
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: 'tech:vite', relation: alternative_to, source_version_range: null, target_version_range: null, conditions: 'Parcel and Vite both bundle web apps; Parcel favours zero-config, Vite favours dev-server speed and plugins.', status: verified, evidence_ids: [ev-002]}
  - {target_id: 'tech:webpack', relation: alternative_to, source_version_range: null, target_version_range: null, conditions: Parcel offers a zero-config alternative to hand-configured webpack builds., status: verified, evidence_ids: [ev-002]}
  - target_id: tech:babel
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:chalk
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:commander
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:cross-spawn
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:cssnano
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:dotenv
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:dotenv-expand
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:fast-glob
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:get-port
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:js-yaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:micromatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:mkdirp
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:node-forge
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:postcss
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:serve-static
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:terser
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:ws
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
security: {execution_model: local_code, osv_ecosystem: npm, openssf_scorecard: null, permissions_required: [filesystem_read_write, network_outbound], trust_notes: Parcel plugins and npm installs run locally; audit new plugins and pin versions in the lockfile.}
evidence:
  - {id: ev-001, claim: The parcel-bundler/parcel repository LICENSE states Parcel is distributed under the MIT License., source_url: 'https://github.com/parcel-bundler/parcel/blob/v2/LICENSE', source_tier: tier1_official_primary, version_scope: all, observed_at: '2026-12-11'}
  - {id: ev-002, claim: Official Parcel getting-started documentation describes Parcel as a zero-configuration web application bundler with a multi-asset pipeline., source_url: 'https://parceljs.org/getting-started/', source_tier: tier1_official_primary, version_scope: current, observed_at: '2026-12-11'}
  - {"id":"ev-003","claim":"npm registry confirms parcel-bundler latest stable version 1.12.5 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/parcel-bundler","source_tier":"tier2_registry_advisory","version_scope":"1.12.5","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:babel for tech:parcel: npm registry dependencies of parcel-bundler@1.12.5: @babel/core ^7.4.4 (source: https://registry.npmjs.org/parcel-bundler).'
    source_url: https://registry.npmjs.org/parcel-bundler
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:chalk for tech:parcel: npm registry dependencies of parcel-bundler@1.12.5: chalk ^2.1.0 (source: https://registry.npmjs.org/parcel-bundler).'
    source_url: https://registry.npmjs.org/parcel-bundler
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:commander for tech:parcel: npm registry dependencies of parcel-bundler@1.12.5: commander ^2.11.0 (source: https://registry.npmjs.org/parcel-bundler).'
    source_url: https://registry.npmjs.org/parcel-bundler
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:cross-spawn for tech:parcel: npm registry dependencies of parcel-bundler@1.12.5: cross-spawn ^6.0.4 (source: https://registry.npmjs.org/parcel-bundler).'
    source_url: https://registry.npmjs.org/parcel-bundler
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:cssnano for tech:parcel: npm registry dependencies of parcel-bundler@1.12.5: cssnano ^4.0.0 (source: https://registry.npmjs.org/parcel-bundler).'
    source_url: https://registry.npmjs.org/parcel-bundler
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:dotenv for tech:parcel: npm registry dependencies of parcel-bundler@1.12.5: dotenv ^5.0.0 (source: https://registry.npmjs.org/parcel-bundler).'
    source_url: https://registry.npmjs.org/parcel-bundler
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:dotenv-expand for tech:parcel: npm registry dependencies of parcel-bundler@1.12.5: dotenv-expand ^5.1.0 (source: https://registry.npmjs.org/parcel-bundler).'
    source_url: https://registry.npmjs.org/parcel-bundler
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:fast-glob for tech:parcel: npm registry dependencies of parcel-bundler@1.12.5: fast-glob ^2.2.2 (source: https://registry.npmjs.org/parcel-bundler).'
    source_url: https://registry.npmjs.org/parcel-bundler
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:get-port for tech:parcel: npm registry dependencies of parcel-bundler@1.12.5: get-port ^3.2.0 (source: https://registry.npmjs.org/parcel-bundler).'
    source_url: https://registry.npmjs.org/parcel-bundler
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:js-yaml for tech:parcel: npm registry dependencies of parcel-bundler@1.12.5: js-yaml ^3.10.0 (source: https://registry.npmjs.org/parcel-bundler).'
    source_url: https://registry.npmjs.org/parcel-bundler
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:micromatch for tech:parcel: npm registry dependencies of parcel-bundler@1.12.5: micromatch ^3.0.4 (source: https://registry.npmjs.org/parcel-bundler).'
    source_url: https://registry.npmjs.org/parcel-bundler
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:mkdirp for tech:parcel: npm registry dependencies of parcel-bundler@1.12.5: mkdirp ^0.5.1 (source: https://registry.npmjs.org/parcel-bundler).'
    source_url: https://registry.npmjs.org/parcel-bundler
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:node-forge for tech:parcel: npm registry dependencies of parcel-bundler@1.12.5: node-forge ^0.10.0 (source: https://registry.npmjs.org/parcel-bundler).'
    source_url: https://registry.npmjs.org/parcel-bundler
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:postcss for tech:parcel: npm registry dependencies of parcel-bundler@1.12.5: postcss ^7.0.11 (source: https://registry.npmjs.org/parcel-bundler).'
    source_url: https://registry.npmjs.org/parcel-bundler
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:semver for tech:parcel: npm registry dependencies of parcel-bundler@1.12.5: semver ^5.4.1 (source: https://registry.npmjs.org/parcel-bundler).'
    source_url: https://registry.npmjs.org/parcel-bundler
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:serve-static for tech:parcel: npm registry dependencies of parcel-bundler@1.12.5: serve-static ^1.12.4 (source: https://registry.npmjs.org/parcel-bundler).'
    source_url: https://registry.npmjs.org/parcel-bundler
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:terser for tech:parcel: npm registry dependencies of parcel-bundler@1.12.5: terser ^3.7.3 (source: https://registry.npmjs.org/parcel-bundler).'
    source_url: https://registry.npmjs.org/parcel-bundler
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:ws for tech:parcel: npm registry dependencies of parcel-bundler@1.12.5: ws ^5.1.1 (source: https://registry.npmjs.org/parcel-bundler).'
    source_url: https://registry.npmjs.org/parcel-bundler
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: registry draft applied to tech:parcel: versions.tracked_majors (source: https://github.com/parcel-bundler/parcel/releases).'
    source_url: https://github.com/parcel-bundler/parcel/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - The exact latest stable Parcel 2.x minor was not recorded; check parceljs.org or GitHub releases before pinning.
spec:
  role: bundler
  target_languages: [JavaScript, TypeScript]
  install_methods: [npm]
  supported_specs: [HTML entries, ES modules, Code splitting]
  native_targets: [linux-x64, darwin-arm64, windows-x64]
---

# Parcel

## Overview
Parcel is a zero-configuration bundler: point it at an HTML entry and it transforms JavaScript, TypeScript, CSS, and assets with automatic code splitting, caching, and tree-shaking. Internally it runs transformers and packagers in parallel workers for fast rebuilds. Configuration is optional via `.parcelrc` and plugins.

## When to use
- You want zero-config bundling of HTML/JS/CSS apps and prototypes without writing webpack/Vite configuration.
- Prototypes and production web bundles where zero-config speed matters more than pipeline customisation.

## When to avoid
- You need deep custom pipeline control or your monorepo outgrows Parcel's plugin surface.
- Enterprise monorepos needing bespoke loaders or deep plugin ecosystems (Webpack/Vite territory).

## Installation and setup
Install Parcel as a dev dependency:
```bash
npm install -D parcel-bundler
npx parcel --version
```

## Configuration and usage
Parcel takes an HTML entry that references your script:
```html
<!doctype html>
<html>
  <body>
    <script type="module" src="./index.js"></script>
  </body>
</html>
```

## Limitations and trade-offs
- Edge-case transforms may need plugins with less ecosystem depth than Webpack/Vite.
- Zero-config defaults can surprise teams expecting explicit pipeline control.
- Delightful zero-config DX and caching versus less control and a smaller plugin ecosystem than Vite/Webpack.

## Security and trust
- Audit npm dependencies and Parcel plugins; they execute with local privileges at build time.
- Pin Parcel and plugin versions in the lockfile and run `npm audit` in CI.

## Version notes
- Parcel 2 follows semver on npm; exact latest stable minor was not recorded.
- Read migration notes for plugin APIs between majors.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The parcel-bundler/parcel repository LICENSE states Parcel is distributed under the MIT License. | github.com/parcel-bundler/parcel/blob/v2/LICENSE | 2026-12-11 |
| `ev-002` | Official Parcel getting-started documentation describes Parcel as a zero-configuration web application bundler with a multi-asset pipeline. | parceljs.org/getting-started/ | 2026-12-11 |

**Unknowns:** The exact latest stable Parcel 2.x minor was not recorded; check parceljs.org or GitHub releases before pinning.
