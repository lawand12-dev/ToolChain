---
schema_version: "2.0.0"
id: "tech:stylelint"
record_revision: 1
kind: "library"
name: "stylelint"
aliases: ["stylelintrc"]
summary: "CSS linter that enforces stylistic conventions and catches likely errors in stylesheets, with pluggable rules for modern CSS, SCSS, Less, and CSS-in-JS processors."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source", "css", "linting", "frontend", "cli-first", "local-first"]
maintainer:
  name: "Stylelint Contributors"
  type: "community"
  url: "https://stylelint.io"
external_ids:
  github_repo: "stylelint/stylelint"
  npm_package: "stylelint"
links:
  official_site: "https://stylelint.io"
  documentation: "https://stylelint.io/user-guide/get-started"
  repository: "https://github.com/stylelint/stylelint"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/stylelint/stylelint/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source CSS linter."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["CSS", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Shared configs (for example stylelint-config-standard) provide opinionated rule sets."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "18.2.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2014-12-11'
    - major: '1'
      status: eol
      released_at: '2015-09-05'
      snapshot_path: "knowledge/versions/tech-stylelint/1.md"
      migration_url: "https://registry.npmjs.org/stylelint"
    - major: '2'
      status: eol
      released_at: '2015-10-16'
      snapshot_path: "knowledge/versions/tech-stylelint/2.md"
      migration_url: "https://registry.npmjs.org/stylelint"
    - major: '3'
      status: eol
      released_at: '2015-12-11'
      snapshot_path: "knowledge/versions/tech-stylelint/3.md"
      migration_url: "https://registry.npmjs.org/stylelint"
    - major: '4'
      status: eol
      released_at: '2016-01-20'
      snapshot_path: "knowledge/versions/tech-stylelint/4.md"
      migration_url: "https://registry.npmjs.org/stylelint"
    - major: '5'
      status: eol
      released_at: '2016-03-11'
      snapshot_path: "knowledge/versions/tech-stylelint/5.md"
      migration_url: "https://registry.npmjs.org/stylelint"
    - major: '6'
      status: eol
      released_at: '2016-04-19'
      snapshot_path: "knowledge/versions/tech-stylelint/6.md"
      migration_url: "https://registry.npmjs.org/stylelint"
    - major: '7'
      status: eol
      released_at: '2016-07-13'
      snapshot_path: "knowledge/versions/tech-stylelint/7.md"
      migration_url: "https://registry.npmjs.org/stylelint"
    - major: '8'
      status: eol
      released_at: '2017-07-16'
      snapshot_path: "knowledge/versions/tech-stylelint/8.md"
      migration_url: "https://registry.npmjs.org/stylelint"
    - major: '9'
      status: eol
      released_at: '2018-02-18'
      snapshot_path: "knowledge/versions/tech-stylelint/9.md"
      migration_url: "https://registry.npmjs.org/stylelint"
    - major: '10'
      status: eol
      released_at: '2019-04-13'
      snapshot_path: "knowledge/versions/tech-stylelint/10.md"
      migration_url: "https://registry.npmjs.org/stylelint"
    - major: '11'
      status: eol
      released_at: '2019-09-15'
      snapshot_path: "knowledge/versions/tech-stylelint/11.md"
      migration_url: "https://registry.npmjs.org/stylelint"
    - major: '12'
      status: eol
      released_at: '2019-11-16'
      snapshot_path: "knowledge/versions/tech-stylelint/12.md"
      migration_url: "https://registry.npmjs.org/stylelint"
    - major: '13'
      status: eol
      released_at: '2020-01-12'
      snapshot_path: "knowledge/versions/tech-stylelint/13.md"
      migration_url: "https://registry.npmjs.org/stylelint"
    - major: '14'
      status: eol
      released_at: '2021-10-21'
      snapshot_path: "knowledge/versions/tech-stylelint/14.md"
      migration_url: "https://registry.npmjs.org/stylelint"
    - major: '15'
      status: eol
      released_at: '2023-02-09'
      snapshot_path: "knowledge/versions/tech-stylelint/15.md"
      migration_url: "https://registry.npmjs.org/stylelint"
    - major: '16'
      status: unknown
      released_at: '2023-12-08'
    - major: '17'
      status: unknown
      released_at: '2026-01-15'
    - major: '18'
      status: current
      released_at: '2026-11-03'
fit:
  use_when:
    - statement: "A frontend codebase with CSS/SCSS wants enforced conventions (naming, ordering, no-duplicate rules) and error detection in CI."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You only need CSS formatting (use a formatter) or your styles are generated and not linted at source."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Extensible rule/config ecosystem for diverse CSS dialects, at the cost of config complexity and version-sensitive shareable configs."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:colord
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:cosmiconfig
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:ignore
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:import-meta-resolve
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:picomatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:postcss
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:write-file-atomic
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["workspace_read_write"]
  trust_notes: "Runs Node rules/configs from your project; only use trusted shareable configs and plugins in CI."
