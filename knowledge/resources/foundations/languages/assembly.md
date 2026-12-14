---
schema_version: "2.0.0"
id: "tech:assembly"
record_revision: 1
kind: "language"
name: "Assembly"
aliases: []
summary: "Low-level instruction-set programming language closely mapping to a processor's machine instructions, used for firmware, kernels, and performance-critical code."
primary_category: "foundations"
subcategory: "languages"
tags: ["systems-programming", "compiler", "cross-platform"]
maintainer: {name: "Architecture vendors and assembler projects (e.g. GNU Binutils)", type: "community", url: "https://www.gnu.org/software/binutils/"}
links:
  official_site: null
  documentation: "https://sourceware.org/binutils/docs/as/"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: null, status: "unknown", evidence_ids: ["ev-001"]}
pricing: {"model":"open_source_free","summary":"Assembly via GNU Binutils/GNU as (the assembler in the record's documentation and maintainer fields), downloadable free from GNU mirrors per gnu.org; commercial assemblers per architecture are separate products.","status":"unknown","evidence_ids":["ev-001","ev-003"],"tiers":[{"name":"Free","price_usd_month":0,"summary":"GNU Binutils releases downloadable from GNU mirrors per the official GNU page; per-architecture commercial toolchains priced separately."}]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Assembly"]
software_status:
  state: "active"
  replaced_by: null
  note: "Assembly syntax and instruction mnemonics are defined per processor architecture and assembler, not by one language standard."
verification: {status: partially_verified, last_verified_at: '2026-12-11', review_interval_days: 180}
versions: {scheme: "unversioned", latest_stable: null, lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: "You write bootloaders, kernels, firmware, or hot paths that need exact register, flag, and memory-access control on a known architecture."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You are writing application logic that a C, Rust, or Go compiler can express portably; a high-level language fits better there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Exact hardware control and predictable code generation versus portability, tooling, and maintainability across architectures."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:c", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "C code routinely embeds assembly via inline asm or calls assembly routines for architecture-specific operations.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:gcc", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The GNU assembler (as) shipped with GCC/Binutils assembles GNU-syntax assembly for many architectures.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {execution_model: "local_code", osv_ecosystem: null, openssf_scorecard: null, permissions_required: ["filesystem_read_write"], trust_notes: "Assembly code runs with full native privileges; audit source and link scripts carefully, especially in boot and kernel code."}
evidence:
  - {id: "ev-001", claim: "The GNU Binutils assembler manual documents GAS as an assembler for assembly language source across many target architectures, with per-architecture instruction sets.", source_url: "https://sourceware.org/binutils/docs/as/", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The GNU assembler manual describes architecture-specific instructions, directives, and registers that assembly programs use to control the processor directly.", source_url: "https://sourceware.org/binutils/docs/as/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://www.gnu.org/software/binutils/). Official GNU Binutils page fetched this session lists as (the GNU assembler, the assembler documented at the record's…","source_url":"https://www.gnu.org/software/binutils/","source_tier":"tier1_official_primary","version_scope":null,"observed_at":"2026-12-14"}
unknowns:
  - "No SPDX identifier was recorded: assembly has no single licence or standard; each assembler toolchain carries its own terms."
  - "The exact architecture(s) and assembler dialect you need were not recorded; syntax varies between GAS, NASM, and vendor assemblers."
spec:
  paradigms: ["imperative", "low-level"]
  typing_discipline: "untyped (raw register and memory operands)"
  memory_model: "Direct register and memory addressing defined by the target architecture"
  execution_modes: ["compiled"]
  standard_body: null
  package_ecosystems: []
  interop_targets: ["C and C++ via inline assembly and linking", "native machine code"]
  edition_or_spec: null
---

# Assembly

## Overview
Low-level instruction-set programming language closely mapping to a processor's machine instructions, used for firmware, kernels, and performance-critical code. Assembly syntax and instruction mnemonics are defined per processor architecture and assembler, not by one language standard.

## When to use
- You write bootloaders, kernels, firmware, or hot paths that need exact register, flag, and memory-access control on a known architecture.

## When to avoid
- You are writing application logic that a C, Rust, or Go compiler can express portably; a high-level language fits better there.

## Installation and setup
Install a host assembler and compiler toolchain for your target (GNU Binutils/GCC shown for x86-64 Linux):
```bash
sudo apt install -y binutils gcc
as --version
gcc --version
```

## Configuration and usage
A minimal x86-64 GNU-as program that writes a greeting and exits (syscalls):
```asm
.globl _start
.text
_start:
  mov $1, %rax        # SYS_write
  mov $1, %rdi        # stdout
  lea msg(%rip), %rsi
  mov $18, %rdx
  syscall
  mov $60, %rax       # SYS_exit
  xor %rdi, %rdi
  syscall
.section .rodata
msg: .ascii "Hello from asm\n"
```

## Limitations and trade-offs
- Mnemonics, registers, and calling conventions differ per architecture and assembler dialect; code rarely ports unchanged.
- No type system or memory safety: mistakes corrupt registers or memory silently without careful review.
- Exact hardware control and predictable code generation versus portability, tooling, and maintainability across architectures.

## Security and trust
- Assembly code runs with full native privileges; audit source and link scripts carefully, especially in boot and kernel code.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- Assembly is defined by each architecture manual plus your assembler version; pin both for reproducible firmware builds.
- Exact latest stable release was not recorded in this record (see unknowns); verify before pinning in production.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The GNU Binutils assembler manual documents GAS as an assembler for assembly language source across many target architectures, with per-architecture instruction sets. | sourceware.org/binutils/docs/as | 2026-12-11 |
| `ev-002` | The GNU assembler manual describes architecture-specific instructions, directives, and registers that assembly programs use to control the processor directly. | sourceware.org/binutils/docs/as | 2026-12-11 |

**Unknowns:** No SPDX identifier was recorded: assembly has no single licence or standard; each assembler toolchain carries its own terms. The exact architecture(s) and assembler dialect you need were not recorded; syntax varies between GAS, NASM, and vendor assemblers.
