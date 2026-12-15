---
schema_version: "2.0.0"
id: "tech:sqlfluff"
record_revision: 2
kind: "developer_tool"
name: "SQLFluff"
aliases: ["sqlfluff-linter"]
summary: "SQLFluff is a Python-based SQL linter and formatter that parses dialects (ANSI, Postgres, MySQL, BigQuery, Snowflake), enforces configurable rules, and auto-fixes violations."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source", "linting", "formatting", "sql", "python", "cli-first", "ci-cd", "local-first"]
maintainer:
  name: "SQLFluff contributors"
  type: "community"
  url: "https://www.sqlfluff.com"
external_ids:
  github_repo: "sqlfluff/sqlfluff"
links:
  official_site: "https://www.sqlfluff.com"
  documentation: "https://docs.sqlfluff.com/en/stable/"
  repository: "https://github.com/sqlfluff/sqlfluff"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/sqlfluff/sqlfluff/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source SQL linter/formatter distributed via PyPI and package managers."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Python", "SQL"]
software_status:
  state: "active"
  replaced_by: null
  note: "Dialect-aware parser with rule plugins, templater support (dbt/Jinja), `lint`/`fix`/`parse` commands, and a Python API."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.6.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2018-11-09'
    - major: '1'
      status: eol
      released_at: '2022-06-17'
      snapshot_path: "knowledge/versions/tech-sqlfluff/1.md"
      migration_url: "https://api.github.com/repos/sqlfluff/sqlfluff/releases?per_page=100&page=1"
    - major: '2'
      status: eol
      released_at: '2023-03-14'
      snapshot_path: "knowledge/versions/tech-sqlfluff/2.md"
      migration_url: "https://api.github.com/repos/sqlfluff/sqlfluff/releases?per_page=100&page=1"
    - major: '3'
      status: unknown
      released_at: '2024-03-12'
    - major: '4'
      status: current
      released_at: '2026-01-15'
fit:
  use_when:
    - statement: "CI lint gates for analytics/migration SQL where dialect, capitalisation, and layout rules must be reviewable."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Executing or optimising queries; SQLFluff checks style/structure, not plans, semantics against live schema, or correctness of results."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Parser coverage lags exotic dialect syntax; unparsable files may be skipped or error depending on config."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:dbt"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "SQLFluff's dbt/Jinja templaters lint templated SQL used in dbt models before compilation."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:editorconfig"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Keep EditorConfig for editor whitespace defaults while SQLFluff enforces SQL rules in CI."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "The pip installation path requires an existing Python and pip environment."
    status: "conditional"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["workspace_read"]
  trust_notes: "SQLFluff parses SQL locally without executing queries; pin versions/dialects and review custom rules/plugins as code."
evidence:
  - id: "ev-001"
    claim: "SQLFluff is released on GitHub under the MIT license."
    source_url: "https://github.com/sqlfluff/sqlfluff"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official SQLFluff documentation describes dialects, lint/fix commands, configuration (.sqlfluff), and rule configuration."
    source_url: "https://docs.sqlfluff.com/en/stable/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official sqlfluff/sqlfluff release 4.6.0 corresponds to recorded latest stable version 4.6.0."
    source_url: "https://github.com/sqlfluff/sqlfluff/releases/tag/4.6.0"
    source_tier: "tier1_official_primary"
    version_scope: "4.6.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official sqlfluff/sqlfluff releases page publishes the 4.x release history used for tracked majors."
    source_url: "https://github.com/sqlfluff/sqlfluff/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official sqlfluff/sqlfluff releases page lists versioned releases with publication dates."
    source_url: "https://github.com/sqlfluff/sqlfluff/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official SQLFluff guide instructs pip install sqlfluff and notes seeing the installation guide if you do not have python or pip already installed."
    source_url: "https://docs.sqlfluff.com/en/stable/guide/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable SQLFluff version was not pinned in this entry; check PyPI/GitHub releases before pinning."
  - "Dialect grammar coverage and rule defaults change between releases; pin dialect and rule set per project."
spec:
  interface: "cli"
  install_methods: ["pip", "pipx", "brew", "docker"]
  primary_workflows: ["sql_linting", "sql_formatting", "ci_lint_gate"]
  config_files: [".sqlfluff", "pyproject.toml", "setup.cfg"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: null
---

# SQLFluff

## Overview
SQLFluff is a SQL linter and auto-formatter. It parses SQL for many dialects (ANSI, PostgreSQL, MySQL, BigQuery, Snowflake, and more), checks configurable rules (layout, capitalisation, aliasing, structure), reports violations, and can auto-fix safe issues, with templater handling for Jinja/dbt/placeholder SQL.

## When to use
- CI lint gates for analytics/migration SQL where dialect, capitalisation, and layout rules must be reviewable.
- dbt/analytics repos linting templated SQL before compilation or warehouse execution.

## When to avoid
- Executing or optimising queries; SQLFluff checks style/structure, not plans, semantics against live schema, or correctness of results.
- Dialects/templating the pinned version cannot parse; verify parse coverage on real .sql files first.

## Installation and setup
Install SQLFluff pinned (pipx recommended for an isolated CLI):

```bash
pipx install sqlfluff
sqlfluff --version
```

Docker images are preferred in some CI setups; pin the image tag together with the `.sqlfluff` config it runs.

## Configuration and usage
Configure the dialect once, then lint/fix:

```ini
# .sqlfluff
[sqlfluff]
dialect = postgres
max_line_length = 100

[sqlfluff:rules:capitalisation.keywords]
capitalisation_policy = upper
```

```bash
sqlfluff lint models/
sqlfluff fix models/report.sql
```

Select/ignore rules by code (`--rules`, `exclude_rules`, inline `noqa`) sparingly with justification; run `sqlfluff parse` when a dialect grammar gap is suspected.

## Limitations and trade-offs
- Parser coverage lags exotic dialect syntax; unparsable files may be skipped or error depending on config.
- Auto-fix is safe only for layout/rule fixes it declares fixable; review diffs like code changes.

## Security and trust
- SQLFluff reads SQL files locally and executes no queries; still pin versions and review custom rules/templaters as code.
- Lint output can include SQL text; scrub before sharing logs from sensitive schemas.

## Version notes
- SQLFluff minors add/retune rules and dialects; treat upgrades as gate changes and diff new violations on representative SQL.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | SQLFluff is released on GitHub under the MIT license. | https://github.com/sqlfluff/sqlfluff | 2026-12-11 |
| `ev-002` | Official SQLFluff documentation describes dialects, lint/fix commands, configuration (.sqlfluff), and rule configuration. | https://docs.sqlfluff.com/en/stable/ | 2026-12-11 |

**Unknowns:** Exact latest stable SQLFluff version was not pinned in this entry; check PyPI/GitHub releases before pinning. Dialect grammar coverage and rule defaults change between releases; pin dialect and rule set per project.
