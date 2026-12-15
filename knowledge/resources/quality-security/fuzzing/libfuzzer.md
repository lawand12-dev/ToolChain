---
schema_version: "2.0.0"
id: "tech:libfuzzer"
record_revision: 3
kind: "developer_tool"
name: "libFuzzer"
aliases: ["libfuzzer"]
summary: "libFuzzer is an in-process, coverage-guided fuzzing engine for C and C++ built into the LLVM/Clang toolchain that mutates inputs against a fuzz target."
primary_category: "quality-security"
subcategory: "fuzzing"
tags: ["open-source", "security", "testing", "cli-first", "systems-programming", "compiler", "local-first"]
maintainer:
  name: "LLVM Foundation"
  type: "foundation"
  url: "https://foundation.llvm.org"
links:
  official_site: "https://llvm.org/docs/LibFuzzer.html"
  documentation: "https://clang.llvm.org/docs/SanitizerCoverage.html"
  repository: "https://github.com/llvm/llvm-project"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0 WITH LLVM-exception"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 with LLVM-exception open-source component of LLVM/Clang."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["C", "C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "Ships inside llvm/llvm-project with LLVM and Clang; repository link omitted here to keep catalog repository URLs unique."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{major: "0", status: "current", released_at: null}]
fit:
  use_when:
    - statement: "A C/C++ team needs coverage-guided in-process fuzzing of a parser or codec by adding an LLVMFuzzerTestOneInput target."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "The target is a closed binary you cannot rebuild with Clang sanitizer instrumentation, or a non-C/C++ codebase."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Fast in-process coverage guidance from the compiler toolchain, balanced against needing an instrumented test build and a hand-written fuzz target."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:clang"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "libFuzzer is built and linked with Clang using -fsanitize=fuzzer,address for instrumented fuzz targets."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:oss-fuzz"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "OSS-Fuzz builds and continuously runs libFuzzer-style in-process fuzz targets for open-source projects."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:jazzer"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "libFuzzer is the native in-process coverage-guided engine that Jazzer adapts for the JVM, covering different target languages."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write"]
  trust_notes: "Run on test builds, not production binaries: libFuzzer finds crashes by design, so run instrumented builds only on your own code in a sandbox or CI."
evidence:
  - id: "ev-001"
    claim: "The llvm/llvm-project LICENSE.TXT covering libFuzzer states distribution under Apache-2.0 with the LLVM exception."
    source_url: "https://github.com/llvm/llvm-project/blob/main/LICENSE.TXT"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official LLVM libFuzzer documentation describes libFuzzer as an in-process, coverage-guided fuzzing engine linked with a fuzz target."
    source_url: "https://llvm.org/docs/LibFuzzer.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official Clang SanitizerCoverage documentation describes coverage instrumentation supporting data-flow-guided fuzzing."
    source_url: "https://clang.llvm.org/docs/SanitizerCoverage.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable libFuzzer release was not pinned; it versions with LLVM/Clang, so check llvm.org releases before pinning."
  - "libFuzzer shares the llvm/llvm-project repository with LLVM and Clang; the repository link is omitted here to keep catalog URLs unique."
spec:
  interface: "cli"
  install_methods: ["system_package_manager", "clang_toolchain"]
  primary_workflows: ["coverage_guided_fuzzing", "crash_reproduction", "corpus_replay"]
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---
# libFuzzer
## Overview
libFuzzer is the in-process, coverage-guided fuzzing engine in the LLVM project. You link it with a fuzz target (`LLVMFuzzerTestOneInput`) compiled with Clang sanitizers; it mutates seed corpus inputs, uses coverage feedback to explore new paths, and stops on a crash, with AddressSanitizer/MemorySanitizer reporting the bug.
## When to use
- Fuzzing your own C/C++ parsers, decoders, and protocol handlers with a hand-written fuzz target.
- Short CI fuzz runs that replay corpora and catch regressions before release.
## When to avoid
- Targets you cannot rebuild with Clang (`-fsanitize=fuzzer,address`).
- Black-box binaries or non-C/C++ codebases needing external instrumentation.
## Installation and setup
Install Clang/LLVM from your distribution — libFuzzer ships with the toolchain, there is nothing separate to install:

```bash
sudo apt install -y clang
clang --version
```
## Configuration and usage
Write a fuzz target and build it as an instrumented test binary:

```cpp
#include <cstdint>
#include <cstddef>
int LLVMFuzzerTestOneInput(const uint8_t *data, size_t size) {
  // Feed bytes to the own-code parser under test here.
  return 0;
}
```

```bash
clang -g -fsanitize=fuzzer,address fuzz_target.cc -o fuzz_target
./fuzz_target corpus/ -max_total_time=60
```
## Limitations and trade-offs
- Needs a fuzz target and sanitizer-instrumented test build; production binaries are never fuzzed directly.
- Dictionary/corpus quality drives depth; poor seeds waste runs and find shallow crashes.
## Security and trust
- Run on test builds, not production binaries: crashes are the expected output, so sandbox runs and keep corpora/output on controlled machines.
- Fuzz only code you own or are authorised to test; triage crashes before filing or disclosing them.
## Version notes
- libFuzzer versions with LLVM/Clang releases rather than its own train; match it to your Clang major.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current LLVM release before pinning in CI.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The llvm/llvm-project LICENSE.TXT covering libFuzzer states distribution under Apache-2.0 with the LLVM exception. | https://github.com/llvm/llvm-project/blob/main/LICENSE.TXT | 2026-12-11 |
| `ev-002` | Official LLVM libFuzzer documentation describes libFuzzer as an in-process, coverage-guided fuzzing engine linked with a fuzz target. | https://llvm.org/docs/LibFuzzer.html | 2026-12-11 |

**Unknowns:** Exact latest stable libFuzzer release was not pinned; it versions with LLVM/Clang, so check llvm.org releases before pinning. libFuzzer shares the llvm/llvm-project repository with LLVM and Clang; the repository link is omitted here to keep catalog URLs unique.
