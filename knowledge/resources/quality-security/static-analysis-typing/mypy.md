---
schema_version: 2.0.0
id: tech:mypy
record_revision: 2
kind: developer_tool
name: mypy
aliases:
  - mypy type checker
summary: Reference static type checker for Python implementing PEP 484+ gradual typing, strict mode checks, and plugin hooks for Pydantic and SQLAlchemy.
primary_category: quality-security
subcategory: static-analysis-typing
tags:
  - open-source
  - python
  - typed
  - cli-first
  - code-review
  - ci-cd
maintainer:
  name: mypy Contributors
  type: community
  url: https://mypy-lang.org
external_ids:
  context7_id: /python/mypy
  github_repo: python/mypy
  purl: pkg:pypi/mypy
  pypi_package: mypy
links:
  official_site: https://mypy-lang.org
  documentation: https://mypy.readthedocs.io
  repository: https://github.com/python/mypy
  changelog: https://mypy-lang.blogspot.com
  pricing: null
  security_advisories: https://github.com/python/mypy/security
license:
  spdx: MIT
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: 100% free and open-source under the MIT license.
  status: verified
  evidence_ids:
    - ev-001
platforms:
  - linux
  - macos
  - windows
languages:
  - Python
software_status:
  state: active
  replaced_by: null
  note: Reference Python static type checker with v2.x releases and wide plugin ecosystem.
verification:
  status: verified
  last_verified_at: '2026-12-12'
  review_interval_days: 120
versions:
  scheme: semver
  latest_stable: 2.4.1
  tracked_majors: [{"major": "2", "status": "current", "released_at": "2026-05-06"}]
  lts: null
fit:
  use_when:
    - statement: A Python codebase needs CI-enforced static type safety across FastAPI, Pydantic, SQLAlchemy, or Django with official type-checker plugins.
      evidence_ids:
        - ev-001
    - statement: You want gradual adoption from untyped scripts to `--strict` module-by-module type checking.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: You want real-time sub-50ms IDE language server diagnostics as you type (pair mypy in CI with Pyright/basedpyright or ty in your editor).
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Slower than Rust/TypeScript-written checkers on very large monorepos unless using mypy daemon (`dmypy`) and incremental caches.
      evidence_ids:
        - ev-001
relationships:
  - target_id: tech:ruff
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: "Standard modern Python quality stack: Ruff for linting/formatting plus mypy for static type checking."
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:fastapi
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: Widely used with FastAPI and Pydantic models for strict Python API type safety.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:python
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Mypy statically type-checks Python codebases and packages.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:pathspec
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:tomli
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:psutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:setuptools
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:lxml
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:orjson
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
security:
  execution_model: local_code
  osv_ecosystem: PyPI
  openssf_scorecard: 6.8
  permissions_required:
    - filesystem_read
    - filesystem_write
  trust_notes: mypy plugins execute Python code during type checking; only enable vetted plugins from trusted dependencies.
