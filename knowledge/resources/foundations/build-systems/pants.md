---
schema_version: "2.0.0"
id: "tech:pants"
record_revision: 2
kind: "runtime_toolchain"
name: "Pants"
aliases: []
summary: "Scalable build system for Python monorepos providing hermetic, cached, tailored builds, tests, linting, and packaging across many packages."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source", "python", "monorepo", "ci-cd", "cli-first"]
maintainer: {"name": "Pantsbuild Community", "type": "community", "url": "https://www.pantsbuild.org"}
external_ids: {"github_repo": "pantsbuild/pants"}
links:
  official_site: "https://www.pantsbuild.org"
  documentation: "https://www.pantsbuild.org/stable/docs/welcome"
  repository: "https://github.com/pantsbuild/pants"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "Apache-2.0", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "Apache-2.0 licensed open-source build system.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Bootstrapped per-repo via a pinned `./pants` launcher; backends provide Python tooling goals."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "semver", "latest_stable": "2.32.2", "lts": null, "tracked_majors": [{"major": "2", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You maintain a Python monorepo with many packages and want tailored, hermetic, cached test/lint/package goals without custom shell glue."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You have a single Python package where Poetry/uv/pip plus pytest already cover build, test, and publish without a build daemon."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Monorepo-scale correctness and caching versus backend configuration complexity and a Python-only scope."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:bazel", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Pants and Bazel both provide hermetic cached monorepo builds; Pants specialises in Python developer experience.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:python", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Pants builds, tests, lints, and packages Python programs and libraries from monorepo targets.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:uv"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Pants and uv both manage Python projects; Pants focuses on monorepo builds and tests while uv focuses on package and environment management."
    status: "conditional"
    evidence_ids: ["ev-002"]
security: {"execution_model": "local_code", "osv_ecosystem": "PyPI", "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Python backends and third-party plugins execute with repo privileges; pin pants_version and review backend_packages before running."}
evidence:
  - {"id": "ev-001", "claim": "The pantsbuild/pants repository LICENSE states Pants is distributed under the Apache License 2.0.", "source_url": "https://github.com/pantsbuild/pants/blob/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Pants documentation describes Pants as a scalable build system for Python monorepos with tailored, hermetic builds and tests.", "source_url": "https://www.pantsbuild.org/stable/docs/welcome", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 2.32.2 confirmed via GitHub releases/latest redirects to tag release_2.32.2 in official pantsbuild/pants repo. (accessed 2026-12-12).", "source_url": "https://github.com/pantsbuild/pants/releases/tag/release_2.32.2", "source_tier": "tier1_official_primary", "version_scope": "2.32.2", "observed_at": "2026-12-12"}
unknowns:
  - "The exact latest stable Pants release minor was not recorded; check pantsbuild.org releases before pinning pants_version."
spec:
  role: "task_runner"
  target_languages: ["Python"]
  install_methods: ["scie_bootstrap", "pipx"]
  supported_specs: ["BUILD files", "pants.toml", "Pants backends"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64"]
---

# Pants

## Overview
Pants is a build system purpose-built for Python monorepos. It reads `pants.toml` and per-directory `BUILD` files, automatically tailors targets via `pants tailor`, and runs goals such as `test`, `lint`, `check`, and `package` hermetically with caching. Backends integrate tools like pytest, MyPy, Ruff, and Pex-based packaging so large multi-package Python repos avoid fragile shell scripts.

## When to use
- You maintain a Python monorepo with many packages and want tailored, hermetic, cached test/lint/package goals without custom shell glue.
- Large Python monorepos with many deployable services sharing libraries.

## When to avoid
- You have a single Python package where Poetry/uv/pip plus pytest already cover build, test, and publish without a build daemon.
- Single-package Python projects and polyglot repos needing non-Python build backends.

## Installation and setup
Install the Pants launcher with the official script, then run `./pants --version` in your repo:
```bash
curl --proto '=https' --tlsv1.2 -sSfL https://static.pantsbuild.org/setup/get-pants.sh | bash
```

## Configuration and usage
Tailor targets and run tests for a package:
```bash
./pants tailor
./pants test //hello/world:tests
```

## Limitations and trade-offs
- Backend and daemon configuration is a real investment; small repos rarely recoup it.
- Python-centric scope: non-Python languages need sibling build systems or custom backends.
- Monorepo-scale correctness and caching versus backend configuration complexity and a Python-only scope.

## Security and trust
- Pin `pants_version` in `pants.toml` and review `backend_packages`: backends run arbitrary Python with repo access.
- Run Pants in CI with the same pinned launcher so local and CI goals cannot drift silently.

## Version notes
- Pants follows semver on 2.x releases; the exact latest stable minor was not recorded (see unknowns).
- Upgrade `pants_version` deliberately with `./pants` bootstrap updates and full test runs per bump.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The pantsbuild/pants repository LICENSE states Pants is distributed under the Apache License 2.0. | github.com/pantsbuild/pants/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official Pants documentation describes Pants as a scalable build system for Python monorepos with tailored, hermetic builds and tests. | www.pantsbuild.org/stable/docs/welcome | 2026-12-11 |

**Unknowns:** The exact latest stable Pants release minor was not recorded; check pantsbuild.org releases before pinning pants_version.
