---
schema_version: "2.0.0"
id: "tech:jsx-a11y"
record_revision: 1
kind: "library"
name: "eslint-plugin-jsx-a11y"
aliases: ["jsx-a11y-eslint"]
summary: "eslint-plugin-jsx-a11y is an ESLint plugin providing static accessibility rules for JSX (alt text, ARIA props, label association, semantic elements) enforcing WCAG-oriented checks in editors and CI."
primary_category: "quality-security"
subcategory: "accessibility-testing"
tags: ["open-source", "accessibility", "linting", "react", "javascript", "frontend", "ci-cd"]
maintainer:
  name: "jsx-eslint contributors"
  type: "community"
  url: "https://github.com/jsx-eslint/eslint-plugin-jsx-a11y"
external_ids:
  github_repo: "jsx-eslint/eslint-plugin-jsx-a11y"
links:
  official_site: null
  documentation: null
  repository: "https://github.com/jsx-eslint/eslint-plugin-jsx-a11y"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source ESLint plugin provided by the jsx-eslint project."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "browser"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "ESLint plugin (not a standalone checker): rules run through ESLint/editor integrations on JSX files, complementing runtime axe-core checks."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "6.10.2"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2016-02-29'
    - major: '1'
      status: unknown
      released_at: '2016-04-19'
    - major: '2'
      status: unknown
      released_at: '2016-07-12'
    - major: '3'
      status: unknown
      released_at: '2016-11-07'
    - major: '4'
      status: unknown
      released_at: '2017-02-04'
    - major: '5'
      status: unknown
      released_at: '2017-05-05'
    - major: '6'
      status: current
      released_at: '2017-06-27'
fit:
  use_when:
    - statement: "React/JSX codebases wanting accessibility lint failures in the editor and CI lint gate, complementing axe-core runtime tests."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Claiming WCAG conformance from lint alone; static JSX checks cannot evaluate rendered focus order or screen-reader UX."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Static analysis sees source, not rendered output: third-party components and client-injected nodes escape rule checks."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:eslint"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "jsx-a11y rules execute as an ESLint plugin in editor and CI lint runs."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:axe-core"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare jsx-a11y static JSX checks with axe-core runtime DOM/WCAG evaluation in browser tests."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:react"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Rules target JSX written for React components and semantic HTML attributes."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["local_test_execution", "workspace_read"]
  trust_notes: "The plugin runs ESLint locally on JSX source; pin versions and treat custom configs/shared presets as code."
evidence:
  - id: "ev-001"
    claim: "eslint-plugin-jsx-a11y is released on GitHub under the MIT license."
    source_url: "https://github.com/jsx-eslint/eslint-plugin-jsx-a11y"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official eslint-plugin-jsx-a11y documentation describes its JSX accessibility rules, configuration presets, and ESLint integration."
    source_url: "https://github.com/jsx-eslint/eslint-plugin-jsx-a11y"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms jsx-eslint/eslint-plugin-jsx-a11y latest stable version 6.10.2 (accessed 2026-12-12)."
    source_url: https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/releases/tag/v6.10.2
    source_tier: tier2_registry_advisory
    version_scope: "6.10.2"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:jsx-a11y: versions.tracked_majors (source: https://registry.npmjs.org/eslint-plugin-jsx-a11y).'
    source_url: https://registry.npmjs.org/eslint-plugin-jsx-a11y
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/eslint-plugin-jsx-a11y). npm time: major 0 last published 2016-04-08; major 5 first published 2017-05-05; zero publishes since'
    source_url: https://registry.npmjs.org/eslint-plugin-jsx-a11y
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable eslint-plugin-jsx-a11y version was not pinned in this entry; check npm/GitHub releases before pinning."
  - "Rule coverage versus full WCAG conformance is partial by design; manual/screen-reader testing still required."
spec:
  package_ecosystem: "npm"
  package_name: "eslint-plugin-jsx-a11y"
  install_command: "npm install --save-dev eslint-plugin-jsx-a11y"
  module_formats: ["cjs"]
---

# eslint-plugin-jsx-a11y

## Overview
eslint-plugin-jsx-a11y is an ESLint plugin with static accessibility rules for JSX: `alt-text`, `aria-props`/`aria-role`, `label-has-associated-control`, `click-events-have-key-events`, heading-order, and related checks that catch missing attributes and misuse of interactive elements at authoring time, before anything renders in a browser.

## When to use
- React/JSX codebases wanting accessibility lint failures in the editor and CI lint gate, complementing axe-core runtime tests.
- Design-system/component libraries enforcing accessible primitives (labels, alt text, keyboard handlers) by construction.

## When to avoid
- Claiming WCAG conformance from lint alone; static JSX checks cannot evaluate rendered focus order or screen-reader UX.
- Non-JSX templates (server-rendered HTML), where HTML validators/axe runtime checks fit better.

## Installation and setup
Install the plugin as a dev dependency alongside ESLint:

```bash
npm install --save-dev eslint-plugin-jsx-a11y
```

## Configuration and usage
Enable the recommended JSX a11y ruleset (flat config shown):

```javascript
import jsxA11y from 'eslint-plugin-jsx-a11y';

export default [
  jsxA11y.flatConfigs.recommended,
  {
    rules: {
      'jsx-a11y/alt-text': 'error',
      'jsx-a11y/label-has-associated-control': 'error',
    },
  },
];
```

Adopt incrementally: enable `recommended` on new/changed files first, then widen to `strict` as legacy violations are fixed; keep inline disables justified with a11y review references.

## Limitations and trade-offs
- Static analysis sees source, not rendered output: third-party components and client-injected nodes escape rule checks.
- Some rules need framework context (next/image, custom components) via settings; unconfigured projects get false positives/negatives.

## Security and trust
- The plugin runs locally through ESLint on project source; pin versions and review shared ESLint configs as code.
- Lint output quotes JSX/source snippets; scrub before sharing logs from sensitive repositories.

## Version notes
- Plugin majors add/rename rules and presets tied to ESLint flat-config changes; pin plugin + ESLint versions together and diff new findings on upgrade.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | eslint-plugin-jsx-a11y is released on GitHub under the MIT license. | https://github.com/jsx-eslint/eslint-plugin-jsx-a11y | 2026-12-11 |
| `ev-002` | Official eslint-plugin-jsx-a11y documentation describes its JSX accessibility rules, configuration presets, and ESLint integration. | https://github.com/jsx-eslint/eslint-plugin-jsx-a11y | 2026-12-11 |

**Unknowns:** Exact latest stable eslint-plugin-jsx-a11y version was not pinned in this entry; check npm/GitHub releases before pinning. Rule coverage versus full WCAG conformance is partial by design; manual/screen-reader testing still required.
