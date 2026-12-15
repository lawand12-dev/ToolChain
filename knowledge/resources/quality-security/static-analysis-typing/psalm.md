---
schema_version: "2.0.0"
id: "tech:psalm"
record_revision: 2
kind: "developer_tool"
name: "Psalm (PHP)"
aliases: []
summary: "Psalm is a PHP static analyser that performs type inference and taint analysis to flag bugs and security flows in PHP code before runtime."
primary_category: "quality-security"
subcategory: "static-analysis-typing"
tags: ["open-source", "typed", "sast", "security", "ci-cd", "local-first"]
maintainer: {name: "Psalm contributors", type: "community", url: "https://github.com/vimeo/psalm"}
external_ids:
  github_repo: "vimeo/psalm"
links:
  official_site: "https://psalm.dev"
  documentation: "https://psalm.dev/docs"
  repository: "https://github.com/vimeo/psalm"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/vimeo/psalm/security/advisories"
license: {spdx: "MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT-licensed open-source PHP analyser distributed via Composer/Packagist and PHAR.", status: "verified", evidence_ids: ["ev-001", "ev-002"]}
platforms: ["linux", "macos", "windows"]
languages: ["PHP"]
software_status:
  state: "active"
  replaced_by: null
  note: "Type inference/checking with psalm.xml configuration, error levels, suppression comments, and optional --taint-analysis for security flows."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "7.37.0"
  lts: null
  tracked_majors:
    - major: '3'
      status: eol
      released_at: '2020-05-11'
    - major: '4'
      status: eol
      released_at: '2020-10-20'
      snapshot_path: "knowledge/versions/tech-psalm/4.md"
      migration_url: "https://api.github.com/repos/vimeo/psalm/releases?per_page=100&page=1"
    - major: '5'
      status: unknown
      released_at: '2022-11-30'
    - major: '6'
      status: unknown
      released_at: '2025-01-26'
    - major: '7'
      status: current
      released_at: '2026-11-02'
fit:
  use_when:
    - statement: "PHP codebases wanting strict type checking plus taint analysis of user-input flows (XSS/SQL/command sinks) as a CI gate."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Teams needing runtime/load verification, and dynamic codebases unwilling to maintain stubs/suppressions; Psalm's precision drops sharply on untyped legacy code."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Strong inference and security taint tracking, at the cost of annotation/stub maintenance for framework magic and legacy dynamic patterns."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:php", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "Psalm analyses PHP source against the PHP version and code style declared in psalm.xml and composer metadata.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:phpunit", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "Psalm's PHPUnit plugin understands assertion/test idioms so test code analyses without false positives on assertions.", status: "conditional", evidence_ids: ["ev-002"]}
  - target_id: "tech:phpstan"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Psalm and PHPStan are both static analysers for PHP; Psalm also offers taint analysis within its type inference."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Packagist"
  openssf_scorecard: null
  permissions_required: ["workspace_read"]
  trust_notes: "Psalm statically analyses PHP source locally without executing application code; pin the Composer version and review psalm.xml suppressions/baselines like code."
evidence:
  - {id: "ev-001", claim: "Psalm is released on GitHub under the MIT license.", source_url: "https://github.com/vimeo/psalm", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Psalm documentation describes type analysis, configuration, suppressions, and taint analysis mode.", source_url: "https://psalm.dev/docs", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official vimeo/psalm release 7.37.0 confirms latest stable version 7.37.0.", source_url: "https://github.com/vimeo/psalm/releases/tag/7.37.0", source_tier: "tier1_official_primary", version_scope: "7.37.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official vimeo/psalm releases page publishes the Psalm release history used for tracked majors."
    source_url: "https://github.com/vimeo/psalm/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official vimeo/psalm releases page lists versioned Psalm releases."
    source_url: "https://github.com/vimeo/psalm/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official PHPStan site describes PHPStan as finding bugs in PHP code without writing tests."
    source_url: "https://phpstan.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Psalm version was not pinned in this entry; check Packagist/GitHub releases before pinning."
  - "Taint sources/sinks and stub behaviour evolve; verify annotations for the pinned version and frameworks in use."
spec:
  interface: "cli"
  install_methods: ["composer", "phar"]
  primary_workflows: ["php_static_analysis", "taint_analysis", "ci_analysis_gate"]
  config_files: ["psalm.xml", "psalm.xml.dist"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: null
---

# Psalm (PHP)

## Overview
Psalm is a PHP static analyser built around type inference: it infers precise types (including literal strings, non-empty types, and template generics via annotations) and reports mismatches, undefined references, and logic errors against `psalm.xml` configuration. Beyond types, its taint-analysis mode tracks data flow from user input to dangerous sinks (output, SQL, shell execution) and reports unsanitised flows, making it usable as an application-security gate as well as a correctness checker.

## When to use
- PHP codebases wanting strict type checking plus taint analysis of user-input flows (XSS/SQL/command sinks) as a CI gate.
- PHP applications wanting taint-aware security linting and strict type gates in CI, especially input-handling endpoints.

## When to avoid
- Teams needing runtime/load verification, and dynamic codebases unwilling to maintain stubs/suppressions; Psalm's precision drops sharply on untyped legacy code.
- Untyped legacy codebases with no plan to annotate/suppress; and runtime verification questions that only tests or monitoring can answer.

## Installation and setup
Install Psalm pinned and initialise its config:

```bash
composer require --dev vimeo/psalm
./vendor/bin/psalm --init
```

Tighten `errorLevel` incrementally with baselines/suppressions recorded as deliberate decisions, not blanket disables.

## Configuration and usage
A minimal psalm.xml projectFiles setup (keys per pinned version docs):

```xml
<psalm errorLevel="5">
  <projectFiles>
    <directory name="src" />
  </projectFiles>
</psalm>
```

Add framework stubs/plugins (for example PHPUnit) where magic breaks inference; review suppression comments in code review.

## Limitations and trade-offs
- Strong inference and security taint tracking, at the cost of annotation/stub maintenance for framework magic and legacy dynamic patterns.
- Taint analysis precision depends on configured sources, sinks, and sanitiser functions; unmodelled custom sanitisation produces both false alarms and gaps.

## Security and trust
- Psalm statically analyses PHP source locally without executing application code; pin the Composer version and review psalm.xml suppressions/baselines like code.
- Psalm parses PHP locally and executes no application code; pin versions because analyser upgrades can surface new errors in previously clean code.

## Version notes
- Psalm majors adjust inference and config schema; pin Psalm + plugins together, re-run --init/migrate config on major upgrades, and diff findings before adopting.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Psalm is released on GitHub under the MIT license. | https://github.com/vimeo/psalm | 2026-12-11 |
| `ev-002` | Official Psalm documentation describes type analysis, configuration, suppressions, and taint analysis mode. | https://psalm.dev/docs | 2026-12-11 |

**Unknowns:** Exact latest stable Psalm version was not pinned in this entry; check Packagist/GitHub releases before pinning. Taint sources/sinks and stub behaviour evolve; verify annotations for the pinned version and frameworks in use.
