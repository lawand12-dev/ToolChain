---
schema_version: "2.0.0"
id: "tech:artichoke"
record_revision: 1
kind: "runtime_toolchain"
name: "Artichoke Ruby"
aliases: ["Artichoke"]
summary: "Experimental Ruby implementation written in Rust that embeds MRI-compatible Ruby for WebAssembly and embedded deployments."
primary_category: "foundations"
subcategory: "runtimes"
tags: ["runtime", "rust", "webassembly", "embedded"]
maintainer: {"name": "Artichoke community", "type": "community", "url": "https://github.com/artichoke/artichoke"}
external_ids: {"github_repo": "artichoke/artichoke"}
links:
  official_site: "https://artichoke.dev/"
  documentation: https://www.artichokeruby.org/
  repository: "https://github.com/artichoke/artichoke"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "Licence terms for the pinned Artichoke release were not recorded in this record; check the repository licence files.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "wasm", "cross-platform"]
languages: ["Ruby", "Rust"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Artichoke is an experimental, maintenance-paced project and is not presented upstream as a production replacement for MRI Ruby."
verification: {status: partially_verified, last_verified_at: '2026-12-11', review_interval_days: 180}
versions: {"scheme": "semver", "latest_stable": null, "lts": null, "tracked_majors": []}
fit:
  use_when:
    - statement: "You embed a Ruby interpreter written in Rust, or target WebAssembly, and accept experimental Ruby coverage."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a production Ruby runtime with full MRI compatibility and gem ecosystem support today."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Rust-based embedding and WebAssembly reach versus incomplete Ruby compatibility and slower development pace."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:ruby", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Artichoke executes Ruby programs as an alternative, experimental Ruby implementation.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:mruby", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "mruby is the mature lightweight embedded Ruby alternative; Artichoke targets MRI compatibility from Rust.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Embedded Ruby executes host-supplied code; sandbox untrusted scripts and pin the Artichoke release used in products."}
evidence:
  - {"id": "ev-001", "claim": "The artichoke/artichoke repository is the home of Artichoke Ruby, a Ruby implementation written in Rust.", "source_url": "https://github.com/artichoke/artichoke", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The Artichoke project site presents Artichoke as an embedded Ruby implementation aiming at MRI compatibility, including WebAssembly targets.", "source_url": "https://artichoke.dev/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "GitHub repository license metadata lists MIT for this project (accessed 2026-12-12).", "source_url": "https://github.com/artichoke/artichoke", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: Artichoke Ruby is MIT licensed per official repository README (some derived portions carry third-party licences noted per crate). (accessed 2026-12-12).", "source_url": "https://github.com/artichoke/artichoke", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:artichoke: links.documentation (source: https://github.com/artichoke/artichoke).'
    source_url: https://github.com/artichoke/artichoke
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "No SPDX identifier was recorded in this record; confirm the licence terms of your pinned Artichoke release in the repository."
  - "Which MRI Ruby features and gems your workload needs remain uncovered was not recorded; verify against the pinned release."
spec:
  role: "runtime"
  target_languages: ["Ruby"]
  install_methods: ["source_build", "cargo"]
  supported_specs: ["MRI-compatible Ruby (experimental coverage)", "WebAssembly embedding"]
  native_targets: ["linux-x64", "darwin-x64", "wasm32"]
---

# Artichoke Ruby

## Overview
Artichoke Ruby is an experimental implementation of the Ruby programming language written in Rust. It aims for compatibility with MRI Ruby while embedding cleanly into Rust applications and WebAssembly environments where a conventional Ruby build is impractical. Upstream presents the project as experimental rather than a production MRI replacement, and development proceeds at a maintenance pace. It suits embedders who value a Rust-native interpreter and can tolerate incomplete Ruby coverage.

## When to use
- You embed a Ruby interpreter written in Rust, or target WebAssembly, and accept experimental Ruby coverage.
- Prototyping embedded scripting from a Rust host where MRI cannot be linked directly.

## When to avoid
- You need a production Ruby runtime with full MRI compatibility and gem ecosystem support today.
- General server deployments where MRI, JRuby, or TruffleRuby already run the application.

## Installation and setup
Build Artichoke from source with Cargo, following the repository instructions for your platform:
```bash
git clone https://github.com/artichoke/artichoke.git
cd artichoke
cargo build --release
```

## Configuration and usage
Run a Ruby script with the built interpreter binary:
```ruby
total = (1..100).sum
puts "Hello from Artichoke Ruby #{total}"
```

## Limitations and trade-offs
- Ruby and gem coverage is incomplete compared with MRI; feature gaps must be tested per workload.
- Development pace is slower than mainstream Ruby implementations, so timelines are uncertain.
- Rust-based embedding and WebAssembly reach versus incomplete Ruby compatibility and slower development pace.

## Security and trust
- Embedded interpreters run whatever code the host loads; never expose Artichoke to untrusted scripts unsandboxed.
- Pin the exact Artichoke commit or release in products and rebuild audits on upgrade.

## Version notes
- Artichoke releases are infrequent; the exact latest stable release was not recorded.
- Treat each pinned build as the supported baseline, since upstream coverage changes between builds.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | artichoke/artichoke repository is the Artichoke Ruby project home | github.com/artichoke/artichoke | 2026-12-11 |
| `ev-002` | Artichoke site presents an embedded Ruby aiming at MRI compatibility | artichoke.dev | 2026-12-11 |

**Unknowns:** No SPDX identifier was recorded in this record; confirm the licence terms of your pinned Artichoke release in the repository. Which MRI Ruby features and gems your workload needs remain uncovered was not recorded; verify against the pinned release.
