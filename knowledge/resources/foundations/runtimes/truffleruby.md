---
schema_version: "2.0.0"
id: "tech:truffleruby"
record_revision: 2
kind: "runtime_toolchain"
name: "TruffleRuby"
aliases: ["TruffleRuby Ruby implementation"]
summary: "High-performance Ruby implementation on the GraalVM Truffle framework that compiles Ruby to native code for fast server-side execution."
primary_category: "foundations"
subcategory: "runtimes"
tags: ["runtime", "performance", "cross-platform", "compiler"]
maintainer: {"name": "Oracle TruffleRuby team", "type": "company", "url": "https://www.graalvm.org/"}
external_ids: {"github_repo": "oracle/truffleruby"}
links:
  official_site: "https://www.graalvm.org/languages/ruby/"
  documentation: "https://github.com/oracle/truffleruby/blob/master/doc/user/getting-started.md"
  repository: "https://github.com/oracle/truffleruby"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "EPL-2.0 OR GPL-2.0-only OR LGPL-2.1-only", "status": "unknown", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "Licence terms for the pinned TruffleRuby release were not recorded in this record; check the repository licence files.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Ruby"]
software_status:
  state: "active"
  replaced_by: null
  note: "TruffleRuby is an actively developed Ruby implementation produced by the GraalVM project at Oracle."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme": "semver", "latest_stable": "40.1.1", "lts": null, "tracked_majors": [{"major": "40", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You run long-lived Ruby server workloads where GraalVM ahead-of-time compilation and fast peak performance outweigh startup cost."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need short-lived CLI scripts, maximum C-extension compatibility, or instant startup; MRI Ruby fits better there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "High peak throughput from Truffle compilation versus warm-up time and narrower native-extension compatibility than MRI."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:ruby", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "TruffleRuby executes Ruby programs as an alternative implementation of the Ruby language.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:jruby", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "JRuby is the JVM-based alternative Ruby implementation; TruffleRuby targets GraalVM native compilation.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:graalvm", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "TruffleRuby is built on the GraalVM Truffle framework and distributed with GraalVM releases.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "TruffleRuby executes Ruby code and native extensions locally; pin the GraalVM release and audit gems like any Ruby runtime."}
evidence:
  - {"id": "ev-001", "claim": "The oracle/truffleruby repository is the home of the TruffleRuby project, a high-performance implementation of Ruby at the GraalVM project.", "source_url": "https://github.com/oracle/truffleruby", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "GraalVM language documentation presents Ruby support via TruffleRuby for running and compiling Ruby applications on GraalVM.", "source_url": "https://www.graalvm.org/languages/ruby/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 40.1.1 confirmed via Official TruffleRuby GitHub releases: 'TruffleRuby 40.1.1' marked Latest (tag graal-40.1.1). (accessed 2026-12-12).", "source_url": "https://github.com/oracle/truffleruby/releases", "source_tier": "tier1_official_primary", "version_scope": "40.1.1", "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: Licence section: made available under EPL version 2.0, or GPL version 2, or LGPL version 2.1; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/truffleruby/truffleruby", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official TruffleRuby LICENCE.md states TruffleRuby is available under Eclipse Public License version 2.0, or GNU General Public License version 2, or GNU Lesser General Public License version 2.1."
    source_url: "https://raw.githubusercontent.com/oracle/truffleruby/HEAD/LICENCE.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "No SPDX identifier was recorded in this record; confirm the licence terms of your pinned TruffleRuby release in the repository."
  - "Which C extensions and gems your application needs were not recorded; verify compatibility against the pinned release."
spec:
  role: "runtime"
  target_languages: ["Ruby"]
  install_methods: ["release_archive", "system_package_manager"]
  supported_specs: ["Ruby language compatibility", "GraalVM Truffle framework"]
  native_targets: ["linux-x64", "linux-arm64", "darwin-x64", "windows-x64"]
---

# TruffleRuby

## Overview
TruffleRuby is a high-performance implementation of the Ruby programming language built on the GraalVM Truffle framework. It interprets Ruby on Truffle and lets the Graal compiler optimise hot code to native machine code, with ahead-of-time compilation available for server deployments. It targets long-running Ruby applications that benefit from peak throughput more than fast startup. TruffleRuby is produced by Oracle as part of the GraalVM project.

## When to use
- You run long-lived Ruby server workloads where GraalVM ahead-of-time compilation and fast peak performance outweigh startup cost.
- Ruby services profiled to benefit from JIT and AOT native compilation on GraalVM.

## When to avoid
- You need short-lived CLI scripts, maximum C-extension compatibility, or instant startup; MRI Ruby fits better there.
- Workloads depending on unported native gems or MRI-specific internals.

## Installation and setup
Install a GraalVM release with Ruby support from graalvm.org, then confirm the interpreter:
```bash
# Download a GraalVM release with Ruby support from https://www.graalvm.org/
ruby --version
```

## Configuration and usage
Run a Ruby script with the TruffleRuby interpreter:
```ruby
total = (1..1_000_000).sum
puts "Hello from TruffleRuby #{total}"
```

## Limitations and trade-offs
- Warm-up and AOT build steps can dominate for short-lived processes; measure startup separately from peak throughput.
- Native C-extension and gem compatibility is narrower than MRI Ruby; test the full dependency set.
- High peak throughput from Truffle compilation versus warm-up time and narrower native-extension compatibility than MRI.

## Security and trust
- TruffleRuby runs Ruby code and gems with local privileges; apply the same gem review as MRI deployments.
- Pin the exact GraalVM and TruffleRuby release per deployment and track GraalVM security updates.

## Version notes
- TruffleRuby releases track GraalVM releases; the exact latest stable release was not recorded.
- Ruby language coverage advances per GraalVM release; confirm features against your pinned release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | oracle/truffleruby repository is the TruffleRuby project home | github.com/oracle/truffleruby | 2026-12-11 |
| `ev-002` | GraalVM documentation presents Ruby support via TruffleRuby | graalvm.org/languages/ruby | 2026-12-11 |

**Unknowns:** No SPDX identifier was recorded in this record; confirm the licence terms of your pinned TruffleRuby release in the repository. Which C extensions and gems your application needs were not recorded; verify compatibility against the pinned release.
