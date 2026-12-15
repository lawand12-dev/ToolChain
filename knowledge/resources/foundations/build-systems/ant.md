---
schema_version: "2.0.0"
id: "tech:ant"
record_revision: 2
kind: "runtime_toolchain"
name: "Apache Ant"
aliases: []
summary: "Java-based build tool driving compilation, packaging, and deployment through XML build files with a large library of built-in and contributed tasks."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source", "java", "ci-cd", "cli-first", "extensible"]
maintainer: {"name": "Apache Software Foundation", "type": "foundation", "url": "https://ant.apache.org"}
external_ids: {"github_repo": "apache/ant"}
links:
  official_site: "https://ant.apache.org"
  documentation: "https://ant.apache.org/manual/"
  repository: "https://github.com/apache/ant"
  changelog: "https://github.com/apache/ant/releases"
  pricing: null
  security_advisories: null
license: {"spdx": "Apache-2.0", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "Apache-2.0 licensed open-source software (Apache Ant).", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Java", "XML"]
software_status:
  state: "active"
  replaced_by: null
  note: "Predecessor of Maven/Gradle for Java builds; still maintained for legacy and custom build pipelines."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "major_minor", "latest_stable": "1.10.18", "lts": null, "tracked_majors": [{"major": "1", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You maintain legacy Java builds or need fine-grained XML task scripting for packaging/deploy steps around javac."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You are starting a Java project; Maven/Gradle provide dependency management Ant lacks natively."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Powerful task scripting and longevity versus verbose XML and no built-in dependency resolution."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:maven", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Maven superseded Ant for most Java projects by adding convention-based lifecycle and dependency management.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:gradle", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Gradle combines Ant-style tasks with incremental builds and dependency management in Groovy/Kotlin DSLs.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:java"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Ant is a Java-based build tool whose build files are executed by a Java runtime."
    status: "verified"
    evidence_ids: ["ev-002"]
security: {"execution_model": "local_code", "osv_ecosystem": "Maven", "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "build.xml tasks execute arbitrary commands; review imports/macros, and pin task libraries (Ivy/Jars) in version control."}
evidence:
  - {"id": "ev-001", "claim": "The apache/ant repository LICENSE states Apache Ant is distributed under the Apache License 2.0.", "source_url": "https://github.com/apache/ant/blob/master/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Apache Ant manual describes Ant as a Java-based build tool driven by XML build files (build.xml) with tasks and targets.", "source_url": "https://ant.apache.org/manual/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 1.10.18 confirmed via Official Apache Ant binary download page: all distribution links are apache-ant-1.10.18; Maven Central org.apache.ant:ant release 1.10.18 agrees. (accessed 2026-12-12).", "source_url": "https://ant.apache.org/bindownload.cgi", "source_tier": "tier1_official_primary", "version_scope": "1.10.18", "observed_at": "2026-12-12"}
unknowns:
  - "The exact latest stable Apache Ant minor (1.10.x) was not recorded; check ant.apache.org/bindownload.cgi before pinning."
spec:
  role: "task_runner"
  target_languages: ["Java", "XML"]
  install_methods: ["binary_distribution", "system_package_manager", "homebrew"]
  supported_specs: ["Ant XML build files (build.xml)", "Apache Ivy dependency tasks (optional)"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64"]
---

# Apache Ant

## Overview
Apache Ant is a Java-based build tool that executes tasks (javac, jar, copy, exec, tests) declared as targets in XML `build.xml` files. Without a built-in lifecycle or dependency manager, Ant is a flexible scripting engine that historically underpinned Java builds and still drives custom packaging/deploy pipelines. Dependency resolution comes from add-ons like Ivy; most new Java projects use Maven or Gradle instead. Build-system entries in this catalogue classify Ant with the CMake neighbour role (task_runner).

## When to use
- You maintain legacy Java builds or need fine-grained XML task scripting for packaging/deploy steps around javac.
- Legacy Java/ant+Ivy builds, intricate packaging steps, and CI glue where XML task composition is already invested.

## When to avoid
- You are starting a Java project; Maven/Gradle provide dependency management Ant lacks natively.
- New Java services — Maven or Gradle give dependency management, lifecycles, and incremental execution out of the box.

## Installation and setup
Install Ant from ant.apache.org or your package manager, then verify:
```bash
ant -version
```

## Configuration and usage
A minimal `build.xml` that compiles and packages a jar:
```xml
<project name="hello" default="jar" basedir=".">
  <target name="compile">
    <javac srcdir="src" destdir="build/classes" includeantruntime="false"/>
  </target>
  <target name="jar" depends="compile">
    <jar destfile="build/hello.jar" basedir="build/classes"/>
  </target>
</project>
```

## Limitations and trade-offs
- XML verbosity and property plumbing make large builds hard to read and refactor compared with Gradle DSLs.
- No dependency management by default forces Ivy or hand-rolled downloads, a common legacy pain point.
- Powerful task scripting and longevity versus verbose XML and no built-in dependency resolution.

## Security and trust
- Ant tasks can exec arbitrary shell commands; audit build.xml imports like code and run CI builds in sandboxed agents.
- Pin Ant and task-library versions; unpinned downloads at configure time are a supply-chain risk.

## Version notes
- Ant 1.10.x minors track JDK compatibility; exact latest stable minor was not recorded (see unknowns).
- Check JDK support matrices when upgrading; old task libraries often break before Ant core does.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The apache/ant repository LICENSE states Apache Ant is distributed under the Apache License 2.0. | Apache Ant distributed under Apache License 2.0 | 2026-12-11 |
| `ev-002` | Official Apache Ant manual describes Ant as a Java-based build tool driven by XML build files (build.xml) with tasks and targets. | ant.apache.org manual (build.xml tasks) | 2026-12-11 |

**Unknowns:** The exact latest stable Apache Ant minor (1.10.x) was not recorded; check ant.apache.org/bindownload.cgi before pinning.