evidence:
  - id: "ev-001"
    claim: "stylelint is released on GitHub under the MIT license."
    source_url: "https://github.com/stylelint/stylelint/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official user guide explains installing stylelint, adding a configuration, and running it on your CSS."
    source_url: "https://stylelint.io/user-guide/get-started"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "npm registry confirms stylelint latest stable version 18.2.0 (accessed 2026-12-12)."
    source_url: https://registry.npmjs.org/stylelint
    source_tier: tier2_registry_advisory
    version_scope: "18.2.0"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:stylelint: versions.tracked_majors (source: https://registry.npmjs.org/stylelint).'
    source_url: https://registry.npmjs.org/stylelint
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:colord for tech:stylelint: npm registry dependencies of stylelint@18.2.0: ^2.13.0 (source: https://registry.npmjs.org/stylelint).'
    source_url: https://registry.npmjs.org/stylelint
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:cosmiconfig for tech:stylelint: npm registry dependencies of stylelint@18.2.0: ^10.0.1 (source: https://registry.npmjs.org/stylelint).'
    source_url: https://registry.npmjs.org/stylelint
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:ignore for tech:stylelint: npm registry dependencies of stylelint@18.2.0: ^7.0.14 (source: https://registry.npmjs.org/stylelint).'
    source_url: https://registry.npmjs.org/stylelint
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:import-meta-resolve for tech:stylelint: npm registry dependencies of stylelint@18.2.0: ^4.2.0 (source: https://registry.npmjs.org/stylelint).'
    source_url: https://registry.npmjs.org/stylelint
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:picomatch for tech:stylelint: npm registry dependencies of stylelint@18.2.0: ^4.0.7 (source: https://registry.npmjs.org/stylelint).'
    source_url: https://registry.npmjs.org/stylelint
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:postcss for tech:stylelint: npm registry dependencies of stylelint@18.2.0: ^8.5.34 (source: https://registry.npmjs.org/stylelint).'
    source_url: https://registry.npmjs.org/stylelint
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:write-file-atomic for tech:stylelint: npm registry dependencies of stylelint@18.2.0: ^8.0.0 (source: https://registry.npmjs.org/stylelint).'
    source_url: https://registry.npmjs.org/stylelint
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/stylelint). npm time: major 0 last published 2015-09-02; major 8 first published 2017-07-16; zero publishes since || npm time: major 1 last publi…'
    source_url: https://registry.npmjs.org/stylelint
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable stylelint version was not pinned in this entry; check releases and config compatibility before upgrading."
  - "Shareable config compatibility (for example stylelint-config-standard majors) must match your stylelint major."
spec:
  package_ecosystem: "npm"
  package_name: "stylelint"
  install_command: "npm install --save-dev stylelint stylelint-config-standard"
  module_formats: ["esm", "cjs"]
---

# stylelint

## Overview
stylelint is a CSS linter that checks stylesheets (and CSS-like dialects via custom syntax) for errors and stylistic conventions. Behaviour is driven by a config file: rules are enabled directly or inherited from shareable configs such as stylelint-config-standard.

## When to use
- Design-system and app stylesheets needing naming/order/duplicate conventions enforced in CI.
- SCSS/Less codebases using customSyntax parsers to lint preprocessed sources.

## When to avoid
- Formatting-only needs; stylelint lints, while Prettier/Biome format.
- Generated/minified CSS artifacts that should not be linted at build output.

## Installation and setup
Install stylelint plus a standard shared config:

```bash
npm install --save-dev stylelint stylelint-config-standard
```

## Configuration and usage
Add `.stylelintrc.json` and lint your stylesheets:

```json
{
  "extends": ["stylelint-config-standard"],
  "rules": {
    "color-no-hex": true,
    "selector-class-pattern": "^[a-z][a-z0-9_-]*$"
  }
}
```

```bash
npx stylelint "**/*.css"
```

## Limitations and trade-offs
- Shareable configs and custom syntax packages version independently; pin compatible majors together.
- Autofix support varies by rule, so many style fixes remain manual.

## Security and trust
- stylelint loads config and plugins as Node code; use only vetted shareable configs in CI.
- Pin versions in package-lock.json like other dev dependencies.

## Version notes
- Not pinned here; stylelint majors align with shared-config majors, so check the upgrade guide before bumping.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | stylelint is released on GitHub under the MIT license. | https://github.com/stylelint/stylelint/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official user guide explains installing stylelint, adding a configuration, and running it on your CSS. | https://stylelint.io/user-guide/get-started | 2026-12-11 |

**Unknowns:** Exact latest stable stylelint version was not pinned in this entry; check releases and config compatibility before upgrading. Shareable config compatibility (for example stylelint-config-standard majors) must match your stylelint major.
