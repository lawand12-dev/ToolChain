---
schema_version: "2.0.0"
id: "tech:ada"
record_revision: 2
kind: "language"
name: "Ada"
aliases: []
summary: "ISO-standardized statically-typed language with contracts and tasking for safety-critical, embedded, and avionics systems built with GNAT."
primary_category: "foundations"
subcategory: "languages"
tags: ["open-source", "typed", "memory-safe", "systems-programming", "compiler"]
maintainer: {"name": "AdaCore and the GNU Project", "type": "community", "url": "https://www.ada-lang.org"}
links:
  official_site: "https://www.ada-lang.org"
  documentation: "https://docs.adacore.com/gnat_ugn-docs/html/gnat_ugn/gnat_ugn.html"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "GPL-3.0-or-later", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "GNAT/GCC is GPLv3-licensed open-source software; AdaCore commercial support is separate.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Ada"]
software_status:
  state: "active"
  replaced_by: null
  note: "GNAT (GCC, AdaCore) is the reference open implementation; Alire manages crates."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "major_minor", "latest_stable": "2023", "lts": null, "tracked_majors": [{"major": "2023", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You build safety-critical avionics, rail, defence, or embedded code where contracts, strong typing, and tasking prevent classes of defects."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a large mainstream hiring pool or rapid web/mobile framework ecosystems; Ada tooling centres on native safety-critical stacks."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Compile-time contracts and exhaustive checks versus a small ecosystem and a compiler-centric toolchain."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:c", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "C shares Ada's low-level systems niche but lacks Ada's contracts, strong typing, and built-in tasking safety checks.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:rust", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Rust targets memory-safe systems programming with ownership instead of Ada's contract and SPARK verification model.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:cpp"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "C++ shares the systems-programming niche but lacks Ada contracts, tasking, and built-in safety checks."
    status: "conditional"
    evidence_ids: ["ev-002"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "GNAT builds run local code including tool-generated sources; review Alire crates and pin the compiler in gprbuild manifests."}
evidence:
  - {"id": "ev-001", "claim": "The GNU GNAT page describes GNAT as a free Ada compiler integrated into GCC, which is distributed under GPLv3 licensing.", "source_url": "https://www.gnu.org/software/gnat/", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The ISO catalogue entry for ISO/IEC 8652:2023 specifies the form and meaning of Ada programs to promote portability across systems.", "source_url": "https://www.iso.org/standard/83621.html", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official IEC webstore entry presents ISO/IEC 8652:2023, the Ada programming language standard."
    source_url: "https://webstore.iec.ch/en/publication/85296"
    source_tier: "tier1_official_primary"
    version_scope: "2023"
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable GNAT minor release was not recorded; check docs.adacore.com before pinning a compiler version."
spec:
  paradigms: ["imperative", "object-oriented", "concurrent"]
  typing_discipline: "static, strong, extensive contract checks (pre/postconditions, subtypes)"
  memory_model: "explicit stack/heap storage with controlled types; garbage collection not required"
  execution_modes: ["ahead_of_time_native"]
  standard_body: "ISO/IEC 8652"
  package_ecosystems: ["Alire"]
  interop_targets: ["C", "C++"]
  edition_or_spec: "Ada 2022 (ISO/IEC 8652:2023)"
---

# Ada

## Overview
Ada is a statically typed, ISO-standardized language designed for safety- and mission-critical systems: strong typing, subtypes and contracts, protected types and tasking for concurrency, and (via SPARK) formal proof. GNAT, integrated with GCC and distributed by AdaCore and the GNU Project, is the reference open implementation, and Alire is its crate/package manager. Ada code targets avionics, rail signalling, space, and defence systems where correctness evidence matters.

## When to use
- You build safety-critical avionics, rail, defence, or embedded code where contracts, strong typing, and tasking prevent classes of defects.
- Avionics flight software, rail interlocking, and embedded control where certification and contract checking are required.

## When to avoid
- You need a large mainstream hiring pool or rapid web/mobile framework ecosystems; Ada tooling centres on native safety-critical stacks.
- Mainstream web products and data science, where TypeScript/Python hiring and libraries dominate.

## Installation and setup
Install GNAT via Alire (or your distribution's GCC Ada packages), then verify the compiler:
```bash
gnat --version
# or install Alire, then:
alire toolchain install gnat_native
```

## Configuration and usage
A minimal Ada program (`hello.adb`):
```ada
with Ada.Text_IO; use Ada.Text_IO;
procedure Hello is
begin
   Put_Line ("Hello from Ada");
end Hello;
```

## Limitations and trade-offs
- Contracts and proofs cost specification effort; SPARK verification adds its own learning curve and tooling.
- The library/community ecosystem is small outside defence, aerospace, and rail niches.
- Compile-time contracts and exhaustive checks versus a small ecosystem and a compiler-centric toolchain.

## Security and trust
- Treat generated code and Alire dependencies as trusted build code; audit crates before linking them into certified builds.
- Pin the GNAT version for a project so all developers and CI use identical semantics and checks.

## Version notes
- Ada standards advance by edition (Ada 2022 is current); exact latest GNAT minor was not recorded (see unknowns).
- Set the language standard deliberately (`-gnat2022` or project files) when adopting new contract features.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The GNU GNAT page describes GNAT as a free Ada compiler integrated into GCC, which is distributed under GPLv3 licensing. | GNAT free compiler integrated into GCC (GPLv3) | 2026-12-11 |
| `ev-002` | The ISO catalogue entry for ISO/IEC 8652:2023 specifies the form and meaning of Ada programs to promote portability across systems. | ISO/IEC 8652:2023 Ada specification | 2026-12-11 |

**Unknowns:** The exact latest stable GNAT minor release was not recorded; check docs.adacore.com before pinning a compiler version.