evidence:
  - id: ev-001
    claim: mypy 2.4.1 is the MIT-licensed static type checker for Python supporting PEP 484+ annotations and framework plugins.
    source_url: https://mypy.readthedocs.io
    source_tier: tier1_official_primary
    version_scope: 2.x
    observed_at: 2026-12-01
  - id: ev-002
    claim: Official changelog or releases page for mypy lists versioned releases and changes.
    source_url: https://mypy-lang.blogspot.com
    source_tier: tier1_official_primary
    version_scope: 2.x
    observed_at: 2026-12-11
  - id: ev-003
    claim: Official site for mypy describes the product, its features, and intended use.
    source_url: https://mypy-lang.org
    source_tier: tier1_official_primary
    version_scope: 2.x
    observed_at: 2026-12-11
  - id: ev-004
    claim: Official repository for mypy contains source code, README, and project documentation.
    source_url: https://github.com/python/mypy
    source_tier: tier1_official_primary
    version_scope: 2.x
    observed_at: 2026-12-11
  - id: ev-005
    claim: "Tracked majors (2) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://pypi.org/pypi/mypy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-006
    claim: "Tracked majors (2) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://pypi.org/pypi/mypy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pathspec for tech:mypy: PyPI requires_dist of mypy@2.4.1: pathspec>=1.0.0 (source: https://pypi.org/pypi/mypy/json).'
    source_url: https://pypi.org/pypi/mypy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:tomli for tech:mypy: PyPI requires_dist of mypy@2.4.1: tomli>=1.1.0; python_version < "3.11" (source: https://pypi.org/pypi/mypy/json).'
    source_url: https://pypi.org/pypi/mypy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:psutil for tech:mypy: PyPI requires_dist of mypy@2.4.1: psutil>=4.0; extra == "dmypy" (source: https://pypi.org/pypi/mypy/json).'
    source_url: https://pypi.org/pypi/mypy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:setuptools for tech:mypy: PyPI requires_dist of mypy@2.4.1: setuptools>=50; extra == "mypyc" (source: https://pypi.org/pypi/mypy/json).'
    source_url: https://pypi.org/pypi/mypy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:lxml for tech:mypy: PyPI requires_dist of mypy@2.4.1: lxml; extra == "reports" (source: https://pypi.org/pypi/mypy/json).'
    source_url: https://pypi.org/pypi/mypy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:orjson for tech:mypy: PyPI requires_dist of mypy@2.4.1: orjson; extra == "faster-cache" (source: https://pypi.org/pypi/mypy/json).'
    source_url: https://pypi.org/pypi/mypy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - Long-term adoption balance between mypy, Pyright, and newer Rust-based Python type checkers (ty, Pyrefly) continues to evolve.
spec:
  interface: cli
  install_methods:
    - pip install mypy
    - uv add --dev mypy
  primary_workflows:
    - static-type-checking
    - ci-type-gate
    - gradual-typing
  config_files:
    - pyproject.toml
    - mypy.ini
---

# mypy

## Overview
mypy is the reference static type checker for Python, checking PEP 484+ type annotations without running application code. Its plugin architecture integrates deeply with Pydantic, SQLAlchemy, and Django, making it a staple CI gate alongside Ruff and pytest.

## When to use
- Production Python services (FastAPI, Django, data pipelines) that want compile-time style verification of None-safety, generics, and schema contracts.
- Teams relying on official framework plugins (`pydantic.mypy`, `django-stubs`) that newer checkers do not yet support fully.

## When to avoid
- Interactive editor autocomplete where Pyright/Pylance provides faster live IDE feedback (many teams run Pyright in the IDE and mypy in CI).

## Installation and setup
```bash
uv add --dev mypy
uv run mypy src tests
```

## Configuration and usage
```toml
[tool.mypy]
python_version = "3.12"
strict = true
plugins = ["pydantic.mypy"]
```

## Limitations and trade-offs
- Cold runs on multi-hundred-thousand-line repositories can take tens of seconds; persist `.mypy_cache` in CI or use `dmypy` locally.
- Third-party packages without `py.typed` markers require installing `types-*` stubs or explicit module overrides.

## Security and trust
- Because mypy plugins execute Python code inside the type-checker process, pin plugin versions in `uv.lock` and audit custom plugins in CI.

## Version notes
- `mypy 2.4.1` (verified 2026-12-01 via PyPI): active v2 series.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT static type checker (`mypy 2.4.1`) and plugin ecosystem | mypy docs / PyPI | 2026-12-01 |
| `ev-002` | Releases and changelog | Official changelog | 2026-12-11 |
| `ev-003` | Official site | Official site | 2026-12-11 |
| `ev-004` | Official repository | GitHub repository | 2026-12-11 |

**Unknowns:** Long-term adoption balance between mypy, Pyright, and newer Rust-based Python type checkers (ty, Pyrefly) continues to evolve.
