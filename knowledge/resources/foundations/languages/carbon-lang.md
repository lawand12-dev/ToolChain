---
schema_version: "2.0.0"
id: "tech:carbon-lang"
record_revision: 2
kind: "language"
name: "Carbon"
aliases: []
summary: "Experimental systems programming language from Google intended as a successor to C++ with safer syntax and C++ interoperability."
primary_category: "foundations"
subcategory: "languages"
tags: ["compiler", "systems-programming", "memory-safe", "cross-platform", "open-source"]
maintainer: {name: "Google", type: "company", url: "https://carbon-lang.dev/"}
external_ids: {github_repo: "carbon-language/carbon-lang"}
links:
  official_site: "https://carbon-lang.dev/"
  documentation: "https://github.com/carbon-language/carbon-language/blob/trunk/docs/README.md"
  repository: "https://github.com/carbon-language/carbon-lang"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source experimental language.", status: "verified", evidence_ids: ["ev-001"]}
platforms: ["linux", "macos", "cross-platform"]
languages: ["Carbon", "C++"]
software_status:
  state: "experimental"
  replaced_by: null
  note: "Carbon is explicitly experimental and not ready for production use."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "unversioned", latest_stable: null, lts: null, tracked_majors: [{major: "0", status: "current", released_at: null}]}
fit:
  use_when:
    - statement: "You work on large C++ codebases and want to evaluate a modern successor language with C++ interoperability."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You must ship production systems code today; Carbon documentation states it is experimental and not production-ready."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "A carefully designed C++ successor with strong safety goals versus experimental, unfinished tooling."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:cpp", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Carbon is designed as a successor to C++ with interoperability for existing C++ code.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:rust", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both target safe systems programming, but Carbon prioritises C++ migration over Rust adoption.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:llvm", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Carbon's README cites performance matching C++ using LLVM.", "status": "conditional", "evidence_ids": ["ev-003"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Carbon code compiles to native code; experimental toolchain bugs make it unsuitable for trusted production builds."}
evidence:
  - {"id": "ev-001", "claim": "The carbon-language/carbon-lang repository LICENSE states Carbon is distributed under the Apache License 2.0.", "source_url": "https://github.com/carbon-language/carbon-lang/blob/trunk/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The Carbon website describes Carbon as an experimental successor language to C++ from Google.", "source_url": "https://carbon-lang.dev/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "The official carbon-language/carbon-lang README describes Carbon as an experimental successor to C++ that works with existing C++ code.", "source_url": "https://github.com/carbon-language/carbon-lang/blob/trunk/README.md", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-15"}
unknowns:
  - "The exact latest experimental Carbon toolchain release was not recorded; Carbon is unversioned for production use."
  - "Which Carbon language features your codebase could adopt today was not recorded, as the language remains experimental."
spec:
  paradigms: ["imperative", "procedural"]
  typing_discipline: "static"
  memory_model: "Manual memory with lifetime and aliasing checks and no garbage collector"
  execution_modes: ["compiled"]
  standard_body: null
  package_ecosystems: []
  interop_targets: ["C++"]
  edition_or_spec: null
---

# Carbon

## Overview
Carbon is an experimental systems programming language from Google, designed as a successor to C++ for large codebases. Its goals include a simpler, safer syntax, per-value lifetimes and aliasing checks, and bidirectional interoperability with existing C++ so migration can be incremental. The project explicitly warns that Carbon is experimental and not ready for production use.

## When to use
- You work on large C++ codebases and want to evaluate a modern successor language with C++ interoperability.

## When to avoid
- You must ship production systems code today; Carbon documentation states it is experimental and not production-ready.

## Installation and setup
Carbon is built from the carbon-language repository; follow its getting-started guide, then verify the toolchain:
```bash
git clone https://github.com/carbon-language/carbon-lang.git
cd carbon-language && bazelisk build //toolchain/carbontool:main
bazel-bin/toolchain/carbontool/main --version
```

## Configuration and usage
A minimal Carbon program (experimental syntax may change between toolchain builds):
```carbon
package gameplay api;

fn Main() -> i32 {
  return 0;
}
```

## Limitations and trade-offs
- Carbon is experimental: language design, toolchain, and libraries are unfinished and changing.
- There is no stable release to pin for long-lived production code.
- A carefully designed C++ successor with strong safety goals versus experimental, unfinished tooling.

## Security and trust
- Carbon code compiles to native code; experimental toolchain bugs make it unsuitable for trusted production builds.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- Carbon has no production-stable release line; exact toolchain version was not recorded.
- Any evaluation should pin a specific upstream commit rather than expecting semver releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The carbon-language/carbon-lang repository LICENSE states Carbon is distributed under the Apache License 2.0. | github.com/carbon-language/carbon-lang/blob/trunk/LICENSE | 2026-12-11 |
| `ev-002` | The Carbon website describes Carbon as an experimental successor language to C++ from Google. | carbon-lang.dev | 2026-12-11 |

**Unknowns:** The exact latest experimental Carbon toolchain release was not recorded; Carbon is unversioned for production use. Which Carbon language features your codebase could adopt today was not recorded, as the language remains experimental.
