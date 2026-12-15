---
schema_version: "2.0.0"
id: "tech:phpcs"
record_revision: 2
kind: "developer_tool"
name: "PHP_CodeSniffer"
aliases: ["php_codesniffer"]
summary: "PHP_CodeSniffer (phpcs/phpcbf) is a PHP tokeniser/linter and auto-fixer that checks code against configurable coding standards (PSR-12 and custom rulesets) in CI."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source", "linting", "formatting", "cli-first", "ci-cd", "local-first"]
maintainer:
  name: "PHP_CodeSniffer contributors"
  type: "community"
  url: "https://github.com/squizlabs/PHP_CodeSniffer"
external_ids:
  github_repo: "squizlabs/PHP_CodeSniffer"
links:
  official_site: null
  documentation: "https://github.com/squizlabs/PHP_CodeSniffer/wiki/How-To-Use"
  repository: "https://github.com/squizlabs/PHP_CodeSniffer"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/squizlabs/PHP_CodeSniffer/security/advisories"
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause open-source PHP coding-standard checker distributed via Composer and PHAR."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["PHP"]
software_status:
  state: "active"
  replaced_by: null
  note: "`phpcs` reports violations against a ruleset (e.g. PSR12); `phpcbf` auto-corrects fixable violations. Maintained alongside PHP_CodeSniffer 4 development."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.7.2"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2013-07-02'
    - major: '2'
      status: unknown
      released_at: '2014-12-05'
    - major: '3'
      status: current
      released_at: '2017-05-04'
fit:
  use_when:
    - statement: "CI style gates for PHP where PSR-12 (or a documented project standard) must be enforced mechanically."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Static type/error analysis beyond style; PHPStan/Psalm-style tools answer different questions."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Standards are opinionated by construction; teams must choose PSR-12 vs a framework ruleset explicitly or arguments recur in review."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:phpunit"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Pair PHP_CodeSniffer style gates with PHPUnit test runs in the same CI pipeline."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:php"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "PHP_CodeSniffer tokenises and checks PHP source (and JS/CSS token streams in its wider toolset)."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:phpstan"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "PHP_CodeSniffer enforces coding standards while PHPStan analyses types and potential bugs in the same PHP quality stage."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Packagist"
  openssf_scorecard: null
  permissions_required: ["workspace_read", "workspace_write"]
  trust_notes: "phpcs reads PHP locally; phpcbf rewrites files, so run auto-fix on branches and review diffs. Pin Composer packages."
evidence:
  - id: "ev-001"
    claim: "PHP_CodeSniffer is released on GitHub under the BSD-3-Clause license."
    source_url: "https://github.com/squizlabs/PHP_CodeSniffer"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official PHP_CodeSniffer documentation describes rulesets, coding standards (PSR12), phpcs reporting, and phpcbf auto-fixing."
    source_url: "https://github.com/squizlabs/PHP_CodeSniffer"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official squizlabs/PHP_CodeSniffer release 3.7.2 confirms PHP_CodeSniffer version 3.7.2."
    source_url: "https://github.com/squizlabs/PHP_CodeSniffer/releases/tag/3.7.2"
    source_tier: "tier1_official_primary"
    version_scope: "3.7.2"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official squizlabs/PHP_CodeSniffer releases page publishes the 3.x release history used for tracked majors."
    source_url: "https://github.com/squizlabs/PHP_CodeSniffer/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official squizlabs/PHP_CodeSniffer releases page lists versioned PHP_CodeSniffer releases."
    source_url: "https://github.com/squizlabs/PHP_CodeSniffer/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable PHP_CodeSniffer version was not pinned in this entry; check Packagist/GitHub releases before pinning."
  - "Community ruleset packages (e.g. WordPress/Laravel standards) version independently; pin the ruleset package too."
spec:
  interface: "cli"
  install_methods: ["composer", "phar_release", "pear"]
  primary_workflows: ["php_linting", "code_style_reporting", "autofix", "ci_lint_gate"]
  config_files: ["phpcs.xml", "phpcs.xml.dist"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# PHP_CodeSniffer

## Overview
PHP_CodeSniffer tokenises PHP (and, in its extended toolset, JavaScript/CSS) and checks it against a ruleset of sniffs defining a coding standard — PSR-12, PEAR, Squiz, or a project ruleset referencing community standards. `phpcs` reports violations with severity/warning levels and machine-readable reports; `phpcbf` rewrites files applying fixable corrections.

## When to use
- CI style gates for PHP where PSR-12 (or a documented project standard) must be enforced mechanically.
- Legacy PHP codebases adopting standards incrementally via ruleset exclusions and baselines.

## When to avoid
- Static type/error analysis beyond style; PHPStan/Psalm-style tools answer different questions.
- Auto-fixing on main without review; phpcbf diffs must be inspected like hand-written changes.

## Installation and setup
Require PHP_CodeSniffer (and your ruleset package) as a dev dependency, pinned:

```bash
composer require --dev squizlabs/php_codesniffer
vendor/bin/phpcs --version
```

PHAR releases suit servers without Composer; pin the PHAR version/checksum in provisioning instead of floating `latest`.

## Configuration and usage
Select a standard in a ruleset and run the checker/fixer:

```xml
<!-- phpcs.xml.dist -->
<?xml version="1.0"?>
<ruleset name="project">
  <rule ref="PSR12"/>
  <file>src</file>
  <file>tests</file>
</ruleset>
```

```bash
vendor/bin/phpcs
vendor/bin/phpcbf src/Legacy.php   # review the diff before committing
```

Add community standards via extra Composer packages referenced from the same ruleset; use `--report=checkstyle|json` for CI annotations and exclude generated/vendor paths explicitly.

## Limitations and trade-offs
- Standards are opinionated by construction; teams must choose PSR-12 vs a framework ruleset explicitly or arguments recur in review.
- Sniffs tokenise code but do not type-check; logic errors and dead code need separate analysis/tests.

## Security and trust
- phpcs only reads files; phpcbf rewrites them — allow auto-fix only on branches with human diff review.
- Community rulesets execute sniff PHP code in CI; pin and review them like any Composer dependency.

## Version notes
- PHP_CodeSniffer majors change sniff sets and default standards; diff violations on a branch and update the documented standard deliberately.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PHP_CodeSniffer is released on GitHub under the BSD-3-Clause license. | https://github.com/squizlabs/PHP_CodeSniffer | 2026-12-11 |
| `ev-002` | Official PHP_CodeSniffer documentation describes rulesets, coding standards (PSR12), phpcs reporting, and phpcbf auto-fixing. | https://github.com/squizlabs/PHP_CodeSniffer | 2026-12-11 |

**Unknowns:** Exact latest stable PHP_CodeSniffer version was not pinned in this entry; check Packagist/GitHub releases before pinning. Community ruleset packages (e.g. WordPress/Laravel standards) version independently; pin the ruleset package too.
