---
schema_version: "2.0.0"
id: "tech:clang-format"
record_revision: 2
kind: "developer_tool"
name: "clang-format"
aliases: ["clangformat"]
summary: "clang-format is LLVM's C/C++/Objective-C source formatter that applies configurable based-on-style rules (Google, LLVM, WebKit) to keep codebases uniformly formatted."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source", "formatting", "cli-first", "ci-cd", "local-first", "compiler", "systems-programming"]
maintainer: {"name": "LLVM Foundation", "type": "foundation", "url": "https://foundation.llvm.org"}
links:
  official_site: "https://clang.llvm.org/docs/ClangFormat.html"
  documentation: "https://clang.llvm.org/docs/ClangFormatStyleOptions.html"
  repository: "https://github.com/llvm/llvm-project"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "Apache-2.0 WITH LLVM-exception", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "Apache-2.0 with LLVM-exception open-source formatter distributed with LLVM/Clang releases.", "status": "verified", "evidence_ids": ["ev-001", "ev-002"]}
platforms: ["linux", "macos", "windows"]
languages: ["C", "C++", "Objective-C"]
software_status:
  state: "active"
  replaced_by: null
  note: "Ships with LLVM/Clang; repository link omitted here because clang-format shares the llvm/llvm-project repository already used by LLVM and Clang."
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
    - statement: "C/C++ projects wanting one enforced layout (indentation, wrapping, braces) driven by a committed .clang-format in editors and CI."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Languages outside the C family, or teams expecting semantic fixes; clang-format changes layout only (with limited include sorting)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Deep style control per language/version and editor integration, at the cost of a large option surface that must be curated per repo."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:clang", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "clang-format ships with the Clang/LLVM toolchain and formats code compiled by Clang.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:llvm", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "clang-format is part of the LLVM project and follows LLVM release/version trains.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:prettier", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both format source code, clang-format with per-project style files for C-family languages and Prettier with opinionated formatting for web languages.", "status": "conditional", "evidence_ids": ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["workspace_read"]
  trust_notes: "clang-format rewrites source files locally; pin the LLVM version in CI because output changes between majors, and review .clang-format like code."
evidence:
  - {"id": "ev-001", "claim": "The llvm/llvm-project LICENSE.TXT covering clang-format states distribution under Apache-2.0 with the LLVM exception.", "source_url": "https://github.com/llvm/llvm-project/blob/main/LICENSE.TXT", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official clang-format documentation describes styles, .clang-format configuration, and command-line usage.", "source_url": "https://clang.llvm.org/docs/ClangFormat.html", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 23.1.7 confirmed via clang-format shares LLVM Project release versioning with no separate numbering; official LLVM releases page shows 'LLVM 23.1.7 Latest' (clang+llvm-23.1.7 artifacts), the same evidence recorded for tech:clang in…", "source_url": "https://github.com/llvm/llvm-project/releases", "source_tier": "tier1_official_primary", "version_scope": "23.1.7", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable clang-format (LLVM) version was not pinned in this entry; check LLVM/Clang releases before pinning."
  - "Formatting output changes between LLVM majors; pin clang-format version and .clang-format together per repo."
spec:
  interface: "cli"
  install_methods: ["package_manager", "llvm_release", "brew"]
  primary_workflows: ["source_formatting", "ci_format_check"]
  config_files: [".clang-format"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# clang-format

## Overview
clang-format is LLVM's source formatter for C, C++, Objective-C, and related languages. It reads a `.clang-format` YAML config (either a named style such as LLVM/Google/Mozilla or explicit options for indentation, column limit, brace wrapping, include sorting, and penalties) and rewrites tokenised source to that layout in editors, pre-commit hooks, and CI.

## When to use
- C/C++ projects wanting one enforced layout (indentation, wrapping, braces) driven by a committed .clang-format in editors and CI.
- C/C++ codebases standardising indentation/wrapping across contributors, editors, and CI with one committed style file.

## When to avoid
- Languages outside the C family, or teams expecting semantic fixes; clang-format changes layout only (with limited include sorting).
- Style enforcement beyond layout (naming, bug checks); pair it with clang-tidy for diagnostics instead of overloading formatting options.

## Installation and setup
Install clang-format from your LLVM/package-manager distribution and verify the version:

```bash
# Example routes (use your distribution's pinned LLVM version):
# sudo apt install clang-format   /   brew install clang-format
clang-format --version
```

Pin the same clang-format version in CI and locally; mixed versions are the leading cause of format-check churn.

## Configuration and usage
Start from a named style and override only what the project owns:

```yaml
BasedOnStyle: Google
ColumnLimit: 100
IndentWidth: 2
SortIncludes: CaseSensitive
```

Run `clang-format -i` on changed files locally or `clang-format --dry-run --Werror` as the CI gate; generate the config with --dump-config when adopting a style.

## Limitations and trade-offs
- Deep style control per language/version and editor integration, at the cost of a large option surface that must be curated per repo.
- Hundreds of options interact; copy-pasting configs across repos without pruning creates drift that nobody can explain.

## Security and trust
- clang-format rewrites source files locally; pin the LLVM version in CI because output changes between majors, and review .clang-format like code.
- clang-format only tokenises and rewrites source locally; the risk is supply-chain/version drift, so obtain it from your pinned LLVM distribution.

## Version notes
- clang-format output can change between LLVM majors even with identical config; upgrade both binary and CI image together and reformat in one commit.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The llvm/llvm-project LICENSE.TXT covering clang-format states distribution under Apache-2.0 with the LLVM exception. | https://github.com/llvm/llvm-project/blob/main/LICENSE.TXT | 2026-12-11 |
| `ev-002` | Official clang-format documentation describes styles, .clang-format configuration, and command-line usage. | https://clang.llvm.org/docs/ClangFormat.html | 2026-12-11 |

**Unknowns:** Exact latest stable clang-format (LLVM) version was not pinned in this entry; check LLVM/Clang releases before pinning. Formatting output changes between LLVM majors; pin clang-format version and .clang-format together per repo.
