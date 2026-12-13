---
schema_version: "2.0.0"
id: "tech:sass"
record_revision: 1
kind: "developer_tool"
name: "Sass"
aliases: ["Dart Sass", "SCSS"]
summary: "CSS preprocessor compiler that adds variables, nesting, mixins, modules, and functions to author maintainable stylesheets compiled to standard CSS."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["open-source", "css", "cli-first"]
maintainer:
  name: "Sass Team"
  type: "community"
  url: "https://sass-lang.com"
external_ids:
  npm_package: "sass"
  purl: "pkg:npm/sass"
  github_repo: "sass/dart-sass"
links:
  official_site: "https://sass-lang.com"
  documentation: "https://sass-lang.com/install/"
  repository: "https://github.com/sass/dart-sass"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["SCSS", "CSS"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.109.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2018-07-13"
fit:
  use_when:
    - {statement: "You maintain a large stylesheet codebase that benefits from variables, mixins, and the Sass module system.", evidence_ids: ["ev-002"]}
    - {statement: "Your build is based on Bootstrap or another Sass-authored CSS framework requiring SCSS compilation.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You adopted Tailwind CSS or CSS-native features and no longer need a preprocessor layer.", evidence_ids: ["ev-002"]}
    - {statement: "Your team wants runtime theming through CSS custom properties rather than compile-time Sass variables.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Sass organizes large stylesheets well but adds a compile step and a second syntax semantics to learn.", evidence_ids: ["ev-002"]}
    - {statement: "Modern CSS custom properties overlap many Sass use cases, changing where each tool earns its place.", evidence_ids: ["ev-002"]}
relationships:
  - target_id: tech:chokidar
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Sass compiles local source files only; treat file paths in inputs as build-machine trusted content."
evidence:
  - {id: "ev-001", claim: "Sass is distributed under the MIT License in the sass/dart-sass repository on GitHub.", source_url: "https://github.com/sass/dart-sass/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official documentation for Sass describes its purpose, installation, and core APIs at the official site.", source_url: "https://sass-lang.com/install/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms sass latest stable version 1.109.0 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/sass","source_tier":"tier2_registry_advisory","version_scope":"1.109.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:chokidar for tech:sass: npm registry dependencies of sass@1.109.0: chokidar ^5.0.0 (source: https://registry.npmjs.org/sass).'
    source_url: https://registry.npmjs.org/sass
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:sass: versions.tracked_majors (source: https://github.com/sass/dart-sass/releases).'
    source_url: https://github.com/sass/dart-sass/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Latest stable exact patch version was not pinned in this record: Exact latest Dart Sass patch version at review time."
spec:
  interface: "cli"
  install_methods: ["npm install --save-dev sass", "Standalone Dart Sass release binary"]
  primary_workflows: ["Compile SCSS to CSS", "Watch files and rebuild on change"]
---

# Sass

## Overview
Sass is a CSS preprocessor whose reference implementation is Dart Sass. It compiles SCSS (or indented Sass syntax) to CSS with variables, nesting, mixins, built-in modules, and functions for color and unit manipulation.

## When to use
- You maintain a large stylesheet codebase that benefits from variables, mixins, and the Sass module system.
- Your build is based on Bootstrap or another Sass-authored CSS framework requiring SCSS compilation.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- You adopted Tailwind CSS or CSS-native features and no longer need a preprocessor layer.
- Your team wants runtime theming through CSS custom properties rather than compile-time Sass variables.

## Installation and setup
```bash
npm install --save-dev sass
```

## Configuration and usage
```scss
$brand: #2563eb;

.button {
  background: $brand;

  &:hover {
    filter: brightness(1.1);
  }
}
```

## Limitations and trade-offs
- Sass organizes large stylesheets well but adds a compile step and a second syntax semantics to learn.
- Modern CSS custom properties overlap many Sass use cases, changing where each tool earns its place.
- Compiled output is static, so runtime theming still needs CSS custom properties or JavaScript.
- Legacy @import-based codebases need migration effort to the modern @use module system.

## Security and trust
- Sass compiles local source files only; treat file paths in inputs as build-machine trusted content.
- Pin the sass npm package or standalone binary and patch it as part of normal dependency updates.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Dart Sass follows semantic versioning on the 1.x line; the exact latest patch was not pinned in this record.
- Exact latest-stable patch versions are not pinned in this record where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | MIT license in official repository | sass/dart-sass LICENSE | 2026-12-11 |
| `ev-002` | Official documentation and core API description | https://sass-lang.com/install/ | 2026-12-11 |

**Unknowns:** Latest stable exact patch version was not pinned in this record: Exact latest Dart Sass patch version at review time.
