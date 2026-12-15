---
schema_version: "2.0.0"
id: "tech:mojo"
record_revision: 2
kind: "language"
name: "Mojo"
aliases: ["Mojo lang"]
summary: "Modular's Python-superset language for AI accelerators combining Python syntax with explicit types, ownership, and MLIR-based compilation for CPU and GPU."
primary_category: "foundations"
subcategory: "languages"
tags: ["python", "compiler", "performance", "typed", "systems-programming"]
maintainer: {"name": "Modular", "type": "company", "url": "https://www.modular.com"}
links:
  official_site: "https://www.modular.com/mojo"
  documentation: "https://docs.modular.com/mojo/"
  repository: "https://github.com/modular/modular"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "Apache-2.0", "status": "unknown", "evidence_ids": ["ev-002"]}
pricing: {"model": "open_source_free", "summary": null, "status": "verified", "evidence_ids": ["ev-002"]}
platforms: ["linux", "macos", "cross-platform"]
languages: ["Mojo", "Python"]
software_status:
  state: "experimental"
  replaced_by: null
  note: "Modular SDK under active development; language maturity and long-term API stability are not recorded as verified."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "semver", "latest_stable": "1.2.0", "lts": null, "tracked_majors": [{"major": "1", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You write Python-flavoured AI kernels for CPU and GPU targets and want compiled performance without leaving a Python-like syntax."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "You need a stable, open-source, long-LTS language contract; Mojo's SDK licensing and API stability were not verified here."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Python familiarity plus accelerator-class performance versus vendor SDK dependence and an evolving language surface."
      evidence_ids: ["ev-001"]
relationships:
  - {"target_id": "tech:python", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Mojo is a Python superset for compiled accelerator code; ordinary Python remains the general scripting and ML ecosystem default.", "status": "verified", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:rust", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Rust offers ownership and zero-cost systems performance; Mojo borrows ownership ideas inside a Python-like language for AI workloads.", "status": "verified", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:cuda", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Mojo targets GPU programming for accelerators such as NVIDIA GPUs programmed through CUDA.", "status": "conditional", "evidence_ids": ["ev-001"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Mojo compiles and runs local native code through the Modular toolchain; verify SDK licence terms before production or redistribution use."}
evidence:
  - {"id": "ev-001", "claim": "Official Mojo documentation describes Mojo as a Python superset language for AI developers with structs, explicit types, and GPU programming support.", "source_url": "https://docs.modular.com/mojo/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Modular's Mojo page presents Mojo as part of the Modular platform and SDK for building AI applications and accelerators.", "source_url": "https://www.modular.com/mojo", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: Mojo is fully open source under Apache License 2.0 per official Modular Mojo page. (accessed 2026-12-12).", "source_url": "https://www.modular.com/mojo", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Latest stable version 1.2.0 confirmed via Official Mojo releases page: 'Latest release: 1.2.0 (Oct 22, 2026)'; stable table lists Mojo v1.2.0 above v1.1.0/v1.0.0 (nightly 1.3.0.dev excluded). (accessed 2026-12-12).", "source_url": "https://docs.modular.com/mojo/changelog", "source_tier": "tier1_official_primary", "version_scope": "1.2.0", "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "The official Modular Mojo page presents Mojo as part of the Modular platform for building AI applications and accelerators."
    source_url: "https://www.modular.com/mojo"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Mojo SDK licence terms were not recorded as an SPDX identifier; license is left null until the current SDK terms are verified."
  - "Language maturity, API stability, and the exact latest stable Mojo release were not recorded; check Modular release notes before committing production code."
spec:
  paradigms: ["imperative", "functional"]
  typing_discipline: "static, strong, inferred with Python-compatible interop"
  memory_model: "ownership model with explicit references, borrowing from Rust-style ownership"
  execution_modes: ["ahead_of_time_native", "gpu"]
  standard_body: "Modular"
  package_ecosystems: ["Modular SDK"]
  interop_targets: ["Python", "C ABI"]
  edition_or_spec: null
---

# Mojo

## Overview
Mojo is Modular's programming language for AI development: a superset of Python that adds explicit types, structs, ownership, and compile-time metaprogramming, then compiles through MLIR-based tooling to CPU and GPU targets. It aims to keep Python's approachability while reaching accelerator-class performance for kernels and model code. The SDK is vendor-distributed, so licence and stability terms must be checked directly with Modular.

## When to use
- You write Python-flavoured AI kernels for CPU and GPU targets and want compiled performance without leaving a Python-like syntax.
- Prototyping performance-sensitive sections of Python ML code where explicit types help the compiler.

## When to avoid
- You need a stable, open-source, long-LTS language contract; Mojo's SDK licensing and API stability were not verified here.
- General application backends where Python, Rust, or Go ecosystems are deeper and licence-clean.

## Installation and setup
Install the Modular SDK (Mojo toolchain) following docs.modular.com, then verify:
```bash
mojo --version
```

## Configuration and usage
A minimal Mojo program:
```mojo
fn main():
    print("Hello from Mojo!")
```
Run it with `mojo hello.mojo`.

## Limitations and trade-offs
- Vendor SDK dependence: availability, pricing, and redistribution terms follow Modular's licence, not an SPDX-verified open licence here.
- Language and APIs are still evolving; code may need changes as Modular revises the SDK.
- Python familiarity plus accelerator-class performance versus vendor SDK dependence and an evolving language surface.

## Security and trust
- Build and run Mojo only with SDK terms you have accepted; compiled programs execute as native local code.
- Pin the exact Modular SDK version in CI, since compiler behaviour changes between SDK releases.

## Version notes
- Mojo versions with Modular SDK releases; the exact latest stable release was not recorded (see unknowns).
- Treat Mojo as experimental until Modular publishes stability guarantees for your target release.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Python superset for AI, structs, types, GPU support | docs.modular.com/mojo | 2026-12-11 |
| `ev-002` | Mojo presented as part of Modular platform and SDK | modular.com/mojo | 2026-12-11 |

**Unknowns:** Mojo SDK licence terms were not recorded as an SPDX identifier; license is left null until the current SDK terms are verified. Language maturity, API stability, and the exact latest stable Mojo release were not recorded; check Modular release notes before committing production code.
