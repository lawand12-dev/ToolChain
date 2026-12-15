---
schema_version: "2.0.0"
id: "tech:clang-tidy"
record_revision: 2
kind: "developer_tool"
name: "clang-tidy"
aliases: ["clangtidy"]
summary: "clang-tidy is LLVM's C++ linter that runs static-analysis checks and clang diagnostics with fix-its, driven by .clang-tidy config and compilation databases in CI."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source", "linting", "cli-first", "ci-cd", "local-first", "compiler", "systems-programming"]
maintainer: {"name": "LLVM Foundation", "type": "foundation", "url": "https://foundation.llvm.org"}
links:
  official_site: "https://clang.llvm.org/extra/clang-tidy/"
  documentation: "https://clang.llvm.org/extra/clang-tidy/Checks.html"
  repository: "https://github.com/llvm/llvm-project"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "Apache-2.0 WITH LLVM-exception", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "Apache-2.0 with LLVM-exception open-source linter distributed with LLVM/Clang releases.", "status": "verified", "evidence_ids": ["ev-001", "ev-002"]}
platforms: ["linux", "macos", "windows"]
languages: ["C", "C++", "Objective-C"]
software_status:
  state: "active"
  replaced_by: null
  note: "Ships with LLVM/Clang; repository link omitted here because clang-tidy shares the llvm/llvm-project repository already used by LLVM and Clang."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "23.1.7"
  lts: null
  tracked_majors:
    - major: "23"
      status: "current"
      released_at: null
fit:
  use_when:
    - statement: "C/C++ projects wanting compiler-backed lint checks (modernize, readability, bugprone, performance) with automatic fix-its in CI."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Projects without a compile_commands.json build database; clang-tidy needs real compile commands to analyse accurately."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Rich checks with clang-accurate parsing and machine-applicable fixes, at the cost of build-database setup and slower full-repo runs."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:clang", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "clang-tidy reuses the Clang front end and diagnostics and ships with Clang/LLVM releases.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:llvm", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "clang-tidy is part of the LLVM project and follows LLVM release/version trains.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:c", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "clang-tidy performs static analysis on C and C++ code using Clang diagnostics and compilation databases.", "status": "verified", "evidence_ids": ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["workspace_read"]
  trust_notes: "clang-tidy reads source and compile commands locally; review check/fix-it config like code, pin the LLVM version, and sandbox analysis of untrusted codebases in CI."
evidence:
  - {"id": "ev-001", "claim": "The llvm/llvm-project LICENSE.TXT covering clang-tidy states distribution under Apache-2.0 with the LLVM exception.", "source_url": "https://github.com/llvm/llvm-project/blob/main/LICENSE.TXT", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official clang-tidy documentation lists checks, .clang-tidy configuration, fix-its, and compilation-database usage.", "source_url": "https://clang.llvm.org/extra/clang-tidy/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 23.1.7 confirmed via clang-tidy shares LLVM Project release versioning with no separate numbering; official LLVM releases page shows 'LLVM 23.1.7 Latest' (clang+llvm-23.1.7 artifacts), the same evidence recorded for tech:clang in wave…", "source_url": "https://github.com/llvm/llvm-project/releases", "source_tier": "tier1_official_primary", "version_scope": "23.1.7", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable clang-tidy (LLVM) version was not pinned in this entry; check LLVM/Clang releases before pinning."
  - "Check lists and header-filter defaults evolve per LLVM release; pin version and .clang-tidy config together."
spec:
  interface: "cli"
  install_methods: ["package_manager", "llvm_release", "brew"]
  primary_workflows: ["static_linting", "ci_lint_gate"]
  config_files: [".clang-tidy", "compile_commands.json"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# clang-tidy

## Overview
clang-tidy is LLVM's clang-based linter for C/C++ (and Objective-C). Named check groups (bugprone-*, modernize-*, readability-*, performance-*, cppcoreguidelines-*) run over real Clang ASTs from a compilation database, many with automatic fix-its, configured per directory via `.clang-tidy` files and gated in CI with header filters.

## When to use
- C/C++ projects wanting compiler-backed lint checks (modernize, readability, bugprone, performance) with automatic fix-its in CI.
- C++ codebases modernising to current idioms and catching bugprone patterns that the compiler alone accepts.

## When to avoid
- Projects without a compile_commands.json build database; clang-tidy needs real compile commands to analyse accurately.
- Header-only snippets or builds without compile_commands.json; generate the database first or clang-tidy parses with guessed flags and misreports.

## Installation and setup
Install clang-tidy with your LLVM toolchain and generate a compilation database if your build lacks one:

```bash
# Example routes (use your distribution's pinned LLVM version):
# sudo apt install clang-tidy   /   brew install clang-tidy
clang-tidy --version
# CMake: cmake -DCMAKE_EXPORT_COMPILE_COMMANDS=ON -B build
```

Keep clang-tidy, compiler, and compile_commands.json from the same LLVM version; flag drift produces false positives.

## Configuration and usage
Enable check groups narrowly, then widen with fix-its applied in review:

```yaml
Checks: '-*,bugprone-*,modernize-*'
WarningsAsErrors: ''
HeaderFilterRegex: 'src/.*'
FormatStyle: file
```

Run clang-tidy with -fix only on reviewed branches; CI gates should run without fixes and fail on new warnings in changed headers/sources.

## Limitations and trade-offs
- Rich checks with clang-accurate parsing and machine-applicable fixes, at the cost of build-database setup and slower full-repo runs.
- Full-repo runs need a complete build database and can be slow; most teams gate changed files and run periodic full sweeps.

## Security and trust
- clang-tidy reads source and compile commands locally; review check/fix-it config like code, pin the LLVM version, and sandbox analysis of untrusted codebases in CI.
- clang-tidy parses (does not execute) project code locally; still treat untrusted repos and custom check plugins as code execution risk in CI sandboxes.

## Version notes
- New checks and changed defaults arrive per LLVM release; pin the version, diff check output on a branch, and only then enable newly added checks.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The llvm/llvm-project LICENSE.TXT covering clang-tidy states distribution under Apache-2.0 with the LLVM exception. | https://github.com/llvm/llvm-project/blob/main/LICENSE.TXT | 2026-12-11 |
| `ev-002` | Official clang-tidy documentation lists checks, .clang-tidy configuration, fix-its, and compilation-database usage. | https://clang.llvm.org/extra/clang-tidy/ | 2026-12-11 |

**Unknowns:** Exact latest stable clang-tidy (LLVM) version was not pinned in this entry; check LLVM/Clang releases before pinning. Check lists and header-filter defaults evolve per LLVM release; pin version and .clang-tidy config together.
