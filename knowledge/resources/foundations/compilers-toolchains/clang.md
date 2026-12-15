---
schema_version: "2.0.0"
id: "tech:clang"
record_revision: 2
kind: "runtime_toolchain"
name: "Clang"
aliases: []
summary: "C-family language front end built on LLVM providing the fast Clang compiler and GCC-compatible driver for C, C++, Objective-C, and CUDA."
primary_category: "foundations"
subcategory: "compilers-toolchains"
tags: ["open-source", "compiler", "systems-programming", "cross-platform"]
maintainer: {"name": "LLVM Foundation", "type": "foundation", "url": "https://foundation.llvm.org"}
links:
  official_site: "https://clang.llvm.org"
  documentation: "https://clang.llvm.org/docs/"
  repository: "https://github.com/llvm/llvm-project"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "Apache-2.0 WITH LLVM-exception", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "Apache-2.0 with LLVM-exception open-source compiler.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["C", "C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "Shares the llvm/llvm-project repository with LLVM; repository link omitted here to keep catalog repository URLs unique."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "major_minor", "latest_stable": "23.1.7", "lts": null, "tracked_majors": [{"major": "23", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You compile C/C++/Objective-C with a fast compiler, superior diagnostics, and LLVM backends, especially on macOS or cross-platform C++ teams."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need GCC-specific extensions or Fortran/Ada front ends, or your platform mandates GCC as its system compiler."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Speed, diagnostics, and tooling integration versus dialect differences from GCC and a fast-moving LLVM release cadence."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:llvm", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Clang is the flagship C-family front end built on LLVM IR, optimisers, and code generators.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:c", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Clang compiles C programs to native code via LLVM backends for many architectures.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:gcc", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both compile C-family languages, Clang as the LLVM-based front end and GCC as the GNU compiler collection.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Builds execute local code and plugins; obtain Clang from your distribution/Xcode and apply LLVM security updates."}
evidence:
  - {"id": "ev-001", "claim": "The llvm/llvm-project LICENSE.TXT covering Clang states distribution under Apache-2.0 with the LLVM exception.", "source_url": "https://github.com/llvm/llvm-project/blob/main/LICENSE.TXT", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Clang documentation describes Clang as a C language family front end built on the LLVM compiler infrastructure.", "source_url": "https://clang.llvm.org/docs/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 23.1.7 confirmed via Official LLVM Project GitHub releases: 'LLVM 23.1.7 Latest' (clang+llvm-23.1.7 artifacts); Clang shares LLVM release versioning. (accessed 2026-12-12).", "source_url": "https://github.com/llvm/llvm-project/releases", "source_tier": "tier1_official_primary", "version_scope": "23.1.7", "observed_at": "2026-12-12"}
unknowns:
  - "The exact latest stable Clang major/minor release was not recorded; check llvm.org releases before pinning a toolchain version. Clang shares the llvm/llvm-project repository with LLVM."
spec:
  role: "compiler"
  target_languages: ["C", "C++", "Objective-C", "CUDA"]
  install_methods: ["system_package_manager", "homebrew", "prebuilt_tarballs"]
  supported_specs: ["LLVM IR", "WebAssembly target", "GCC-compatible driver"]
  native_targets: ["linux-x64", "linux-arm64", "darwin-arm64", "windows-x64"]
---

# Clang

## Overview
Clang is the C-family front end of the LLVM project: it parses C, C++, Objective-C, and CUDA, lowers them to LLVM IR, and inherits LLVM's optimisers and backends (x86, AArch64, WebAssembly, and more). It is known for fast compile times, excellent diagnostics, and tight integration with LLVM tools such as `clang-tidy`, AddressSanitizer, and libFuzzer. Apple platforms ship Clang as the system compiler.

## When to use
- You compile C/C++/Objective-C with a fast compiler, superior diagnostics, and LLVM backends, especially on macOS or cross-platform C++ teams.
- Cross-platform C++ codebases, macOS/iOS apps, and projects using sanitizers/fuzzing tooling.

## When to avoid
- You need GCC-specific extensions or Fortran/Ada front ends, or your platform mandates GCC as its system compiler.
- HPC/Fortran or Ada codebases centred on GCC front ends Clang does not provide.

## Installation and setup
Install Clang from your distribution:
```bash
sudo apt install -y clang
clang --version
```

## Configuration and usage
Compile and run a C program optimised:
```bash
clang -O2 hello.c -o hello
./hello
```

## Limitations and trade-offs
- Dialect and warning differences from GCC surface when code is compiled with both compilers in CI.
- LLVM majors move quickly; matching Clang, libc++, and sanitizer runtimes matters when pinning versions.
- Speed, diagnostics, and tooling integration versus dialect differences from GCC and a fast-moving LLVM release cadence.

## Security and trust
- Clang plugins and build scripts execute with user privileges; audit third-party build logic before compiling.
- Keep distribution LLVM packages patched; sanitizer/compiler CVEs affect untrusted-code builds.

## Version notes
- Clang releases follow LLVM major.minor trains; the exact latest stable was not recorded (see unknowns).
- Match the Clang major to your libc++/sysroot; mixing LLVM majors is a common source of link errors.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The llvm/llvm-project LICENSE.TXT covering Clang states distribution under Apache-2.0 with the LLVM exception. | github.com/llvm/llvm-project/blob/main/LICENSE.TXT | 2026-12-11 |
| `ev-002` | Official Clang documentation describes Clang as a C language family front end built on the LLVM compiler infrastructure. | clang.llvm.org/docs/ | 2026-12-11 |

**Unknowns:** The exact latest stable Clang major/minor release was not recorded; check llvm.org releases before pinning a toolchain version. Clang shares the llvm/llvm-project repository with LLVM.
