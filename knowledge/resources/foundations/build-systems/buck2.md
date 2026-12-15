---
schema_version: "2.0.0"
id: "tech:buck2"
record_revision: 2
kind: "runtime_toolchain"
name: "Buck2"
aliases: []
summary: "Large-scale build system from Meta using Starlark target graphs for fast, hermetic, cached builds of polyglot monorepos at very large scale."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source", "monorepo", "ci-cd", "cross-platform", "cli-first"]
maintainer: {"name": "Meta", "type": "company", "url": "https://www.meta.com"}
external_ids: {"github_repo": "facebook/buck2"}
links:
  official_site: "https://buck2.build"
  documentation: "https://buck2.build/docs/"
  repository: "https://github.com/facebook/buck2"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "Apache-2.0", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "Apache-2.0 licensed open-source build system.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Starlark"]
software_status:
  state: "active"
  replaced_by: null
  note: "Open-source successor to Buck1; cells, Starlark BUCK/TARGETS files, and Rust implementation."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "calver", "latest_stable": "2026-12-01", "lts": null, "tracked_majors": [{"major": "2026", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You run a very large polyglot monorepo and need hermetic, remotely cacheable builds of C++/Rust/Java/Python targets with a precise action graph."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You build a single small project where CMake/Meson/Cargo suffice and Buck2's cell/prelude setup is pure overhead."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Hermetic scale and caching versus substantial setup (cells, preludes, toolchains) before the first target builds."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:bazel", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Buck2 and Bazel both offer hermetic Starlark-based monorepo builds with remote caching at large scale.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:rust", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Buck2 builds Rust targets as first-class citizens in Meta-scale polyglot monorepos.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:cmake"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Buck2 and CMake both build software projects; Buck2 targets hermetic large-scale monorepo builds while CMake generates native build systems."
    status: "conditional"
    evidence_ids: ["ev-002"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Buck2 executes Starlark and toolchain actions from your repo; pin toolchains/materialisations and treat remote-cache contents as trusted build inputs."}
evidence:
  - {"id": "ev-001", "claim": "The facebook/buck2 repository LICENSE states Buck2 is distributed under the Apache License 2.0.", "source_url": "https://github.com/facebook/buck2/blob/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Buck2 documentation describes Buck2 as a large-scale build system using Starlark for hermetic, cacheable monorepo builds.", "source_url": "https://buck2.build/docs/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 2026-12-01 confirmed via Newest date tag (2026-12-01) in official meta/buck2 repo (biweekly date tags; releases/latest returns no non-prerelease GitHub Release). (accessed 2026-12-12).", "source_url": "https://github.com/meta/buck2/tree/2026-12-01", "source_tier": "tier1_official_primary", "version_scope": "2026-12-01", "observed_at": "2026-12-12"}
unknowns:
  - "The exact latest Buck2 release (date-based) was not recorded; check facebook/buck2 GitHub releases before pinning a binary version."
spec:
  role: "task_runner"
  target_languages: ["C++", "Rust", "Python", "Java", "Go"]
  install_methods: ["prebuilt_binaries", "homebrew", "build_from_source"]
  supported_specs: ["Starlark BUCK/TARGETS", "Buck2 cells and prelude"]
  native_targets: ["linux-x64", "linux-arm64", "darwin-arm64", "windows-x64"]
---

# Buck2

## Overview
Buck2 is Meta's open-source large-scale build system, succeeding Buck1. Projects declare targets in Starlark `BUCK`/`TARGETS` files organised into cells, and Buck2 builds a precise, hermetic action graph that supports content-addressed caching and remote execution. It is designed for monorepos with millions of targets across C++, Rust, Java, Python, and Go.

## When to use
- You run a very large polyglot monorepo and need hermetic, remotely cacheable builds of C++/Rust/Java/Python targets with a precise action graph.
- Meta-scale monorepos, multi-language platforms teams, and hermetic CI with remote caches.

## When to avoid
- You build a single small project where CMake/Meson/Cargo suffice and Buck2's cell/prelude setup is pure overhead.
- Small/single-package builds where a conventional build system configures in minutes.

## Installation and setup
Install the Buck2 binary (Homebrew on macOS; release binaries on Linux):
```bash
brew install buck2
buck2 --help
```

## Configuration and usage
Build and test targets in a Buck2 project:
```bash
buck2 build //app:hello
buck2 test //app:test
```

## Limitations and trade-offs
- Cells, prelude, and toolchain configuration are a serious upfront investment before first builds.
- Debugging hermetic action failures requires understanding Buck2's materialisation and caching model.
- Hermetic scale and caching versus substantial setup (cells, preludes, toolchains) before the first target builds.

## Security and trust
- Starlark files and toolchains in the repo execute locally; review changes like code in a privileged build system.
- Pin the Buck2 binary in CI and verify remote-cache provenance the way you would a build artifact store.

## Version notes
- Buck2 uses date-based releases; the exact latest release was not recorded (see unknowns).
- Pin a Buck2 release per repo and upgrade deliberately: prelude and Starlark APIs evolve between releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The facebook/buck2 repository LICENSE states Buck2 is distributed under the Apache License 2.0. | github.com/facebook/buck2/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official Buck2 documentation describes Buck2 as a large-scale build system using Starlark for hermetic, cacheable monorepo builds. | buck2.build/docs/ | 2026-12-11 |

**Unknowns:** The exact latest Buck2 release (date-based) was not recorded; check facebook/buck2 GitHub releases before pinning a binary version.
