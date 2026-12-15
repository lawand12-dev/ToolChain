---
schema_version: "2.0.0"
id: "tech:flake8"
record_revision: 2
kind: "developer_tool"
name: "flake8"
aliases: ["flake-8"]
summary: "flake8 is a Python command-line linter wrapping Pyflakes, pycodestyle, and McCabe checks with a plugin system for style guide enforcement in CI."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source", "python", "linting", "code-review", "cli-first", "ci-cd", "local-first"]
maintainer:
  name: "PyCQA"
  type: "community"
  url: "https://flake8.pycqa.org"
external_ids:
  github_repo: "PyCQA/flake8"
links:
  official_site: null
  documentation: "https://flake8.pycqa.org/en/latest/"
  repository: "https://github.com/PyCQA/flake8"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/PyCQA/flake8/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source Python linter."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Bundles Pyflakes + pycodestyle + McCabe; extensions add rules (bugbear, bandit, import order) via plugins."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 7.5.0
  lts: null
  tracked_majors: [{"major": "7", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "A Python project wants a configurable legacy lint gate (errors, style, complexity) with a mature plugin ecosystem in CI."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "New projects standardising on Ruff's single fast binary, or teams needing type checking (mypy/pyright)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Battle-tested rules and plugins, balanced against slower multi-tool execution versus Ruff."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:pylint"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare flake8's bundled checks with Pylint's deeper convention/design analysis."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:ruff"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare flake8 plus plugins with Ruff's fast compatible lint rules."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:mypy"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "flake8 and mypy are complementary Python checks commonly run together in continuous integration pipelines."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["workspace_read"]
  trust_notes: "flake8 statically analyses Python source; plugins execute local Python, so only enable trusted plugins in CI."
evidence:
  - id: "ev-001"
    claim: "flake8 is released on GitHub under the MIT license."
    source_url: "https://github.com/PyCQA/flake8"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official flake8 documentation describes bundled Pyflakes/pycodestyle/McCabe checks, configuration, and plugins."
    source_url: "https://flake8.pycqa.org/en/latest/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official PyCQA/flake8 release 7.5.0 publishes flake8 7.5.0."
    source_url: "https://github.com/PyCQA/flake8/releases/tag/7.5.0"
    source_tier: "tier1_official_primary"
    version_scope: "7.5.0"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable flake8 version was not pinned in this entry; check PyPI/GitHub releases before pinning."
  - "Plugin compatibility varies by flake8 major; pin plugins with the core version."
spec:
  interface: "cli"
  install_methods: ["pip", "uv"]
  primary_workflows: ["linting", "ci_lint_gate"]
  config_files: [".flake8", "setup.cfg [flake8]", "tox.ini [flake8]", "pyproject.toml (via plugins)"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# flake8

## Overview
flake8 is a Python style-guide enforcement tool that runs Pyflakes (errors), pycodestyle (PEP 8 style), and McCabe (complexity) checks behind one CLI, extensible with plugins for import order, bugbear patterns, security checks, and formatting rules.

## When to use
- CI lint gates for established Python codebases already on flake8/plugin configurations.
- Projects needing specific plugin rules flake8's ecosystem provides.

## When to avoid
- Greenfield Python projects where Ruff covers rules plus formatting in one fast binary.
- Type-safety gates; flake8 does no type checking (use mypy/pyright).

## Installation and setup
Install flake8 from PyPI:

```bash
pip install flake8
flake8 --version
```

## Configuration and usage
Lint a package and persist config in `.flake8` or `setup.cfg`:

```
flake8 mypackage/
# .flake8
[flake8]
max-line-length = 88
extend-ignore = E203
```

Suppress individual lines with `# noqa` plus a justification when a rule truly does not apply.

## Limitations and trade-offs
- Three-tool composition is slower and noisier to configure than a single modern linter.
- Plugin majors can break codes; pin the whole flake8+plugin set.

## Security and trust
- flake8 parses source without importing target code, but plugins can execute arbitrary Python.
- Review plugin installs in requirements like any dependency.

## Version notes
- flake8 releases track Python versions and plugin APIs; treat upgrades as code-changes and re-run the gate.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | flake8 is released on GitHub under the MIT license. | https://github.com/PyCQA/flake8 | 2026-12-11 |
| `ev-002` | Official flake8 documentation describes bundled Pyflakes/pycodestyle/McCabe checks, configuration, and plugins. | https://flake8.pycqa.org/en/latest/ | 2026-12-11 |

**Unknowns:** Exact latest stable flake8 version was not pinned in this entry; check PyPI/GitHub releases before pinning. Plugin compatibility varies by flake8 major; pin plugins with the core version.
