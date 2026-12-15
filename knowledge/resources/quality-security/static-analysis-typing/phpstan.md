---
schema_version: "2.0.0"
id: "tech:phpstan"
record_revision: 2
kind: "developer_tool"
name: "PHPStan"
aliases: []
summary: "PHPStan is a PHP static analyser that finds bugs and type errors by analysing code without executing it, at configurable strictness levels in local runs and CI."
primary_category: "quality-security"
subcategory: "static-analysis-typing"
tags: ["open-source", "typed", "sast", "ci-cd", "local-first", "code-review"]
maintainer: {name: "PHPStan s.r.o.", type: "company", url: "https://phpstan.org"}
external_ids:
  github_repo: "phpstan/phpstan"
links:
  official_site: "https://phpstan.org"
  documentation: "https://phpstan.org/user-guide/getting-started"
  repository: "https://github.com/phpstan/phpstan"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/phpstan/phpstan/security/advisories"
license: {spdx: "MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT-licensed open-source PHP analyser distributed via Composer/Packagist and PHAR; paid extensions exist upstream but are not required for core analysis.", status: "verified", evidence_ids: ["ev-001", "ev-002"]}
platforms: ["linux", "macos", "windows"]
languages: ["PHP"]
software_status:
  state: "active"
  replaced_by: null
  note: "Level-based static analysis (0-9+) over PHP code with phpstan.neon configuration, baseline files for legacy errors, and Composer-distributed extensions."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.4.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2021-07-10'
    - major: '1'
      status: unknown
      released_at: '2021-11-01'
    - major: '2'
      status: current
      released_at: '2024-11-11'
fit:
  use_when:
    - statement: "PHP applications/libraries that want a strictness-ratcheting bug/type gate in CI, starting at a low level with a baseline and tightening over time."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Runtime behaviour verification (tests still required) and codebases unwilling to annotate dynamic PHP idioms; heavy magic-method/framework code needs extension/rule tuning."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Deep type inference and a level ladder for gradual adoption, at the cost of baseline management and framework-extension setup for magic-heavy codebases."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:php", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "PHPStan analyses PHP source for the PHP version and framework idioms declared in project configuration.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:phpcs", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "Pair PHPStan's type/bug analysis with PHPCS coding-standard checks in the same quality stage; they answer different questions.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:psalm", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "PHPStan and Psalm both statically analyse PHP for bugs and types; they differ in analysis approaches and plugin ecosystems.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "Packagist"
  openssf_scorecard: null
  permissions_required: ["workspace_read"]
  trust_notes: "PHPStan statically analyses PHP source locally without executing application code; pin the Composer version and treat phpstan.neon/baseline files as reviewed code."
evidence:
  - {id: "ev-001", claim: "PHPStan is released on GitHub under the MIT license.", source_url: "https://github.com/phpstan/phpstan", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official PHPStan site/documentation describes levels of analysis, configuration, and error baselines.", source_url: "https://phpstan.org", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official phpstan/phpstan release 2.4.0 confirms PHPStan version 2.4.0.", "source_url": "https://github.com/phpstan/phpstan/releases/tag/2.4.0", "source_tier": "tier1_official_primary", "version_scope": "2.4.0", "observed_at": "2026-12-15"}
  - id: "ev-004"
    claim: "Official phpstan/phpstan releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/phpstan/phpstan/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official phpstan/phpstan releases page lists versioned PHPStan releases."
    source_url: "https://github.com/phpstan/phpstan/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable PHPStan version was not pinned in this entry; check Packagist/GitHub releases before pinning."
  - "Rule/level behaviour and extension APIs change between majors; verify config keys for the pinned version."
spec:
  interface: "cli"
  install_methods: ["composer", "phar"]
  primary_workflows: ["php_static_analysis", "ci_analysis_gate"]
  config_files: ["phpstan.neon", "phpstan.neon.dist"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: null
---

# PHPStan

## Overview
PHPStan is a PHP static analyser: it parses code, infers types across functions and classes, and reports likely bugs — undefined variables/methods, wrong argument types, dead code at higher levels — without executing the application. Strictness is set by analysis level in `phpstan.neon`; legacy errors can be frozen into a baseline file while the level ratchets up. It ships via Composer/Packagist and PHAR, with rules/extensions for frameworks and strictness add-ons.

## When to use
- PHP applications/libraries that want a strictness-ratcheting bug/type gate in CI, starting at a low level with a baseline and tightening over time.
- PHP services/libraries adopting analyser gates in CI, legacy codebases using baselines to stop new errors, and typed-API refactoring.

## When to avoid
- Runtime behaviour verification (tests still required) and codebases unwilling to annotate dynamic PHP idioms; heavy magic-method/framework code needs extension/rule tuning.
- Replacing tests or runtime monitoring; PHPStan proves nothing about executed behaviour, database state, or framework magic it has not been configured for.

## Installation and setup
Install PHPStan as a dev dependency and analyse at a chosen level:

```bash
composer require --dev phpstan/phpstan
vendor/bin/phpstan analyse -l 5 src
```

Pin the exact version in composer.lock; generate a baseline (`--generate-baseline`) only as a ratchet starting point, then shrink it.

## Configuration and usage
Commit the level and paths in phpstan.neon (keys per pinned version docs):

```yaml
parameters:
    level: 6
    paths:
        - src
    tmpDir: var/phpstan
```

Review baseline entries like suppressions: each one is a known error accepted deliberately, and new code should not add entries silently.

## Limitations and trade-offs
- Deep type inference and a level ladder for gradual adoption, at the cost of baseline management and framework-extension setup for magic-heavy codebases.
- Dynamic PHP (variable functions, magic methods, eval'd code) limits inference precision; framework extensions or targeted ignores close most gaps at some maintenance cost.

## Security and trust
- PHPStan statically analyses PHP source locally without executing application code; pin the Composer version and treat phpstan.neon/baseline files as reviewed code.
- PHPStan parses PHP locally and does not execute application code; keep the binary version pinned and config/baseline reviewed, since extensions are Composer code.

## Version notes
- PHPStan majors tighten rules and deprecate config keys; pin version + extensions together, regenerate/refresh baselines on upgrade, and diff findings.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PHPStan is released on GitHub under the MIT license. | https://github.com/phpstan/phpstan | 2026-12-11 |
| `ev-002` | Official PHPStan site/documentation describes levels of analysis, configuration, and error baselines. | https://phpstan.org | 2026-12-11 |

**Unknowns:** Exact latest stable PHPStan version was not pinned in this entry; check Packagist/GitHub releases before pinning. Rule/level behaviour and extension APIs change between majors; verify config keys for the pinned version.
