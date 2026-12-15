---
schema_version: "2.0.0"
id: "tech:rubocop"
record_revision: 2
kind: "developer_tool"
name: "RuboCop"
aliases: ["rubocop-linter"]
summary: "RuboCop is a Ruby static code analyzer and formatter enforcing the community Ruby Style Guide, detecting bugs/style/layout issues with safe autocorrections."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source", "linting", "formatting", "code-review", "cli-first", "ci-cd", "local-first"]
maintainer:
  name: "RuboCop Contributors"
  type: "community"
  url: "https://rubocop.org"
external_ids:
  github_repo: "rubocop/rubocop"
links:
  official_site: "https://rubocop.org"
  documentation: "https://docs.rubocop.org/rubocop/latest/index.html"
  repository: "https://github.com/rubocop/rubocop"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/rubocop/rubocop/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source Ruby linter/formatter."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Ruby"]
software_status:
  state: "active"
  replaced_by: null
  note: "Cops cover Lint/Style/Layout/Metrics; department config lives in .rubocop.yml, autocorrect via rubocop -a."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.93.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2014-03-13"
    - major: '1'
      status: current
      released_at: "2020-10-21"
fit:
  use_when:
    - statement: "A Ruby/Rails codebase wants style-guide enforcement, bug-pattern cops, and autocorrectable formatting in local and CI workflows."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Non-Ruby stacks, or teams wanting only a formatter (pair RuboCop layout cops with a dedicated formatter if needed)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Deep Ruby-aware cops and safe autocorrect, balanced against config complexity and first-run offence volume."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:ruby"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "RuboCop statically analyses Ruby source and Rails codebases."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:eslint"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare RuboCop's Ruby cops with ESLint's JavaScript/TypeScript rule linter."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:rubygems"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "RuboCop is distributed and installed as a RubyGem with gem install rubocop."
    status: "conditional"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "RubyGems"
  openssf_scorecard: null
  permissions_required: ["workspace_read"]
  trust_notes: "RuboCop statically analyses Ruby source; custom cops/extensions execute Ruby code, so only enable trusted extensions in CI."
evidence:
  - id: "ev-001"
    claim: "RuboCop is released on GitHub under the MIT license."
    source_url: "https://github.com/rubocop/rubocop"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official RuboCop documentation describes cops, .rubocop.yml configuration, and autocorrect usage."
    source_url: "https://docs.rubocop.org/rubocop/latest/index.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official rubocop/rubocop release v1.93.0 confirms version 1.93.0 in this record."
    source_url: "https://github.com/rubocop/rubocop/releases/tag/v1.93.0"
    source_tier: "tier1_official_primary"
    version_scope: "1.93.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official rubocop/rubocop releases page publishes the RuboCop release history used for tracked majors."
    source_url: "https://github.com/rubocop/rubocop/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official RubyGems site describes RubyGems as a package manager for Ruby libraries and applications."
    source_url: "https://rubygems.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable RuboCop version was not pinned in this entry; check RubyGems/GitHub releases before pinning."
  - "Extension gems (rubocop-rails/-rspec) version independently; pin them with core."
spec:
  interface: "cli"
  install_methods: ["gem", "bundler"]
  primary_workflows: ["linting", "formatting", "autocorrect", "ci_lint_gate"]
  config_files: [".rubocop.yml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# RuboCop

## Overview
RuboCop is the standard Ruby linter and formatter. It runs hundreds of "cops" organised by department (Lint, Style, Layout, Metrics, Naming, Security) against the community Ruby Style Guide, reports offences, and can autocorrect many of them with `rubocop -a`.

## When to use
- Ruby gems and Rails apps enforcing style/layout and catching common bug patterns pre-merge.
- Adopting autocorrect to ratchet legacy code towards the style guide incrementally.

## When to avoid
- Polyglot repos expecting one linter for every language.
- Projects that want formatting only without lint semantics.

## Installation and setup
Install RuboCop via Bundler/gem:

```bash
gem install rubocop
rubocop --version
# or in a Gemfile: gem 'rubocop', require: false
```

## Configuration and usage
Run checks and safe autocorrections:

```
rubocop lib/
rubocop -a lib/          # safe autocorrect
rubocop --only Layout    # one department
```

Persist team rules in `.rubocop.yml` (`AllCops: TargetRubyVersion`, department tweaks, extension requires).

## Limitations and trade-offs
- Default cops produce a large first-run offence list on legacy code; adopt with autocorrect + TODO ratchet.
- Metrics cops (complexity/length) need project-specific thresholds.

## Security and trust
- RuboCop parses Ruby statically; custom cops are Ruby code execution — audit extensions.
- Inline disables should carry justification so waived cops do not silently rot.

## Version notes
- RuboCop ships frequently with new/changed cops; pin versions and review `NewCops` behaviour on upgrade.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | RuboCop is released on GitHub under the MIT license. | https://github.com/rubocop/rubocop | 2026-12-11 |
| `ev-002` | Official RuboCop documentation describes cops, .rubocop.yml configuration, and autocorrect usage. | https://docs.rubocop.org/rubocop/latest/index.html | 2026-12-11 |

**Unknowns:** Exact latest stable RuboCop version was not pinned in this entry; check RubyGems/GitHub releases before pinning. Extension gems (rubocop-rails/-rspec) version independently; pin them with core.
