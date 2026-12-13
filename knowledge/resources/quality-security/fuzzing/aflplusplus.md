---
schema_version: "2.0.0"
id: "tech:aflplusplus"
record_revision: 2
kind: "developer_tool"
name: "AFL++"
aliases: ["aflplusplus", "american-fuzzy-lop-plusplus"]
summary: "AFL++ is a coverage-guided, binary-only and in-process fuzzer forked from American Fuzzy Lop for fast mutation of binaries and libraries on Linux."
primary_category: "quality-security"
subcategory: "fuzzing"
tags: ["open-source", "security", "testing", "cli-first", "systems-programming", "local-first", "debugging"]
maintainer:
  name: "AFL++ Contributors"
  type: "community"
  url: "https://aflplus.plus"
external_ids:
  github_repo: "AFLplusplus/AFLplusplus"
links:
  official_site: "https://aflplus.plus"
  documentation: https://aflplus.plus/docs/
  repository: "https://github.com/AFLplusplus/AFLplusplus"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/AFLplusplus/AFLplusplus/security/advisories"
license:
  spdx: "AGPL-3.0-or-later"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "AGPL-3.0-or-later open-source fuzzer; some included files are under Apache-2.0."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos"]
languages: ["C", "C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "Fork of Google's AFL (American Fuzzy Lop) with faster mutations/instrumentation and custom mutators; build from source or distro packages."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "5.03c"
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "You need fast coverage-guided fuzzing of a binary or library on Linux, including binary-only targets via QEMU mode."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You cannot accept AGPL-3.0-or-later obligations for modified AFL++ distributions, or you need Windows-native fuzzing."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High-speed mutations and broad instrumentation modes, balanced against strong AGPL copyleft and source-build complexity."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:clang"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "AFL++ instrumented builds use afl-clang-fast (LLVM mode) or afl-gcc-fast compiler wrappers."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:libfuzzer"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are coverage-guided fuzzing engines; AFL++ forks AFL with additional instrumentation and mutations while libFuzzer links an in-process fuzz target."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:oss-fuzz"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "OSS-Fuzz continuous fuzzing supports AFL-family coverage-guided engines such as AFL++ for open-source projects."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write"]
  trust_notes: "Run on test builds, not production binaries: AFL++ executes mutated inputs locally, so sandbox it and fuzz only binaries you own or are authorised to test."
evidence:
  - id: "ev-001"
    claim: "The AFL++ GitHub repository states AFL++ is licensed under AGPL-3.0-or-later and includes files under Apache-2.0."
    source_url: "https://github.com/AFLplusplus/AFLplusplus"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "The AFL++ repository describes AFL++ as a superior fork of AFL with more speed, mutations, and instrumentation."
    source_url: "https://github.com/AFLplusplus/AFLplusplus"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms AFLplusplus/AFLplusplus latest stable version 5.03c (accessed 2026-12-12)."
    source_url: https://github.com/AFLplusplus/AFLplusplus/releases/tag/v5.03c
    source_tier: tier2_registry_advisory
    version_scope: "5.03c"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:aflplusplus: links.documentation (source: https://aflplus.plus/docs/).'
    source_url: https://aflplus.plus/docs/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable AFL++ version was not pinned in this entry; check GitHub releases before pinning."
  - "Which files fall under Apache-2.0 versus AGPL-3.0-or-later varies inside the tree; check per-file headers before redistributing parts."
spec:
  interface: "cli"
  install_methods: ["git_clone", "source_build", "system_package_manager"]
  primary_workflows: ["coverage_guided_fuzzing", "binary_only_fuzzing", "crash_triage"]
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---
# AFL++
## Overview
AFL++ (American Fuzzy Lop++) is a coverage-guided fuzzer forked from Google's AFL. It mutates seed inputs, keeps inputs that reach new coverage, and reports crashes/hangs. It supports in-process fuzzing of instrumented builds (LLVM/GCC modes), binary-only fuzzing under QEMU, custom mutators, and parallel fuzzing instances.
## When to use
- Fuzzing your own Linux binaries/libraries where AFL-style mutation and speed matter.
- Binary-only targets you cannot rebuild, using QEMU mode on test copies.
## When to avoid
- Redistribution scenarios where AGPL-3.0-or-later terms for modified AFL++ are unacceptable.
- Production binaries or systems you do not own or have authorisation to fuzz.
## Installation and setup
Build from the official repository on Linux (pin a release when you deploy):

```bash
git clone https://github.com/AFLplusplus/AFLplusplus.git
cd AFLplusplus && make -j"$(nproc)"
```
## Configuration and usage
Instrument your own target with the AFL++ compiler wrapper, then fuzz a seed corpus:

```bash
export AFL_USE_asan=1
afl-clang-fast -g target.c -o target_fuzzed
mkdir -p in out
cp seeds/* in/
afl-fuzz -i in -o out -- ./target_fuzzed
```

Crashes land under `out`; reproduce them against the instrumented test build.
## Limitations and trade-offs
- AGPL-3.0-or-later licensing (with some Apache-2.0 files) constrains redistribution of modified builds.
- QEMU/binary-only mode is much slower than in-process instrumentation; input formats still need seeds/dictionaries.
## Security and trust
- Run on test builds, not production binaries: AFL++ runs mutated inputs locally, so sandbox it, cap resources, and fuzz only code you own or are authorised to test.
- Treat crash artifacts and corpora as sensitive; they may contain file contents from your test data.
## Version notes
- AFL++ releases frequently; pin a version for reproducible campaigns and check release notes for mode changes.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official repository before pinning in CI.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The AFL++ GitHub repository states AFL++ is licensed under AGPL-3.0-or-later and includes files under Apache-2.0. | https://github.com/AFLplusplus/AFLplusplus | 2026-12-11 |
| `ev-002` | The AFL++ repository describes AFL++ as a superior fork of AFL with more speed, mutations, and instrumentation. | https://github.com/AFLplusplus/AFLplusplus | 2026-12-11 |

**Unknowns:** Exact latest stable AFL++ version was not pinned in this entry; check GitHub releases before pinning. Which files fall under Apache-2.0 versus AGPL-3.0-or-later varies inside the tree; check per-file headers before redistributing parts.
