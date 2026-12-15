---
schema_version: "2.0.0"
id: "tech:jruby"
record_revision: 2
kind: "runtime_toolchain"
name: "JRuby"
aliases: []
summary: "Ruby implementation for the Java Virtual Machine providing JVM-compatible execution, Java library interop, and thread-based concurrency for Ruby programs."
primary_category: "foundations"
subcategory: "runtimes"
tags: ["runtime", "java", "cross-platform"]
maintainer: {name: "JRuby team", type: "community", url: "https://www.jruby.org/"}
external_ids: {github_repo: "jruby/jruby"}
links:
  official_site: "https://www.jruby.org/"
  documentation: "https://www.jruby.org/documentation"
  repository: "https://github.com/jruby/jruby"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "GPL-2.0-only", status: "unknown", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "JRuby is offered under a triple EPL/GPL/LGPL licence choice; no single pricing/licence model was recorded.", status: "unknown", evidence_ids: ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Ruby", "Java"]
software_status:
  state: "active"
  replaced_by: null
  note: "JRuby runs Ruby programs on the JVM, giving direct access to Java libraries and true OS threads for Ruby code."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"10.1.3.1","lts":null,"tracked_majors":[{"major":"9","status":"supported","released_at":"2016-01-30"},{"major":"10","status":"current","released_at":"2025-04-14"}]}
fit:
  use_when:
    - statement: "You run Ruby code that must call Java libraries from the same process, or need JVM threading/GC behaviour for Ruby workloads."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need MRI-compatible C extensions and gems, or the fastest Ruby startup; CRuby fits better there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Full JVM/Java interop and threading versus missing many native-extension gems and slower startup than CRuby."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:ruby", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "JRuby is an alternative Ruby implementation aiming for Ruby language compatibility on the JVM.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:jvm", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "JRuby compiles/runs Ruby on a Java Virtual Machine, using JVM libraries and threads directly.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:truffleruby"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "TruffleRuby is an alternative Ruby implementation targeting GraalVM; JRuby targets the JVM with direct Java interop."
    status: "conditional"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: null, openssf_scorecard: null, permissions_required: ["filesystem_read_write"], trust_notes: "JRuby executes Ruby and Java code with host privileges and classpath access; audit gems and jars before loading them."}
evidence:
  - {id: "ev-001", claim: "The jruby/jruby repository presents JRuby under a triple EPL/GPL/LGPL licence choice, so no single SPDX identifier covers it.", source_url: "https://github.com/jruby/jruby", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "JRuby documentation describes JRuby as a Ruby implementation for the JVM with Java integration for Ruby programs.", source_url: "https://www.jruby.org/documentation", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official jruby/jruby release 10.1.3.1 confirms latest stable version 10.1.3.1.", source_url: "https://github.com/jruby/jruby/releases/tag/10.1.3.1", source_tier: "tier1_official_primary", version_scope: "10.1.3.1", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official jruby/jruby COPYING file states JRuby is released under a tri EPL/GPL/LGPL licence choice.", source_url: "https://raw.githubusercontent.com/jruby/jruby/HEAD/COPYING", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-005", "claim": "Official pricing page states: Repo Licence section: JRuby is licensed under a tri EPL/GPL/LGPL license (EPL 2.0 OR GPL 2 OR LGPL 2.1); no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/jruby/jruby", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-006"
    claim: "Official jruby/jruby releases page publishes the 10.x release history used for tracked majors."
    source_url: "https://github.com/jruby/jruby/releases"
    source_tier: "tier1_official_primary"
    version_scope: "10.x"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official jruby/jruby releases page lists versioned JRuby releases."
    source_url: "https://github.com/jruby/jruby/releases"
    source_tier: "tier1_official_primary"
    version_scope: "10.x"
    observed_at: "2026-12-15"
unknowns:
  - "No SPDX identifier was recorded: JRuby uses a triple EPL-2.0/GPL-2.0/LGPL-2.1 choice at the recipient's option."
  - "The exact latest stable JRuby minor was not recorded; check jruby.org downloads before pinning."
spec:
  role: "runtime"
  target_languages: ["Ruby"]
  install_methods: ["system_package_manager", "jruby_installer", "rbenv"]
  supported_specs: ["Ruby compatibility", "JVM bytecode"]
  native_targets: ["linux-x64", "darwin-x64", "windows-x64"]
---

# JRuby

## Overview
Ruby implementation for the Java Virtual Machine providing JVM-compatible execution, Java library interop, and thread-based concurrency for Ruby programs. JRuby runs Ruby programs on the JVM, giving direct access to Java libraries and true OS threads for Ruby code.

## When to use
- You run Ruby code that must call Java libraries from the same process, or need JVM threading/GC behaviour for Ruby workloads.

## When to avoid
- You need MRI-compatible C extensions and gems, or the fastest Ruby startup; CRuby fits better there.

## Installation and setup
Install a JDK, then JRuby, and verify jruby:
```bash
sudo apt install -y default-jdk
jruby --version
ruby --version
```

## Configuration and usage
A minimal JRuby script calling back into Java:
```ruby
java_import 'java.lang.System'
puts "Hello from JRuby"
puts System.getProperty('java.version')
```

## Limitations and trade-offs
- Gems with C extensions often do not work on JRuby; pure-Ruby/Java gems are safest.
- Startup and memory footprint follow JVM norms, which can exceed CRuby for small scripts.
- Full JVM/Java interop and threading versus missing many native-extension gems and slower startup than CRuby.

## Security and trust
- JRuby executes Ruby and Java code with host privileges and classpath access; audit gems and jars before loading them.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- JRuby majors track Ruby compatibility lines (for example 9.4.x for Ruby 3.x); pin both JRuby and JDK versions.
- Exact latest stable release was not recorded in this record (see unknowns); verify before pinning in production.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The jruby/jruby repository presents JRuby under a triple EPL/GPL/LGPL licence choice, so no single SPDX identifier covers it. | github.com/jruby/jruby | 2026-12-11 |
| `ev-002` | JRuby documentation describes JRuby as a Ruby implementation for the JVM with Java integration for Ruby programs. | www.jruby.org/documentation | 2026-12-11 |

**Unknowns:** No SPDX identifier was recorded: JRuby uses a triple EPL-2.0/GPL-2.0/LGPL-2.1 choice at the recipient's option. The exact latest stable JRuby minor was not recorded; check jruby.org downloads before pinning.
