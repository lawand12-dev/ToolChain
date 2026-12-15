---
schema_version: "2.0.0"
id: "tech:gulp"
record_revision: 2
kind: "runtime_toolchain"
name: "Gulp.js"
aliases: ["Gulp"]
summary: "Node.js streaming task runner composing file pipelines for CSS, assets, and build steps through vinyl file streams."
primary_category: "foundations"
subcategory: "build-systems"
tags: [javascript, nodejs, cli-first, workflows]
maintainer: {"name": "Gulp contributors", "type": "community", "url": "https://gulpjs.com/"}
external_ids: {"github_repo": "gulpjs/gulp"}
links:
  official_site: "https://gulpjs.com/"
  documentation: "https://gulpjs.com/docs/en/getting-started/quick-start/"
  repository: "https://github.com/gulpjs/gulp"
  changelog: "https://github.com/gulpjs/gulp/releases"
  pricing: null
  security_advisories: null
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT-licensed open-source task runner.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: [linux, macos, windows, cross-platform]
languages: ["JavaScript"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Gulp 5 line; still widely used in legacy asset pipelines while newer projects favour bundlers and npm scripts."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.0.1","lts":null,"tracked_majors":[{"major":"3","status":"eol","released_at":"2014-01-17"},{"major":"4","status":"eol","released_at":"2018-01-01","snapshot_path":"knowledge/versions/tech-gulp/4.md","migration_url":"https://api.github.com/repos/gulpjs/gulp/releases?per_page=100&page=1"},{"major":"5","status":"current","released_at":"2024-03-29"}]}
fit:
  use_when:
    - statement: "You automate asset copying, transpilation, or multi-step file pipelines in Node.js with streaming transforms."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need modern bundling, tree-shaking, and dev servers; Vite/Webpack/Rollup cover application builds better."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Composable streaming pipelines in plain JavaScript versus a legacy plugin ecosystem and slower release cadence."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Gulp runs on Node.js and reads its configuration and tasks from a gulpfile.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:make", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "GNU Make and Gulp are both task runners; Make drives compiler graphs, Gulp drives Node file streams.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:npm"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Gulp stream transformations are npm packages; gulpfile code loads packages from npm."
    status: "verified"
    evidence_ids: ["ev-006"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Local tooling runs with user privileges; audit third-party inputs before building or executing them."}
evidence:
  - {"id": "ev-001", "claim": "The gulpjs/gulp repository LICENSE states Gulp is distributed under the MIT License.", "source_url": "https://github.com/gulpjs/gulp", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The Gulp homepage and getting-started docs describe Gulp as a toolkit to automate tedious workflows based on streams, run from a gulpfile.", "source_url": "https://gulpjs.com/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official gulpjs/gulp release v5.0.1 publishes version 5.0.1.", source_url: "https://github.com/gulpjs/gulp/releases/tag/v5.0.1", source_tier: "tier1_official_primary", version_scope: "5.0.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official gulpjs/gulp releases page publishes the Gulp release history used for tracked majors."
    source_url: "https://github.com/gulpjs/gulp/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official gulpjs/gulp releases page publishes the tracked gulp release history including older majors."
    source_url: "https://github.com/gulpjs/gulp/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Gulp README states gulp uses npm modules and gulpfile projects can use all packages available on npm."
    source_url: "https://github.com/gulpjs/gulp/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable Gulp minor was not recorded; check gulpjs.com docs before pinning plugins."
  - "Compatibility of older gulp plugins with current Node.js LTS was not recorded."
spec:
  role: "task_runner"
  target_languages: ["JavaScript"]
  install_methods: ["npm_package"]
  supported_specs: ["Gulpfile tasks", "Vinyl file streams"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64"]
---

# Gulp.js

## Overview
Gulp is a Node.js task runner built around streams: source files flow through transform plugins and into a destination directory, with tasks composed in plain JavaScript in a gulpfile. It made asset pipelines programmable before bundlers absorbed the job, and millions of legacy front-end builds still copy, compile, and optimise assets through it. Modern application bundling has largely moved to Vite and peers, but Gulp remains the glue in older pipelines.

## When to use
- You automate asset copying, transpilation, or multi-step file pipelines in Node.js with streaming transforms.
- Legacy front-end asset pipelines, file copying/transpiling steps, and custom Node.js build automation.

## When to avoid
- You need modern bundling, tree-shaking, and dev servers; Vite/Webpack/Rollup cover application builds better.
- New application builds needing bundling, code splitting, and dev servers (choose Vite, Webpack, or Rollup).

## Installation and setup
Install Gulp as a project dev dependency and check the CLI:
```bash
npm install --save-dev gulp
npx gulp --version
```

## Configuration and usage
A minimal gulpfile copying assets (`gulpfile.js`, run with `npx gulp`):
```javascript
const { src, dest, series } = require('gulp');

function copyAssets() {
  return src('src/assets/**/*').pipe(dest('dist/assets'));
}

exports.default = series(copyAssets);
```

## Limitations and trade-offs
- Many popular plugins are unmaintained and may lag current Node.js releases.
- Gulp provides no module bundling or tree-shaking; pair it with a bundler for applications.
- Composable streaming pipelines in plain JavaScript versus a legacy plugin ecosystem and slower release cadence.

## Security and trust
- Gulp tasks and plugins execute Node.js code locally; audit plugins before adding them to CI.
- Pin gulp and plugin versions in the lockfile for reproducible builds.

## Version notes
- Gulp 5 is the current major line; exact latest minor was not recorded.
- Upgrading gulp majors can break plugin APIs; test the full pipeline before bumping.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The gulpjs/gulp repository LICENSE states Gulp is distributed under the MIT License. | github.com/gulpjs/gulp | 2026-12-11 |
| `ev-002` | The Gulp homepage and getting-started docs describe Gulp as a toolkit to automate tedious workflows based on streams, run from a gulpfile. | gulpjs.com/ | 2026-12-11 |

**Unknowns:** The exact latest stable Gulp minor was not recorded; check gulpjs.com docs before pinning plugins. Compatibility of older gulp plugins with current Node.js LTS was not recorded.
