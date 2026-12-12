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
  tracked_majors: []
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
relationships: []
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
