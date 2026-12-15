---
schema_version: "2.0.0"
id: "tech:mlir"
record_revision: 2
kind: "runtime_toolchain"
name: "MLIR"
aliases: ["Multi-Level Intermediate Representation"]
summary: "Multi-level intermediate representation compiler infrastructure from the LLVM project providing reusable dialects and lowering passes for domain-specific compilers."
primary_category: "foundations"
subcategory: "compilers-toolchains"
tags: ["open-source", "compiler", "systems-programming", "cross-platform", "performance"]
maintainer: {"name": "LLVM Foundation", "type": "foundation", "url": "https://foundation.llvm.org"}
links:
  official_site: "https://mlir.llvm.org"
  documentation: "https://mlir.llvm.org/docs/"
  repository: "https://github.com/llvm/llvm-project"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "Apache-2.0 WITH LLVM-exception", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "Apache-2.0 with LLVM-exception open-source infrastructure per the llvm/llvm-project LICENSE.TXT.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["C++", "MLIR"]
software_status:
  state: "active"
  replaced_by: null
  note: "Shares the llvm/llvm-project repository with LLVM and Clang; repository link omitted here to keep catalog repository URLs unique."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "major_minor", "latest_stable": "23.1", "lts": null, "tracked_majors": [{"major": "23", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You build a domain-specific compiler or accelerator backend in C++ and want reusable IR dialects with progressive lowering to LLVM IR."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You only need to compile ordinary C/C++; MLIR's dialect machinery is infrastructure for compiler builders, not an end-user compiler."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Dialect reuse and staged lowering versus a large C++ codebase, fast-moving APIs, and LLVM release-train coupling."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:llvm", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "MLIR is part of the LLVM project and lowers dialects ultimately to LLVM IR for LLVM backends.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:clang", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Clang and MLIR share the LLVM project's infrastructure, build system, and release train.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:triton", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "MLIR provides the dialects and lowering infrastructure that GPU compilers such as Triton build on.", "status": "conditional", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "MLIR tooling executes local builds and passes at user privileges; obtain MLIR from LLVM releases or distributions and apply LLVM security updates."}
evidence:
  - {"id": "ev-001", "claim": "The llvm/llvm-project LICENSE.TXT covering MLIR states distribution under Apache-2.0 with the LLVM exception.", "source_url": "https://github.com/llvm/llvm-project/blob/main/LICENSE.TXT", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official MLIR documentation describes MLIR as a reusable infrastructure for building domain-specific compilers with dialects that progressively lower to LLVM IR.", "source_url": "https://mlir.llvm.org/docs/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 23.1 confirmed via Official LLVM Project release 'Release LLVM 23.1.7' (releases/latest redirect target). (accessed 2026-12-12).", "source_url": "https://github.com/llvm/llvm-project/releases/tag/llvmorg-23.1.7", "source_tier": "tier1_official_primary", "version_scope": "23.1", "observed_at": "2026-12-12"}
unknowns:
  - "The exact latest stable MLIR/LLVM major.minor was not recorded; check llvm.org releases before pinning a toolchain version. MLIR shares the llvm/llvm-project repository with LLVM and Clang."
spec:
  role: "compiler"
  target_languages: ["C++", "MLIR"]
  install_methods: ["source_build", "system_package_manager"]
  supported_specs: ["MLIR dialects", "LLVM IR", "SPIR-V dialect"]
  native_targets: ["linux-x64", "linux-arm64", "darwin-arm64", "windows-x64"]
---

# MLIR

## Overview
MLIR (Multi-Level Intermediate Representation) is compiler infrastructure from the LLVM project for building domain-specific compilers. Instead of lowering a language straight to LLVM IR, MLIR lets you define dialects — tensor, linalg, affine, GPU, SPIR-V, and your own — and progressively lower between abstraction levels with reusable passes, finally reaching LLVM IR for code generation. Frameworks such as TensorFlow and Triton build their compilation stacks on it.

## When to use
- You build a domain-specific compiler or accelerator backend in C++ and want reusable IR dialects with progressive lowering to LLVM IR.
- Reusing upstream dialects and lowering passes (linalg, tensor, GPU) instead of writing a compiler stack from scratch.

## When to avoid
- You only need to compile ordinary C/C++; MLIR's dialect machinery is infrastructure for compiler builders, not an end-user compiler.
- Teams unwilling to track LLVM's fast-moving APIs and release cadence.

## Installation and setup
Build MLIR from the llvm-project tree or install distribution LLVM packages, then confirm:
```bash
mlir-opt --version
```

## Configuration and usage
Lower a dialect program through `mlir-opt`:
```bash
mlir-opt -convert-linalg-to-loops input.mlir
```
Dialects, passes, and lowering pipelines are configured in C++ tablegen definitions and pass pipelines.

## Limitations and trade-offs
- Large C++ surface: dialect design, pass authorship, and verification hooks are specialist compiler-engineering work.
- APIs and dialects evolve with each LLVM release; out-of-tree projects must rebase regularly.
- Dialect reuse and staged lowering versus a large C++ codebase, fast-moving APIs, and LLVM release-train coupling.

## Security and trust
- Build tools and passes execute with user privileges; audit third-party dialect and pass code before use.
- Keep LLVM distribution packages patched; compiler CVEs affect untrusted-code builds.

## Version notes
- MLIR releases follow LLVM major.minor trains; the exact latest stable was not recorded (see unknowns).
- Match MLIR, LLVM, and Clang majors when integrating; mixing trains breaks builds.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MLIR under Apache-2.0 with LLVM exception | llvm/llvm-project LICENSE.TXT | 2026-12-11 |
| `ev-002` | Reusable dialects with progressive lowering to LLVM IR | mlir.llvm.org/docs | 2026-12-11 |

**Unknowns:** The exact latest stable MLIR/LLVM major.minor was not recorded; check llvm.org releases before pinning a toolchain version. MLIR shares the llvm/llvm-project repository with LLVM and Clang.
