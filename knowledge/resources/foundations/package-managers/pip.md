---
schema_version: "2.0.0"
id: "tech:pip"
record_revision: 2
kind: "runtime_toolchain"
name: "pip"
aliases: []
summary: "Python package installer that installs and manages software packages from PyPI and other indexes into virtual environments."
primary_category: "foundations"
subcategory: "package-managers"
tags: ["open-source", "python", "package-manager", "cli-first"]
maintainer: {"name": "Python Software Foundation", "type": "foundation", "url": "https://www.python.org/psf/"}
external_ids:
  github_repo: "pypa/pip"
links:
  official_site: "https://pip.pypa.io"
  documentation: "https://pip.pypa.io/en/stable/"
  repository: "https://github.com/pypa/pip"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT-licensed open-source installer.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Ships with CPython via ensurepip; official installer for PyPI packages."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "calver", "latest_stable": "26.3.1", "lts": null, "tracked_majors": [{"major": "26", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You install Python packages from PyPI into a project virtual environment for applications, scripts, and CI jobs."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a full project/environment manager (lockfiles, Python-version management): consider uv or Poetry."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Universal, bundled with Python versus no committed lockfile by default, so environments drift without requirements discipline."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:python", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "pip is CPython's standard package installer, bootstrapped by ensurepip and driven as `python -m pip`.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:uv", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "uv provides a faster, lockfile-based superset workflow as an alternative to pip for Python projects.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:poetry"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "pip installs packages from indexes, while Poetry adds project scaffolding, dependency resolution, and publishing around package installation."
    status: "conditional"
    evidence_ids: ["ev-002"]
security: {"execution_model": "local_code", "osv_ecosystem": "PyPI", "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Install only into virtual environments; verify hashes/requirements pinning in production images and audit with pip-audit."}
evidence:
  - {"id": "ev-001", "claim": "The pypa/pip repository LICENSE.txt states pip is distributed under the MIT License.", "source_url": "https://github.com/pypa/pip/blob/main/LICENSE.txt", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official pip documentation describes pip as Python's package installer for packages from PyPI and other indexes.", "source_url": "https://pip.pypa.io/en/stable/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 26.3.1 confirmed via PyPI JSON API: pip info.version = 26.3.1. (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/pip/json", "source_tier": "tier1_official_primary", "version_scope": "26.3.1", "observed_at": "2026-12-12"}
unknowns:
  - "pip releases follow a calendar-influenced versioning cadence; exact latest stable minor was not recorded."
spec:
  role: "package_manager"
  target_languages: ["Python"]
  install_methods: ["ensurepip (bundled with Python)", "python -m ensurepip"]
  lockfile_formats: []
  supported_specs: ["PyPI simple API", "wheel files", "PEP 517 builds"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64"]
---

# pip

## Overview
pip is Python's standard installer: it resolves and installs packages from PyPI (or other indexes) as wheels or source distributions built via PEP 517. It ships with CPython through `ensurepip` and is almost always run inside a virtual environment managed separately (venv/uv). pip deliberately has no native lockfile, which tools like uv and Poetry add around it.

## When to use
- You install Python packages from PyPI into a project virtual environment for applications, scripts, and CI jobs.
- Installing application dependencies into venvs, CI bootstrap, and consuming wheels from PyPI.

## When to avoid
- You need a full project/environment manager (lockfiles, Python-version management): consider uv or Poetry.
- Reproducible multi-machine environment specs without pinning; use a lockfile tool (uv/Poetry) or hash-pinned requirements.

## Installation and setup
Bootstrap or repair pip inside your Python installation:
```bash
python3 -m ensurepip --upgrade
python3 -m pip --version
```

## Configuration and usage
Create an isolated environment and install a package:
```bash
python3 -m venv .venv
source .venv/bin/activate
pip install requests
```

## Limitations and trade-offs
- Without a lockfile, two installs of the same requirements can resolve differently over time.
- System-wide pip installs on externally-managed distributions (PEP 668) are blocked by design.
- Universal, bundled with Python versus no committed lockfile by default, so environments drift without requirements discipline.

## Security and trust
- Never install into the system Python; always use a venv and pin/hash requirements for production.
- Scan environments with `pip-audit` and only install from trusted indexes.

## Version notes
- pip follows a calendar-influenced release cadence bundled with new CPython releases; exact latest minor was not recorded (see unknowns).
- Upgrade pip inside fresh venvs rather than fighting externally-managed system installations.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The pypa/pip repository LICENSE.txt states pip is distributed under the MIT License. | github.com/pypa/pip/blob/main/LICENSE.txt | 2026-12-11 |
| `ev-002` | Official pip documentation describes pip as Python's package installer for packages from PyPI and other indexes. | pip.pypa.io/en/stable/ | 2026-12-11 |

**Unknowns:** pip releases follow a calendar-influenced versioning cadence; exact latest stable minor was not recorded.
