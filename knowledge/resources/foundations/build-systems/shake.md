---
schema_version: "2.0.0"
id: "tech:shake"
record_revision: 2
kind: "runtime_toolchain"
name: "Shake"
aliases: []
summary: "Haskell build library defining complex build rules with file dependencies, parallelism, and incremental rebuilds written in Haskell."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source", "ci-cd", "cross-platform", "compiler"]
maintainer: {name: "Neil Mitchell", type: "individual", url: "https://shake-build.com/"}
external_ids: {github_repo: "ndmitchell/shake"}
links:
  official_site: "https://shake-build.com/"
  documentation: "https://shakebuild.com/manual"
  repository: "https://github.com/ndmitchell/shake"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source Haskell library.", status: "verified", evidence_ids: ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Haskell"]
software_status:
  state: "active"
  replaced_by: null
  note: "Shake is used by large Haskell build systems such as those inside Facebook and GHC-adjacent tooling."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.19.9", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2014-05-28"}]}
fit:
  use_when:
    - statement: "You write build rules in Haskell and need fine-grained file dependencies, parallelism, and incremental rebuilds."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a language-neutral build system for polyglot repos, or a configuration-file tool; Bazel or Make fit better there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Programmable Haskell build rules with precise dependencies versus Haskell-only build scripts."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:make", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Shake is a programmable alternative to Make whose rules are Haskell code instead of Makefile text.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:haskell", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Shake build scripts and rules are written and executed as Haskell programs.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:cmake", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Shake expresses build rules in Haskell as an alternative to generator-based build systems such as CMake.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Shake rules execute arbitrary Haskell and shell commands; review build scripts before running them on trusted machines."}
evidence:
  - {"id": "ev-001", "claim": "The ndmitchell/shake repository LICENSE states Shake is distributed under the BSD 3-Clause license.", "source_url": "https://github.com/ndmitchell/shake/blob/master/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The Shake website describes Shake as a build system library for expressing build rules in Haskell with parallelism.", "source_url": "https://shake-build.com/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"Official ndmitchell/shake release v0.19.9 confirms latest stable version 0.19.9.","source_url":"https://github.com/ndmitchell/shake/releases/tag/v0.19.9","source_tier":"tier1_official_primary","version_scope":"0.19.9","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official ndmitchell/shake releases page publishes the 0.x release history used for tracked majors.'
    source_url: https://github.com/ndmitchell/shake/releases
    source_tier: tier1_official_primary
    version_scope: 0.x
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable Shake minor was not recorded; check the shake-build site before pinning a release."
  - "Whether your build needs Shake's full parallelism features or a simpler Makefile-style system was not recorded."
spec:
  role: "task_runner"
  target_languages: ["Haskell"]
  install_methods: ["cabal_install", "stack_install"]
  supported_specs: ["Shake build rules", "File dependencies"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64"]
---

# Shake

## Overview
Shake is a Haskell library and build system for defining builds as Haskell programs. Rules declare file dependencies and outputs, and Shake runs them in parallel while rebuilding only what changed, using its own dependency tracking instead of timestamps alone. It underpins large Haskell builds where rule logic is too complex for Makefiles.

## When to use
- You write build rules in Haskell and need fine-grained file dependencies, parallelism, and incremental rebuilds.

## When to avoid
- You need a language-neutral build system for polyglot repos, or a configuration-file tool; Bazel or Make fit better there.

## Installation and setup
Add Shake to a Haskell project with Cabal or Stack, then verify the build script compiles:
```bash
cabal install shake
cabal build
cabal run shake-build
```

## Configuration and usage
A minimal Shake build script producing a greeting file:
```haskell
import Development.Shake
import Development.Shake.FilePath

main :: IO ()
main = shakeArgs shakeOptions $ do
    "hello.txt" *> writeFile' "hello.txt" "Hello from Shake\n"
```

## Limitations and trade-offs
- Build scripts are Haskell programs, so contributors need Haskell to change the build.
- Shake tracks its declared file dependencies; undeclared inputs can cause stale builds.
- Programmable Haskell build rules with precise dependencies versus Haskell-only build scripts.

## Security and trust
- Shake rules execute arbitrary Haskell and shell commands; review build scripts before running them on trusted machines.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- Shake ships semver Haskell package releases; exact latest minor was not recorded.
- Pin Shake with the GHC and Cabal/Stack resolver used to build the project.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The ndmitchell/shake repository LICENSE states Shake is distributed under the BSD 3-Clause license. | github.com/ndmitchell/shake/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | The Shake website describes Shake as a build system library for expressing build rules in Haskell with parallelism. | shake-build.com | 2026-12-11 |

**Unknowns:** The exact latest stable Shake minor was not recorded; check the shake-build site before pinning a release. Whether your build needs Shake's full parallelism features or a simpler Makefile-style system was not recorded.
