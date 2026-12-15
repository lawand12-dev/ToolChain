---
schema_version: "2.0.0"
id: "tech:tcc"
record_revision: 2
kind: "runtime_toolchain"
name: "Tiny C Compiler"
aliases: ["TinyCC"]
summary: "Tiny fast C compiler that compiles and executes C code almost instantly, used for scripting, teaching, and quick builds."
primary_category: "foundations"
subcategory: "compilers-toolchains"
tags: [compiler, systems-programming, cross-platform, cli-first]
maintainer: {"name": "Fabrice Bellard", "type": "individual", "url": "https://bellard.org/tcc/"}
links:
  official_site: "https://bellard.org/tcc/"
  documentation: "https://bellard.org/tcc/tcc-doc.html"
  repository: "https://repo.or.cz/tinycc.git"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT-licensed open-source compiler.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: [linux, macos, windows, cross-platform]
languages: ["C"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Small stable compiler for a C11 subset; development is slow and infrequent."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: major_minor, latest_stable: "0.9.27", lts: null, tracked_majors: [{major: "0", status: "current", released_at: null}]}
fit:
  use_when:
    - statement: "You compile and run small C programs instantly, teach C, or script with C without a full build step."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need optimisation, full standards coverage, sanitizers, or production-grade codegen; use GCC or Clang."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Near-instant compile-and-run and tiny footprint versus limited optimisation and standards coverage."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:gcc", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "GCC is the full production C compiler; TCC is the tiny instant-compile alternative.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:clang", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Clang/LLVM offers modern diagnostics and optimisation that TCC deliberately omits.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:zig"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "TCC is a tiny C compiler that can run source directly, while Zig provides a C/C++ cross-compiler and a systems programming language toolchain."
    status: "conditional"
    evidence_ids: ["ev-002"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Local tooling runs with user privileges; audit third-party inputs before building or executing them."}
evidence:
  - {"id": "ev-001", "claim": "The TinyCC repository COPYING file states Tiny C Compiler is distributed under the MIT License.", "source_url": "https://repo.or.cz/tinycc.git/", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Fabrice Bellard TCC page describes Tiny C Compiler as a fast C compiler that can execute C source directly without producing an executable file.", "source_url": "https://bellard.org/tcc/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 0.9.27 confirmed via Official TinyCC repository (record's repository link) tags page: newest tag is release_0_9_27, above release_0_9_26 and older tags. (accessed 2026-12-12).", "source_url": "https://repo.or.cz/tinycc.git/tags", "source_tier": "tier1_official_primary", "version_scope": "0.9.27", "observed_at": "2026-12-12"}
unknowns:
  - "The exact latest stable TCC release was not recorded; check bellard.org/tcc before pinning."
  - "Coverage of post-C11 language features was not recorded."
spec:
  role: "compiler"
  target_languages: ["C"]
  install_methods: ["system_package_manager", "source_build"]
  supported_specs: ["C11 subset"]
  native_targets: ["linux-x64", "windows-x64", "darwin-x64"]
---

# Tiny C Compiler

## Overview
Tiny C Compiler (TCC) compiles C extremely fast and can run a program directly with `tcc -run` without emitting a binary. It generates machine code, assembles, and links in one tiny tool, making it a curiosity-turned-classroom staple for scripting in C. The trade is deliberate: limited optimisation and standards surface in exchange for speed of iteration and a codebase small enough to read.

## When to use
- You compile and run small C programs instantly, teach C, or script with C without a full build step.
- Teaching C, one-file C scripting, and quick compile-run checks inside scripts and tests.

## When to avoid
- You need optimisation, full standards coverage, sanitizers, or production-grade codegen; use GCC or Clang.
- Production builds needing optimisation, sanitizers, complete C23 support, or cross-compilation matrices.

## Installation and setup
Install TCC from your distribution:
```bash
sudo apt install -y tcc
tcc -version
```

## Configuration and usage
Compile-and-run a C file directly, then build a real binary:
```c
#include <stdio.h>

int main(void)
{
    printf("Hello from Tiny C Compiler\n");
    return 0;
}
```

## Limitations and trade-offs
- Code generation is unoptimised, so hot loops run far slower than GCC/Clang output.
- Advanced features (sanitizers, some C extensions, full C23) are absent or partial.
- Near-instant compile-and-run and tiny footprint versus limited optimisation and standards coverage.

## Security and trust
- Compiled C runs with host privileges; review code before tcc -run on untrusted sources.
- Treat tinycc scripts in CI as code execution and pin the exact compiler version.

## Version notes
- TCC releases are infrequent 0.9.x minors; exact latest minor was not recorded.
- Feature-test language extensions on the pinned TCC rather than assuming GCC compatibility.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The TinyCC repository COPYING file states Tiny C Compiler is distributed under the MIT License. | repo.or.cz/tinycc.git/ | 2026-12-11 |
| `ev-002` | Fabrice Bellard TCC page describes Tiny C Compiler as a fast C compiler that can execute C source directly without producing an executable file. | bellard.org/tcc/ | 2026-12-11 |

**Unknowns:** The exact latest stable TCC release was not recorded; check bellard.org/tcc before pinning. Coverage of post-C11 language features was not recorded.
