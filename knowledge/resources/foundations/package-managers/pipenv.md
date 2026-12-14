---
schema_version: "2.0.0"
id: "tech:pipenv"
record_revision: 1
kind: "runtime_toolchain"
name: "Pipenv"
aliases: []
summary: "Python dependency tool combining pip and virtualenv workflows with Pipfile manifests and Pipfile.lock reproducible resolution for applications."
primary_category: "foundations"
subcategory: "package-managers"
tags: ["open-source", "python", "package-manager", "cli-first"]
maintainer: {"name": "PyPA", "type": "community", "url": "https://www.pypa.io"}
external_ids: {"github_repo": "pypa/pipenv"}
links:
  official_site: "https://pipenv.pypa.io/"
  documentation: "https://pipenv.pypa.io/en/latest/"
  repository: "https://github.com/pypa/pipenv"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT-licensed open-source tool (PyPA).", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Creates venv per project, writes Pipfile + Pipfile.lock, and runs commands inside the environment."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-11", "review_interval_days": 180}
versions: {"scheme":"semver","latest_stable":"2026.12.6","lts":null,"tracked_majors":[{"major":"2018","status":"eol","released_at":"2018-06-25"},{"major":"2020","status":"eol","released_at":"2020-05-28","snapshot_path":"knowledge/versions/tech-pipenv/2020.md","migration_url":"https://api.github.com/repos/pypa/pipenv/releases?per_page=100&page=1"},{"major":"2021","status":"eol","released_at":"2021-05-29","snapshot_path":"knowledge/versions/tech-pipenv/2021.md","migration_url":"https://api.github.com/repos/pypa/pipenv/releases?per_page=100&page=1"},{"major":"2022","status":"eol","released_at":"2022-01-08","snapshot_path":"knowledge/versions/tech-pipenv/2022.md","migration_url":"https://api.github.com/repos/pypa/pipenv/releases?per_page=100&page=1"},{"major":"2023","status":"unknown","released_at":"2023-02-04"},{"major":"2024","status":"unknown","released_at":"2024-06-07"},{"major":"2025","status":"unknown","released_at":"2025-04-24"},{"major":"2026","status":"current","released_at":"2025-12-10"}]}
fit:
  use_when:
    - statement: "You deploy a Python application and want Pipfile/Pipfile.lock reproducibility with per-project venvs without hand-managing virtualenv activation."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You publish libraries or need modern fast resolution/speed where uv or Poetry are better fits, or you manage monorepos."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Familiar pip+venv ergonomics with lockfiles versus resolution speed and ecosystem momentum now favouring uv/Poetry."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:pip", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Pipenv wraps pip and virtualenv, adding Pipfile manifests and lockfiles pip alone lacks.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:poetry", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Poetry unifies dependency management and publishing; Pipenv focuses on application environments with Pipfile.lock.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:uv", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "uv provides much faster Python package/environment management covering Pipenv's application workflow.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": "PyPI", "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Pipenv installs run package code into project venvs like pip; commit Pipfile.lock and install with --deploy in production/CI."}
evidence:
  - {"id": "ev-001", "claim": "The pypa/pipenv repository LICENSE states Pipenv is distributed under the MIT License.", "source_url": "https://github.com/pypa/pipenv/blob/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Pipenv documentation describes Pipenv as a tool combining pip and virtualenv with Pipfile-based dependency management.", "source_url": "https://pipenv.pypa.io/en/latest/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 2026.12.6 confirmed via GitHub releases/latest redirects to tag v2026.12.6 in official pypa/pipenv repo. (accessed 2026-12-12).", "source_url": "https://github.com/pypa/pipenv/releases/tag/v2026.12.6", "source_tier": "tier1_official_primary", "version_scope": "2026.12.6", "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:pipenv: versions.tracked_majors (source: https://github.com/pypa/pipenv/releases).'
    source_url: https://github.com/pypa/pipenv/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/pypa/pipenv/releases?per_page=100&page=1). github releases pypa/pipenv: major 2018 last tag v2018.11.26 published 2018-11-26; major 2020 first…'
    source_url: https://api.github.com/repos/pypa/pipenv/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "The exact latest stable Pipenv release minor was not recorded; check pypi.org/project/pipenv before pinning a version."
spec:
  role: "package_manager"
  target_languages: ["Python"]
  install_methods: ["pip", "pipx"]
  lockfile_formats: ["Pipfile.lock"]
  supported_specs: ["Pipfile manifest", "PyPI index"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64"]
---

# Pipenv

## Overview
Pipenv is a PyPA-maintained dependency tool for Python applications. It automatically creates and manages a per-project virtual environment, records direct dependencies in a human-readable `Pipfile`, and resolves exact versions and hashes into `Pipfile.lock`. Commands run via `pipenv run`, and production installs use `pipenv sync --deploy` to reproduce the locked environment.

## When to use
- You deploy a Python application and want Pipfile/Pipfile.lock reproducibility with per-project venvs without hand-managing virtualenv activation.
- Single deployable Python apps wanting lockfiles without adopting Poetry/uv project publishing.

## When to avoid
- You publish libraries or need modern fast resolution/speed where uv or Poetry are better fits, or you manage monorepos.
- Library publishing, monorepos, and teams standardising on uv workspaces/tooling.

## Installation and setup
Install Pipenv with pip (or pipx):
```bash
pip install pipenv
pipenv --version
```

## Configuration and usage
A minimal `Pipfile`, then `pipenv install` / `pipenv sync`:
```toml
[[source]]
url = "https://pypi.org/simple"
verify_ssl = true
name = "pypi"

[packages]
requests = "*"

[requires]
python_version = "3.12"
```

## Limitations and trade-offs
- Resolution can be slow on large dependency graphs compared with uv.
- Mindshare and new features have shifted to Poetry/uv for many teams, leaving Pipenv in maintenance-style adoption.
- Familiar pip+venv ergonomics with lockfiles versus resolution speed and ecosystem momentum now favouring uv/Poetry.

## Security and trust
- Commit `Pipfile.lock` and use `pipenv sync --deploy` in CI/production so installs match the audited lockfile.
- Package installs execute code in the venv; review new dependencies and enable hash checking via the lockfile.

## Version notes
- Pipenv follows semver; the exact latest stable minor was not recorded (see unknowns).
- Regenerate `Pipfile.lock` deliberately with `pipenv lock` and review diffs before committing upgrades.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The pypa/pipenv repository LICENSE states Pipenv is distributed under the MIT License. | github.com/pypa/pipenv/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official Pipenv documentation describes Pipenv as a tool combining pip and virtualenv with Pipfile-based dependency management. | pipenv.pypa.io/en/latest/ | 2026-12-11 |

**Unknowns:** The exact latest stable Pipenv release minor was not recorded; check pypi.org/project/pipenv before pinning a version.
