---
schema_version: "2.0.0"
id: "tech:parcel"
record_revision: 2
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - {id: "ev-003", claim: "Official parcel-bundler/parcel release parcel-bundler@1.12.5 confirms latest stable version 1.12.5.", source_url: "https://github.com/parcel-bundler/parcel/releases/tag/parcel-bundler@1.12.5", source_tier: "tier1_official_primary", version_scope: "1.12.5", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official parcel-bundler/parcel packages/core/parcel-bundler/package.json at tag parcel-bundler@1.12.5 declares \"@babel/core\": \"^7.4.4\" in dependencies."
    source_url: "https://github.com/parcel-bundler/parcel/blob/parcel-bundler@1.12.5/packages/core/parcel-bundler/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "1.12.5"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official parcel-bundler/parcel packages/core/parcel-bundler/package.json at tag parcel-bundler@1.12.5 declares \"chalk\": \"^2.1.0\" in dependencies."
    source_url: "https://github.com/parcel-bundler/parcel/blob/parcel-bundler@1.12.5/packages/core/parcel-bundler/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "1.12.5"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official parcel-bundler/parcel packages/core/parcel-bundler/package.json at tag parcel-bundler@1.12.5 declares \"commander\": \"^2.11.0\" in dependencies."
    source_url: "https://github.com/parcel-bundler/parcel/blob/parcel-bundler@1.12.5/packages/core/parcel-bundler/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "1.12.5"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official parcel-bundler/parcel packages/core/parcel-bundler/package.json at tag parcel-bundler@1.12.5 declares \"cross-spawn\": \"^6.0.4\" in dependencies."
    source_url: "https://github.com/parcel-bundler/parcel/blob/parcel-bundler@1.12.5/packages/core/parcel-bundler/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "1.12.5"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official parcel-bundler/parcel packages/core/parcel-bundler/package.json at tag parcel-bundler@1.12.5 declares \"cssnano\": \"^4.0.0\" in dependencies."
    source_url: "https://github.com/parcel-bundler/parcel/blob/parcel-bundler@1.12.5/packages/core/parcel-bundler/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "1.12.5"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official parcel-bundler/parcel packages/core/parcel-bundler/package.json at tag parcel-bundler@1.12.5 declares \"dotenv\": \"^5.0.0\" in dependencies."
    source_url: "https://github.com/parcel-bundler/parcel/blob/parcel-bundler@1.12.5/packages/core/parcel-bundler/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "1.12.5"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official parcel-bundler/parcel packages/core/parcel-bundler/package.json at tag parcel-bundler@1.12.5 declares \"dotenv-expand\": \"^5.1.0\" in dependencies."
    source_url: "https://github.com/parcel-bundler/parcel/blob/parcel-bundler@1.12.5/packages/core/parcel-bundler/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "1.12.5"
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official parcel-bundler/parcel packages/core/parcel-bundler/package.json at tag parcel-bundler@1.12.5 declares \"fast-glob\": \"^2.2.2\" in dependencies."
    source_url: "https://github.com/parcel-bundler/parcel/blob/parcel-bundler@1.12.5/packages/core/parcel-bundler/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "1.12.5"
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official parcel-bundler/parcel packages/core/parcel-bundler/package.json at tag parcel-bundler@1.12.5 declares \"get-port\": \"^3.2.0\" in dependencies."
    source_url: "https://github.com/parcel-bundler/parcel/blob/parcel-bundler@1.12.5/packages/core/parcel-bundler/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "1.12.5"
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official parcel-bundler/parcel packages/core/parcel-bundler/package.json at tag parcel-bundler@1.12.5 declares \"js-yaml\": \"^3.10.0\" in dependencies."
    source_url: "https://github.com/parcel-bundler/parcel/blob/parcel-bundler@1.12.5/packages/core/parcel-bundler/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "1.12.5"
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official parcel-bundler/parcel packages/core/parcel-bundler/package.json at tag parcel-bundler@1.12.5 declares \"micromatch\": \"^3.0.4\" in dependencies."
    source_url: "https://github.com/parcel-bundler/parcel/blob/parcel-bundler@1.12.5/packages/core/parcel-bundler/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "1.12.5"
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official parcel-bundler/parcel packages/core/parcel-bundler/package.json at tag parcel-bundler@1.12.5 declares \"mkdirp\": \"^0.5.1\" in dependencies."
    source_url: "https://github.com/parcel-bundler/parcel/blob/parcel-bundler@1.12.5/packages/core/parcel-bundler/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "1.12.5"
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official parcel-bundler/parcel packages/core/parcel-bundler/package.json at tag parcel-bundler@1.12.5 declares \"node-forge\": \"^0.10.0\" in dependencies."
    source_url: "https://github.com/parcel-bundler/parcel/blob/parcel-bundler@1.12.5/packages/core/parcel-bundler/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "1.12.5"
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official parcel-bundler/parcel packages/core/parcel-bundler/package.json at tag parcel-bundler@1.12.5 declares \"postcss\": \"^7.0.11\" in dependencies."
    source_url: "https://github.com/parcel-bundler/parcel/blob/parcel-bundler@1.12.5/packages/core/parcel-bundler/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "1.12.5"
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official parcel-bundler/parcel packages/core/parcel-bundler/package.json at tag parcel-bundler@1.12.5 declares \"semver\": \"^5.4.1\" in dependencies."
    source_url: "https://github.com/parcel-bundler/parcel/blob/parcel-bundler@1.12.5/packages/core/parcel-bundler/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "1.12.5"
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official parcel-bundler/parcel packages/core/parcel-bundler/package.json at tag parcel-bundler@1.12.5 declares \"serve-static\": \"^1.12.4\" in dependencies."
    source_url: "https://github.com/parcel-bundler/parcel/blob/parcel-bundler@1.12.5/packages/core/parcel-bundler/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "1.12.5"
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official parcel-bundler/parcel packages/core/parcel-bundler/package.json at tag parcel-bundler@1.12.5 declares \"terser\": \"^3.7.3\" in dependencies."
    source_url: "https://github.com/parcel-bundler/parcel/blob/parcel-bundler@1.12.5/packages/core/parcel-bundler/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "1.12.5"
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official parcel-bundler/parcel packages/core/parcel-bundler/package.json at tag parcel-bundler@1.12.5 declares \"ws\": \"^5.1.1\" in dependencies."
    source_url: "https://github.com/parcel-bundler/parcel/blob/parcel-bundler@1.12.5/packages/core/parcel-bundler/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "1.12.5"
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official parcel-bundler/parcel releases page publishes the Parcel release history used for tracked majors, including the 1.x line."
    source_url: "https://github.com/parcel-bundler/parcel/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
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
