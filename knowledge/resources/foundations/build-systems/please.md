---
schema_version: "2.0.0"
id: "tech:please"
record_revision: 2
kind: "runtime_toolchain"
name: "Please"
aliases: []
summary: "High-performance build system defining targets in readable build files with cross-language rules, incremental builds, and remote caching support."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["cli-first", "ci-cd", "monorepo", "open-source", "cross-platform"]
maintainer: {"name": "Thought Machine", "type": "company", "url": "https://www.thought-machine.com/"}
external_ids: {"github_repo": "thought-machine/please"}
links:
  official_site: "https://please.build/"
  documentation: "https://please.build/quickstart.html"
  repository: "https://github.com/thought-machine/please"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "Apache-2.0", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "Apache-2.0 licensed open-source build system.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Go", "Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Please is developed by Thought Machine and open-source users for large monorepo builds."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"17.37.0","lts":null,"tracked_majors":[{"major":"14","status":"eol","released_at":"2019-09-19"},{"major":"15","status":"eol","released_at":"2020-07-28","snapshot_path":"knowledge/versions/tech-please/15.md","migration_url":"https://api.github.com/repos/thought-machine/please/releases?per_page=100&page=1"},{"major":"16","status":"unknown","released_at":"2021-04-21"},{"major":"17","status":"current","released_at":"2023-05-25"}]}
fit:
  use_when:
    - statement: "You build a large monorepo and want readable build files, fast incremental builds, and cross-language rules without Bazel complexity."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need the largest vendor ecosystem and every Bazel rule ever written; Bazel fits better there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Readable fast monorepo builds versus a smaller rule ecosystem than Bazel and a niche community."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:bazel", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Bazel is the hermetic cross-language build system with the biggest ecosystem; Please trades some hermeticity for readable build files and speed.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:make", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "GNU Make runs timestamped Makefile recipes; Please resolves a declarative target graph with caching.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:ninja", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Please is a build system alternative to Ninja for expressing build rules with parallel execution.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Build rules execute local commands and may fetch tools; review BUILD files and rules from untrusted repos before building."}
evidence:
  - {"id": "ev-001", "claim": "The thought-machine/please repository LICENSE states Please is distributed under the Apache License 2.0.", "source_url": "https://github.com/thought-machine/please", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Please presents itself as a high-performance build system with readable build files for scalable, cross-language builds.", "source_url": "https://please.build/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 17.37.0 confirmed via GitHub releases/latest redirects to tag v17.37.0 in official thought-machine/please repo. (accessed 2026-12-12).", "source_url": "https://github.com/thought-machine/please/releases/tag/v17.37.0", "source_tier": "tier1_official_primary", "version_scope": "17.37.0", "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Official thought-machine/please releases page publishes the 17.x release history used for tracked majors.'
    source_url: https://github.com/thought-machine/please/releases
    source_tier: tier1_official_primary
    version_scope: 17.x
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Official thought-machine/please releases page lists 17.x releases with their publication dates.'
    source_url: https://github.com/thought-machine/please/releases
    source_tier: tier1_official_primary
    version_scope: 17.x
    observed_at: '2026-12-15'
unknowns:
  - "The exact latest stable Please release was not recorded; check please.build before pinning a toolchain."
  - "Which Please rules your monorepo languages need was not recorded."
spec:
  role: "task_runner"
  target_languages: ["Go", "Python", "C++"]
  install_methods: ["binary_download", "package_manager"]
  supported_specs: ["BUILD files", "Please rules (.plzconfig)"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64"]
---

# Please

## Overview
Please (often invoked as `plz`) is a build system for large monorepos: targets are declared in readable `BUILD` files using Python-like syntax, rules cover languages from Go to Python to C++, and the engine builds only changed targets with support for remote caching and execution. It was built at Thought Machine as a simpler, faster alternative to Bazel for teams that still want a proper target graph instead of Makefiles.

## When to use
- You build a large monorepo and want readable build files, fast incremental builds, and cross-language rules without Bazel complexity.
- Monorepo builds needing a declarative target graph, readable build files, and incremental speed.

## When to avoid
- You need the largest vendor ecosystem and every Bazel rule ever written; Bazel fits better there.
- Small single-language builds where make, npm scripts, or go build are proportionate, or teams needing every Bazel rule.

## Installation and setup
Install the `plz` binary from the official release, then verify it:
```bash
curl -s https://please.build/install.sh | bash
plz --version
```

## Configuration and usage
Declare a target in a `BUILD` file (`app/BUILD`):
```python
python_binary(
    name = "hello",
    main = "main.py",
    deps = ["//lib:greet"],
)

sh_test(
    name = "hello_test",
    src = "hello_test.sh",
    data = [":hello"],
)
```

## Limitations and trade-offs
- The rule ecosystem is far smaller than Bazel's; exotic languages may need custom rules written in-repo.
- Please is not fully hermetic by default, so undeclared inputs can leak between builds if rules are sloppy.
- Readable fast monorepo builds versus a smaller rule ecosystem than Bazel and a niche community.

## Security and trust
- Rules run commands on your machine and may download toolchains; audit BUILD files and custom rules before building.
- Pin the Please version and remote-cache credentials per project; never point caches at untrusted endpoints.

## Version notes
- Please ships frequent point releases; exact latest release was not recorded.
- Upgrade Please together with your rules repo, since rule APIs evolve between releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The thought-machine/please repository LICENSE states Please is distributed under the Apache License 2.0. | github.com/thought-machine/please | 2026-12-11 |
| `ev-002` | Please presents itself as a high-performance build system with readable build files for scalable, cross-language builds. | please.build/ | 2026-12-11 |

**Unknowns:** The exact latest stable Please release was not recorded; check please.build before pinning a toolchain. Which Please rules your monorepo languages need was not recorded.
