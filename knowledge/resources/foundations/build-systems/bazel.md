---
schema_version: "2.0.0"
id: "tech:bazel"
record_revision: 1
kind: "developer_tool"
name: "Bazel"
aliases: ["bazelbuild", "Bazel build system"]
summary: "Apache-2.0 reproducible build system from Google that builds and tests multi-language monorepos using hermetic, cached, content-addressed actions."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source", "monorepo", "caching", "cli-first"]
maintainer:
  name: "Google (Bazel Contributors)"
  type: "company"
  url: "https://bazel.build"
external_ids:
  github_repo: "bazelbuild/bazel"
  context7_id: "/bazelbuild/bazel"
links:
  official_site: "https://bazel.build"
  documentation: "https://bazel.build/docs"
  repository: "https://github.com/bazelbuild/bazel"
  changelog: "https://github.com/bazelbuild/bazel/releases"
  security_advisories: "https://github.com/bazelbuild/bazel/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source build system; optional remote execution/caching services can be self-hosted or bought from cloud vendors."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Starlark", "C++", "Java", "Go", "Python", "Rust"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained at Google and by the open-source community; 9.3.3 verified on 2026-12-11 via GitHub releases."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "9.3.3"
  lts: null
  tracked_majors:
    - major: "9"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You build a polyglot monorepo and need hermetic, reproducible, remotely-cacheable builds/tests with a precise dependency graph."
      evidence_ids: ["ev-002"]
    - statement: "CI time is dominated by rebuilding unchanged targets and you can invest in BUILD files, toolchains, and a remote cache."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You have a small single-language project where npm/make/Cargo native tooling already gives fast incremental builds."
      evidence_ids: ["ev-002"]
    - statement: "Your team cannot staff Bazel ownership (rulesets, toolchains, cache infrastructure) as a long-lived investment."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Hermetic correctness and cache hit rates scale to huge monorepos, at the cost of steep Starlark/ruleset learning curve and upfront migration."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:vite"
    relation: "alternative_to"
    source_version_range: ">=9.0"
    target_version_range: ">=6.0"
    conditions: "Both build frontends, but Bazel targets hermetic multi-language monorepos while Vite targets JS/TS app dev-server-plus-bundle workflows."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: ">=9.0"
    target_version_range: null
    conditions: "Bazel rules produce OCI images (rules_oci) for deployment, complementing container runtimes."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Bazel builds Python targets with dedicated Python rules for applications, libraries, and tests."
    status: "verified"
    evidence_ids: ["ev-004"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "outbound_network", "process_execution"]
  trust_notes: "BUILD files and rulesets execute Starlark plus toolchains at build time; vendor/pin external repositories with integrity hashes and audit ruleset updates like dependencies."
evidence:
  - id: "ev-001"
    claim: "Bazel 9.3.3 is published on GitHub under Apache-2.0."
    source_url: "https://github.com/bazelbuild/bazel/releases/tag/9.3.3"
    source_tier: "tier1_official_primary"
    version_scope: "9.3.3"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Bazel documentation covers hermetic builds, BUILD/WORKSPACE/bzlmod, caching and remote execution, and multi-language rulesets."
    source_url: "https://bazel.build/docs"
    source_tier: "tier1_official_primary"
    version_scope: "9.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official changelog or releases page for Bazel lists versioned releases and changes."
    source_url: "https://github.com/bazelbuild/bazel/releases"
    source_tier: "tier1_official_primary"
    version_scope: "9.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official site for Bazel describes the product, its features, and intended use."
    source_url: "https://bazel.build"
    source_tier: "tier1_official_primary"
    version_scope: "9.x"
    observed_at: "2026-12-11"
unknowns:
  - "9.4.0rc1 and 11.0.0-pre prerelease trains exist in the release feed; 9.3.3 is the latest stable treated here."
spec:
  interface: "cli"
  install_methods: ["binary_release", "homebrew", "chocolatey", "bazelisk"]
  primary_workflows: ["monorepo_builds", "hermetic_tests", "remote_caching", "oci_image_builds"]
  config_files: ["MODULE.bazel", "BUILD.bazel", ".bazelrc"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Bazel

## Overview
Bazel is Google's Apache-2.0 build system for hermetic, reproducible builds across languages. Targets are declared in Starlark `BUILD` files with explicit dependencies; Bazel computes a content-addressed action graph, executes only missing actions locally or remotely, and shares results through disk/remote caches. External dependencies are pinned (bzlmod `MODULE.bazel`) including toolchain downloads, so a build on a laptop, in CI, and on a remote-execution fleet produces identical outputs. It powers some of the largest monorepos in the industry and remains the reference choice when build correctness at scale dominates raw build speed.

## When to use
- Polyglot monorepos (C++/Java/Go/Python/JS) needing one build graph and one test command.
- CI fleets where remote caching/execution removes most rebuild time across branches.
- Regulated/toolchain-sensitive projects needing pinned, hermetic toolchains.

## When to avoid
- Small single-stack apps where the native toolchain (Cargo, npm/Vite, go build) is already fast.
- Teams without capacity to own rulesets, migrations between Bazel majors, and cache operations.

## Installation and setup
Install the pinned Bazel 9.3.3 binary (Linux example; use the matching asset/platform from the release):

```bash
curl -L -o /usr/local/bin/bazel https://github.com/bazelbuild/bazel/releases/download/9.3.3/bazel-9.3.3-linux-x86_64
chmod +x /usr/local/bin/bazel
bazel --version
```

Many teams instead install Bazelisk and pin `.bazelversion` to `9.3.3` so every developer/CI uses the identical Bazel release.

## Configuration and usage
Declare the module in `MODULE.bazel` and targets in `BUILD.bazel`:

```python
# MODULE.bazel
module(name = "hello_monorepo", version = "1.0")

# BUILD.bazel
cc_binary(
    name = "hello",
    srcs = ["hello.cc"],
    deps = ["//lib:greet"],
)

cc_test(
    name = "hello_test",
    srcs = ["hello_test.cc"],
    deps = [":hello_lib"],
)
```

Build and test with caching:

```bash
bazel build //...
bazel test //...
bazel build //:hello --remote_cache=https://cache.example.com
```

## Limitations and trade-offs
- Steep learning curve: Starlark, rulesets, toolchains, and bzlmod migrations are specialist knowledge.
- Cold builds download pinned toolchains and can be slow until caches warm.
- JS/TS ergonomics trail Vite/esbuild for pure frontend apps; most teams adopt Bazel for the whole repo, not one package.

## Security and trust
- Pin every external repository/module with integrity hashes; rulesets execute code during builds.
- Treat remote-cache endpoints as trusted infrastructure (cache poisoning = build compromise); use TLS + authentication.
- Audit `.bazelrc` changes (especially `--action_env`, `--experimental_repository_cache_hardlinks` style flags) in code review.

## Version notes
- `9.3.3` is the latest verified stable release as of 2026-12-11 (GitHub `releases/latest`, Apache-2.0).
- Prerelease trains (`9.4.0rc1`, `11.0.0-pre.*`) appear in the feed first; production fleets should pin a stable release via `.bazelversion` or Bazelisk.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `9.3.3` and `Apache-2.0` license | GitHub release + license | 2026-12-11 |
| `ev-002` | Hermetic builds, bzlmod, caching/remote execution | bazel.build/docs | 2026-12-11 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Only 9.3.3 is treated as latest stable; rc/pre trains are tracked separately.
