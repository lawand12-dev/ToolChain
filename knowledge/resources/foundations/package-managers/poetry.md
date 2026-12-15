---
schema_version: "2.0.0"
id: "tech:poetry"
record_revision: 2
kind: "runtime_toolchain"
name: "Poetry"
aliases: []
summary: "Python packaging and dependency manager unifying pyproject.toml metadata, a poetry.lock lockfile, virtualenvs, and publishing."
primary_category: "foundations"
subcategory: "package-managers"
tags: ["open-source", "python", "package-manager", "cli-first"]
maintainer: {"name": "Poetry Contributors", "type": "community", "url": "https://python-poetry.org"}
external_ids:
  github_repo: "python-poetry/poetry"
links:
  official_site: "https://python-poetry.org"
  documentation: "https://python-poetry.org/docs/"
  repository: "https://github.com/python-poetry/poetry"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT-licensed open-source tool.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Manages pyproject.toml dependencies plus poetry.lock and per-project venvs."
verification: {"status": "partially_verified", "last_verified_at": '2026-12-15', "review_interval_days": 180}
versions: {"scheme":"semver","latest_stable":"2.5.3","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2018-03-01"},{"major":"1","status":"unknown","released_at":"2019-12-12"},{"major":"2","status":"current","released_at":"2025-01-05"}]}
fit:
  use_when:
    - statement: "You want one tool for Python dependency resolution with a committed lockfile, isolated venvs, and package publishing to PyPI."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need maximum install speed or Rust-accelerated resolution at monorepo scale; uv may fit better."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Integrated project management and deterministic locks versus slower resolution and its own plugin/config conventions."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:python", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Poetry manages Python projects: interpreter selection, venvs, dependencies, and builds via pyproject.toml.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:uv", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "uv is a faster Rust-based alternative covering installation, locking, and environment management.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:pipenv"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Poetry and Pipenv both manage Python dependencies and virtual environments from project files; Poetry uses pyproject.toml and poetry.lock."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security: {"execution_model": "local_code", "osv_ecosystem": "PyPI", "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Review poetry.lock diffs on upgrades and use --no-interaction in CI; audit resolved packages like any dependency set."}
evidence:
  - {"id": "ev-001", "claim": "The python-poetry/poetry repository LICENSE states Poetry is distributed under the MIT License.", "source_url": "https://github.com/python-poetry/poetry/blob/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Poetry documentation describes dependency management, packaging, and publishing for Python projects via pyproject.toml.", "source_url": "https://python-poetry.org/docs/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 2.5.3 confirmed via Official Poetry GitHub releases: newest entry 2.5.3 with poetry-2.5.3 wheels/sdist (above 2.5.0, 2.4.0). (accessed 2026-12-12).", "source_url": "https://github.com/python-poetry/poetry/releases", "source_tier": "tier1_official_primary", "version_scope": "2.5.3", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official python-poetry/poetry releases page publishes the Poetry release history used for tracked majors."
    source_url: "https://github.com/python-poetry/poetry/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official python-poetry/poetry releases page lists versioned Poetry releases."
    source_url: "https://github.com/python-poetry/poetry/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Pipenv documentation describes Pipenv as a Python packaging and dependency-management tool."
    source_url: "https://pipenv.pypa.io/en/latest/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable Poetry minor release was not recorded; check python-poetry.org changelog before pinning."
spec:
  role: "package_manager"
  target_languages: ["Python"]
  install_methods: ["official_installer_script", "pipx"]
  lockfile_formats: ["poetry.lock"]
  supported_specs: ["PyPI", "PEP 517 builds", "pyproject.toml"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64"]
---

# Poetry

## Overview
Poetry is a Python project and package manager that declares dependencies in `pyproject.toml`, resolves them into a committed `poetry.lock`, manages per-project virtual environments, and builds/publishes packages with the poetry-core backend. It aims to be the single entry point where pip, venv, and twine were previously three separate tools.

## When to use
- You want one tool for Python dependency resolution with a committed lockfile, isolated venvs, and package publishing to PyPI.
- Application and library projects wanting deterministic installs (`poetry install`) and built-in publishing.

## When to avoid
- You need maximum install speed or Rust-accelerated resolution at monorepo scale; uv may fit better.
- Huge monorepos or speed-critical CI where uv's Rust resolver and cache give a better fit.

## Installation and setup
Install Poetry with the official installer script:
```bash
curl -sSL https://install.python-poetry.org | python3 -
poetry --version
```

## Configuration and usage
Modern Poetry project metadata in `pyproject.toml`:
```toml
[build-system]
requires = ["poetry-core"]
build-backend = "poetry.core.masonry.api"

[project]
name = "hello"
version = "0.1.0"
description = "Example project"
dependencies = ["requests"]
```

## Limitations and trade-offs
- Resolution can be slower than uv on large graphs, and plugin behavior varies by version.
- Poetry manages its own venv creation, which can surprise teams mixing it with external environment tooling.
- Integrated project management and deterministic locks versus slower resolution and its own plugin/config conventions.

## Security and trust
- Commit `poetry.lock` and install with `poetry install` in CI so resolution is auditable.
- Review lockfile diffs on `poetry update`; pin Poetry itself per project/CI image.

## Version notes
- Poetry follows semver-ish trains; exact latest stable minor was not recorded (see unknowns).
- Upgrade Poetry and poetry-core together and re-lock after major bumps to catch constraint changes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The python-poetry/poetry repository LICENSE states Poetry is distributed under the MIT License. | github.com/python-poetry/poetry/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official Poetry documentation describes dependency management, packaging, and publishing for Python projects via pyproject.toml. | python-poetry.org/docs/ | 2026-12-11 |

**Unknowns:** The exact latest stable Poetry minor release was not recorded; check python-poetry.org changelog before pinning.
