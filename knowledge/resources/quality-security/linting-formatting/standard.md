---
schema_version: "2.0.0"
id: "tech:standard"
record_revision: 1
kind: "library"
name: "standard"
aliases: ["javascript-standard-style", "standardjs"]
summary: "standard is a JavaScript code style engine and linter/formatter that enforces a zero-configuration StandardJS style with no config files, plugins, or rule tuning."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source", "javascript", "linting", "formatting", "cli-first", "ci-cd", "local-first"]
maintainer: {"name": "standard contributors", "type": "community", "url": "https://standardjs.com"}
external_ids:
  github_repo: "standard/standard"
links:
  official_site: "https://standardjs.com"
  documentation: null
  repository: "https://github.com/standard/standard"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/standard/standard/security/advisories"
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT-licensed open-source JavaScript style engine distributed via npm.", "status": "verified", "evidence_ids": ["ev-001", "ev-002"]}
platforms: ["linux", "macos", "windows"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Zero-config by design: no .eslintrc, no rule options, no plugins; the style is the product, enforced by the standard CLI and --fix."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "17.1.2"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2015-01-27'
    - major: '2'
      status: eol
      released_at: '2015-01-29'
      snapshot_path: "knowledge/versions/tech-standard/2.md"
      migration_url: "https://registry.npmjs.org/standard"
    - major: '3'
      status: eol
      released_at: '2015-03-17'
      snapshot_path: "knowledge/versions/tech-standard/3.md"
      migration_url: "https://registry.npmjs.org/standard"
    - major: '4'
      status: eol
      released_at: '2015-05-30'
      snapshot_path: "knowledge/versions/tech-standard/4.md"
      migration_url: "https://registry.npmjs.org/standard"
    - major: '5'
      status: eol
      released_at: '2015-08-03'
      snapshot_path: "knowledge/versions/tech-standard/5.md"
      migration_url: "https://registry.npmjs.org/standard"
    - major: '6'
      status: eol
      released_at: '2016-02-06'
      snapshot_path: "knowledge/versions/tech-standard/6.md"
      migration_url: "https://registry.npmjs.org/standard"
    - major: '7'
      status: eol
      released_at: '2016-05-02'
      snapshot_path: "knowledge/versions/tech-standard/7.md"
      migration_url: "https://registry.npmjs.org/standard"
    - major: '8'
      status: eol
      released_at: '2016-08-24'
      snapshot_path: "knowledge/versions/tech-standard/8.md"
      migration_url: "https://registry.npmjs.org/standard"
    - major: '9'
      status: eol
      released_at: '2017-02-28'
      snapshot_path: "knowledge/versions/tech-standard/9.md"
      migration_url: "https://registry.npmjs.org/standard"
    - major: '10'
      status: eol
      released_at: '2017-04-05'
      snapshot_path: "knowledge/versions/tech-standard/10.md"
      migration_url: "https://registry.npmjs.org/standard"
    - major: '11'
      status: eol
      released_at: '2018-02-18'
      snapshot_path: "knowledge/versions/tech-standard/11.md"
      migration_url: "https://registry.npmjs.org/standard"
    - major: '12'
      status: eol
      released_at: '2018-08-29'
      snapshot_path: "knowledge/versions/tech-standard/12.md"
      migration_url: "https://registry.npmjs.org/standard"
    - major: '13'
      status: eol
      released_at: '2019-07-10'
      snapshot_path: "knowledge/versions/tech-standard/13.md"
      migration_url: "https://registry.npmjs.org/standard"
    - major: '14'
      status: eol
      released_at: '2019-08-19'
      snapshot_path: "knowledge/versions/tech-standard/14.md"
      migration_url: "https://registry.npmjs.org/standard"
    - major: '15'
      status: eol
      released_at: '2020-10-22'
      snapshot_path: "knowledge/versions/tech-standard/15.md"
      migration_url: "https://registry.npmjs.org/standard"
    - major: '16'
      status: unknown
      released_at: '2020-10-29'
    - major: '17'
      status: current
      released_at: '2022-04-20'
fit:
  use_when:
    - statement: "JavaScript projects wanting ESLint+Prettier-style hygiene with literally no configuration to maintain or argue over."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Codebases needing custom rules, framework-specific lint plugins, or non-default indentation/quote styles; use ESLint config instead."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Zero setup and universal agreement on style, at the cost of taking StandardJS opinions (2-space, no semicolons required style, specific spacing) wholesale."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:eslint", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Compare standard's fixed zero-config ruleset with ESLint's configurable rule/plugin system for JavaScript linting.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:biome", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Compare standard's JavaScript-only fixed style with Biome's configurable lint/format toolchain across web languages.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - target_id: tech:eslint-plugin-import
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:eslint-plugin-n
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:eslint-plugin-promise
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:eslint-plugin-react
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["workspace_read"]
  trust_notes: "standard lints and auto-fixes JavaScript locally; pin the devDependency, review --fix diffs like code changes, and treat package.json scripts as the gate definition."
evidence:
  - {"id": "ev-001", "claim": "standard is released on GitHub under the MIT license.", "source_url": "https://github.com/standard/standard", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official standard (StandardJS) site describes the zero-configuration style, CLI usage, and editor integration.", "source_url": "https://standardjs.com", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms standard/standard latest stable version 17.1.2 (accessed 2026-12-12).","source_url":"https://github.com/standard/standard/releases/tag/v17.1.2","source_tier":"tier2_registry_advisory","version_scope":"17.1.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:standard: versions.tracked_majors (source: https://registry.npmjs.org/standard).'
    source_url: https://registry.npmjs.org/standard
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:eslint-plugin-import for tech:standard: npm registry dependencies of standard@17.1.2: ^2.27.5 (source: https://registry.npmjs.org/standard).'
    source_url: https://registry.npmjs.org/standard
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:eslint-plugin-n for tech:standard: npm registry dependencies of standard@17.1.2: ^15.7.0 (source: https://registry.npmjs.org/standard).'
    source_url: https://registry.npmjs.org/standard
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:eslint-plugin-promise for tech:standard: npm registry dependencies of standard@17.1.2: ^6.1.1 (source: https://registry.npmjs.org/standard).'
    source_url: https://registry.npmjs.org/standard
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:eslint-plugin-react for tech:standard: npm registry dependencies of standard@17.1.2: ^7.36.1 (source: https://registry.npmjs.org/standard).'
    source_url: https://registry.npmjs.org/standard
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/standard). npm time: major 1 last published 2015-01-28; major 6 first published 2016-02-06; zero publishes since || npm time: major 2 last publis…'
    source_url: https://registry.npmjs.org/standard
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable standard version was not pinned in this entry; check npm/GitHub releases before pinning."
  - "TypeScript support relies on optional parsers/settings in the pinned version; verify coverage for your TS files."
spec:
  package_ecosystem: "npm"
  package_name: "standard"
  install_command: "npm install --save-dev standard"
  module_formats: ["cjs"]
---

# standard

## Overview
standard (JavaScript Standard Style) is both a style guide and a tool: it bundles an ESLint configuration and formatter rules into one command with no configuration files, plugins, or per-rule tuning. Code either follows StandardJS style or the CLI tells you where it does not, and `standard --fix` applies the mechanically fixable corrections.

## When to use
- JavaScript projects wanting ESLint+Prettier-style hygiene with literally no configuration to maintain or argue over.
- Small-to-mid JavaScript/TypeScript projects that want lint/format agreement with zero setup files to maintain.

## When to avoid
- Codebases needing custom rules, framework-specific lint plugins, or non-default indentation/quote styles; use ESLint config instead.
- Teams needing custom accessibility/framework lint rules, bespoke indentation, or per-directory style variation; standard cannot be tuned by design.

## Installation and setup
Install standard as a dev dependency and add it to your lint script:

```bash
npm install --save-dev standard
npx standard --version
npx standard          # lint check
npx standard --fix    # auto-fix what standard can fix
```

There is no config file to commit; the standard version in package.json/package-lock.json is the entire style definition, so pin it in CI.

## Configuration and usage
No configuration: wire the command into package.json scripts and editors:

```json
{
  "scripts": {
    "lint": "standard",
    "lint:fix": "standard --fix"
  }
}
```

Use inline standard-disable comments sparingly with justification; if disables accumulate, the project probably needs configurable ESLint instead.

## Limitations and trade-offs
- Zero setup and universal agreement on style, at the cost of taking StandardJS opinions (2-space, no semicolons required style, specific spacing) wholesale.
- Fixed opinions are the point and the limitation: projects with entrenched semicolon/indentation conventions face a large one-time reformat.

## Security and trust
- standard lints and auto-fixes JavaScript locally; pin the devDependency, review --fix diffs like code changes, and treat package.json scripts as the gate definition.
- standard runs locally on project files; pin the npm package and audit lockfile changes like any dev tool that can rewrite source with --fix.

## Version notes
- standard majors occasionally change bundled rules/parsers; upgrades can reformat or newly flag code, so diff a full run before merging a bump.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | standard is released on GitHub under the MIT license. | https://github.com/standard/standard | 2026-12-11 |
| `ev-002` | Official standard (StandardJS) site describes the zero-configuration style, CLI usage, and editor integration. | https://standardjs.com | 2026-12-11 |

**Unknowns:** Exact latest stable standard version was not pinned in this entry; check npm/GitHub releases before pinning. TypeScript support relies on optional parsers/settings in the pinned version; verify coverage for your TS files.
