---
schema_version: "2.0.0"
id: "tech:doit"
record_revision: 2
kind: "runtime_toolchain"
name: "doit"
aliases: []
summary: "Python task automation tool defining build and workflow tasks in Python files with dependency tracking and shell execution."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["python", "cli-first", "ci-cd", "workflows", "open-source"]
maintainer: {"name": "doit community", "type": "community", "url": "https://pydoit.org/"}
external_ids: {"github_repo": "pydoit/doit"}
links:
  official_site: "https://pydoit.org/"
  documentation: "https://pydoit.org/tutorial.html"
  repository: "https://github.com/pydoit/doit"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT-licensed open-source task automation tool.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "doit continues to release maintenance versions for Python task automation."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme": "semver", "latest_stable": "0.37.0", "lts": null, "tracked_majors": [{"major": "0", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You automate build steps and workflows in Python, preferring task functions in a dodo file over shell Makefiles."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a hermetic, cached, cross-language build graph at monorepo scale; Bazel or Please fits better."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Expressive Python tasks with dependency tracking versus incremental builds without hermetic caching."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:make", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "GNU Make executes Makefile recipes by timestamps; doit defines tasks in Python with up-to-date checks.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:python", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "doit task files are Python modules and its actions commonly run Python callables or shell commands.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {target_id: "tech:just", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "doit and just are both task runners; doit defines tasks in Python while just uses a dedicated command-runner syntax.", status: "conditional", evidence_ids: ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Task actions execute shell and Python with your privileges; review dodo files from untrusted checkouts before running doit."}
evidence:
  - {"id": "ev-001", "claim": "The pydoit/doit repository LICENSE states doit is distributed under the MIT license.", "source_url": "https://github.com/pydoit/doit", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "doit documents itself as a task automation tool using Python to define tasks, dependencies, and actions for build workflows.", "source_url": "https://pydoit.org/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official pydoit/doit release 0.37.0 publishes doit 0.37.0."
    source_url: "https://github.com/pydoit/doit/releases/tag/0.37.0"
    source_tier: "tier1_official_primary"
    version_scope: "0.37.0"
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable doit release was not recorded; check pydoit.org before pinning."
  - "Which Python versions your project's dodo files target was not recorded."
spec:
  role: "task_runner"
  target_languages: ["Python"]
  install_methods: ["pypi"]
  supported_specs: ["dodo.py tasks", "uptodate checks"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64"]
---

# doit

## Overview
doit is a task automation tool for Python projects: tasks are Python functions declared in a `dodo.py` file, each with actions, file dependencies, targets, and up-to-date checks, and `doit` runs only stale tasks in dependency order. It replaces shell Makefiles when the build logic itself is easier to express in Python than in make syntax. Unlike Bazel-style systems it is not hermetic or remotely cached; it is a local incremental runner.

## When to use
- You automate build steps and workflows in Python, preferring task functions in a dodo file over shell Makefiles.
- Python project build steps, test workflows, and release glue expressed as Python tasks.

## When to avoid
- You need a hermetic, cached, cross-language build graph at monorepo scale; Bazel or Please fits better.
- Large hermetic monorepo builds needing remote caching, sandboxing, and cross-language action graphs.

## Installation and setup
Install doit with pip and check the command:
```bash
python -m pip install doit
doit --version
```

## Configuration and usage
Define tasks in `dodo.py`; doit runs stale tasks in dependency order:
```python
def task_hello():
    return {
        "actions": ["python -c 'print(\"Hello from doit\")'"],
        "verbosity": 2,
    }

def task_build():
    return {"actions": ["python -m compileall app"], "targets": ["app/__pycache__"]}
```

## Limitations and trade-offs
- No hermetic sandbox or remote cache: stale checks rely on your declared uptodate expressions being correct.
- At monorepo scale the task graph and parallelism discipline are on you, unlike Bazel or Please.
- Expressive Python tasks with dependency tracking versus incremental builds without hermetic caching.

## Security and trust
- Actions run shell commands as your user; never run doit on an untrusted checkout without reading dodo.py.
- Keep task actions idempotent and declare file dependencies, or stale artifacts will survive silently.

## Version notes
- doit follows semantic releases for Python 3; exact latest release was not recorded.
- Pin the doit version in CI, since task semantics and output formats change between minors.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The pydoit/doit repository LICENSE states doit is distributed under the MIT license. | github.com/pydoit/doit | 2026-12-11 |
| `ev-002` | doit documents itself as a task automation tool using Python to define tasks, dependencies, and actions for build workflows. | pydoit.org/ | 2026-12-11 |

**Unknowns:** The exact latest stable doit release was not recorded; check pydoit.org before pinning. Which Python versions your project's dodo files target was not recorded.
