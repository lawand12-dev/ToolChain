---
schema_version: "2.0.0"
id: "tech:llvm"
record_revision: 2
kind: "runtime_toolchain"
name: "LLVM"
aliases: []
summary: "Modular compiler infrastructure providing reusable IR, optimizers, and code generators underneath Clang, Rust, Swift, and many other toolchains."
primary_category: "foundations"
subcategory: "compilers-toolchains"
tags: ["open-source", "compiler", "systems-programming", "cross-platform", "webassembly"]
maintainer: {"name": "LLVM Foundation", "type": "foundation", "url": "https://foundation.llvm.org"}
external_ids:
  github_repo: "llvm/llvm-project"
links:
  official_site: "https://llvm.org"
  documentation: "https://llvm.org/docs/"
  repository: "https://github.com/llvm/llvm-project"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "Apache-2.0 WITH LLVM-exception", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "Apache-2.0 with LLVM-exception open-source project.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "wasm", "cross-platform"]
languages: ["C", "C++", "Rust", "Swift"]
software_status:
  state: "active"
  replaced_by: null
  note: "Provides LLVM IR, optimizer passes, and backends (x86, AArch64, WebAssembly, others)."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "major_minor", "latest_stable": "23.1.7", "lts": null, "tracked_majors": [{"major": "23", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You build a language toolchain, JIT, or compiler backend and need proven optimization passes and multi-target machine-code generation."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You only need to compile application code; use a finished compiler (Clang/GCC/rustc) instead of embedding LLVM yourself."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Reusable, battle-tested infrastructure versus a large, fast-moving C++ API surface with frequent internal churn across majors."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:rust", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "rustc uses LLVM as its code-generation backend for native and WebAssembly targets.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:swift", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The Swift compiler lowers Swift to LLVM IR and uses LLVM optimizers and backends.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {target_id: "tech:clang", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "Clang is the C language frontend built on LLVM compiler infrastructure.", status: "verified", evidence_ids: ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": [], "trust_notes": null}
evidence:
  - {"id": "ev-001", "claim": "The llvm/llvm-project LICENSE.TXT states LLVM is distributed under Apache-2.0 with the LLVM exception.", "source_url": "https://github.com/llvm/llvm-project/blob/main/LICENSE.TXT", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official LLVM docs describe LLVM as a collection of modular, reusable compiler and toolchain technologies.", "source_url": "https://llvm.org/docs/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 23.1.7 confirmed via Official LLVM Project GitHub releases: 'LLVM 23.1.7 Latest' (llvmorg-23.1.7). (accessed 2026-12-12).", "source_url": "https://github.com/llvm/llvm-project/releases", "source_tier": "tier1_official_primary", "version_scope": "23.1.7", "observed_at": "2026-12-12"}
unknowns:
  - "The exact latest stable LLVM major/minor release was not recorded; check llvm.org releases before pinning a toolchain version."
spec:
  role: "compiler"
  target_languages: ["C", "C++", "Rust", "Swift"]
  install_methods: ["system_package_manager", "homebrew", "prebuilt_tarballs"]
  supported_specs: ["LLVM IR", "WebAssembly target"]
  native_targets: ["linux-x64", "linux-arm64", "darwin-arm64", "windows-x64"]
---

# LLVM

## Overview
LLVM is a collection of modular compiler technologies: a typed intermediate representation (LLVM IR), reusable optimization passes, and code generators for many architectures including WebAssembly. Front ends such as Clang, Rust, Swift, and Zig lower their languages to LLVM IR and inherit its optimizer and backends rather than reimplementing them.

## When to use
- You build a language toolchain, JIT, or compiler backend and need proven optimization passes and multi-target machine-code generation.
- Building new languages, JITs, transpilers, GPU/offload compilers, and binary-analysis tooling.

## When to avoid
- You only need to compile application code; use a finished compiler (Clang/GCC/rustc) instead of embedding LLVM yourself.
- Ordinary application builds, where the packaged Clang/rustc toolchain already embeds the right LLVM version.

## Installation and setup
Install LLVM (and Clang, its flagship front end) from your distribution:
```bash
sudo apt install -y llvm clang
clang --version
```

## Configuration and usage
Compile and run a C program through the LLVM-based Clang:
```bash
clang -O2 hello.c -o hello
./hello
```

## Limitations and trade-offs
- The C++ API churns between major releases; embedding LLVM means tracking those upgrades.
- LLVM optimizes generated code but provides no runtime, package manager, or build system itself.
- Reusable, battle-tested infrastructure versus a large, fast-moving C++ API surface with frequent internal churn across majors.

## Security and trust
- LLVM-based compilers execute local code at build time; treat compiler plugins and untrusted inputs accordingly.
- Apply distro LLVM security updates; compiler bugs can be security-relevant when building untrusted code.

## Version notes
- LLVM ships major/minor releases on a regular cadence; exact latest stable was not recorded (see unknowns).
- Match the LLVM major to your front end (rustc/Clang versions embed specific LLVM majors).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The llvm/llvm-project LICENSE.TXT states LLVM is distributed under Apache-2.0 with the LLVM exception. | github.com/llvm/llvm-project/blob/main/LICENSE.TXT | 2026-12-11 |
| `ev-002` | Official LLVM docs describe LLVM as a collection of modular, reusable compiler and toolchain technologies. | llvm.org/docs/ | 2026-12-11 |

**Unknowns:** The exact latest stable LLVM major/minor release was not recorded; check llvm.org releases before pinning a toolchain version.
