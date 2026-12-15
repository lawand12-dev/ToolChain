---
schema_version: "2.0.0"
id: "tech:mruby"
record_revision: 2
kind: "runtime_toolchain"
name: "mruby"
aliases: []
summary: "Lightweight Ruby implementation designed for embedding in applications and resource-constrained environments with a small footprint."
primary_category: "foundations"
subcategory: "runtimes"
tags: ["runtime", "embedded", "open-source", "cross-platform"]
maintainer: {name: "mruby community", type: "community", url: "https://mruby.org/"}
external_ids: {github_repo: "mruby/mruby"}
links:
  official_site: "https://mruby.org/"
  documentation: "https://mruby.org/docs/documentation.html"
  repository: "https://github.com/mruby/mruby"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT-licensed open-source Ruby implementation.", status: "verified", evidence_ids: ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Ruby"]
software_status:
  state: "active"
  replaced_by: null
  note: "mruby targets embedding and constrained devices rather than full CRuby compatibility."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "4.1.1", lts: null, tracked_majors: [{major: "4", status: "current", released_at: "2026-12-04"}]}
fit:
  use_when:
    - statement: "You embed a small scripting language in a C application or device and want Ruby syntax with a tiny footprint."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need full CRuby compatibility, the full standard library, or mainstream gems; MRI Ruby fits better there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Tiny embeddable Ruby footprint versus partial CRuby compatibility and a limited standard library."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:ruby", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "mruby implements a Ruby-language subset for embedding, distinct from the MRI interpreter.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:luajit", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "LuaJIT is another embeddable scripting runtime, but targets Lua with JIT compilation instead of Ruby.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:c"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Embed mruby in C applications via linked or amalgamated mruby.c and mruby.h."
    status: "verified"
    evidence_ids: ["ev-005"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Embedded scripts run in-process; sandbox untrusted mruby code and expose only reviewed host bindings."}
evidence:
  - {"id": "ev-001", "claim": "The mruby/mruby repository LICENSE states mruby is distributed under the MIT license.", "source_url": "https://github.com/mruby/mruby/blob/master/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "mruby documentation describes mruby as a lightweight Ruby implementation for embedding in applications.", "source_url": "https://mruby.org/docs/documentation.html", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official mruby/mruby release 4.1.1 confirms latest stable version 4.1.1.", source_url: "https://github.com/mruby/mruby/releases/tag/4.1.1", source_tier: "tier1_official_primary", version_scope: "4.1.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official mruby/mruby releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/mruby/mruby/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official mruby README describes amalgamation into single mruby.c and mruby.h files for easy embedding in a C application, with gcc your_app.c mruby.c usage."
    source_url: "https://raw.githubusercontent.com/mruby/mruby/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable mruby minor was not recorded; check mruby.org before pinning an embedded build."
  - "Which CRuby features and gems your scripts require beyond the mruby subset was not recorded."
spec:
  role: "runtime"
  target_languages: ["Ruby"]
  install_methods: ["source_build", "system_package_manager"]
  supported_specs: ["mruby subset", "mrbgems"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64"]
---

# mruby

## Overview
mruby is a lightweight implementation of the Ruby language designed for embedding in C applications and resource-constrained environments. It implements a subset of Ruby with a small memory footprint and an mrbgems extension system, trading full CRuby compatibility for portability to microcontrollers and embedded products. It is used for device configuration, scripting hooks, and teaching.

## When to use
- You embed a small scripting language in a C application or device and want Ruby syntax with a tiny footprint.

## When to avoid
- You need full CRuby compatibility, the full standard library, or mainstream gems; MRI Ruby fits better there.

## Installation and setup
Build mruby from source on POSIX systems, then verify the interpreter:
```bash
git clone https://github.com/mruby/mruby.git
cd mruby && make -j
./bin/mruby -e 'puts "Hello from mruby"'
```

## Configuration and usage
Run a minimal mruby script:
```ruby
name = "mruby"
puts "Hello from #{name}"
3.times { |i| puts i }
```

## Limitations and trade-offs
- mruby implements a Ruby subset, so CRuby programs and gems often need porting.
- The standard library is intentionally small, with functionality added via mrbgems.
- Tiny embeddable Ruby footprint versus partial CRuby compatibility and a limited standard library.

## Security and trust
- Embedded scripts run in-process; sandbox untrusted mruby code and expose only reviewed host bindings.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- mruby ships semver releases; exact latest minor was not recorded.
- Pin the mruby build configuration, since included mrbgems change the available features.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The mruby/mruby repository LICENSE states mruby is distributed under the MIT license. | github.com/mruby/mruby/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | mruby documentation describes mruby as a lightweight Ruby implementation for embedding in applications. | mruby.org/docs/documentation.html | 2026-12-11 |

**Unknowns:** The exact latest stable mruby minor was not recorded; check mruby.org before pinning an embedded build. Which CRuby features and gems your scripts require beyond the mruby subset was not recorded.
