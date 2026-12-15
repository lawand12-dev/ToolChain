---
schema_version: "2.0.0"
id: "tech:jazzer"
record_revision: 3
kind: "developer_tool"
name: "Jazzer"
aliases: ["jazzer-fuzzer"]
summary: "Jazzer is a coverage-guided, in-process fuzzer for the JVM developed by Code Intelligence that fuzzes Java and Kotlin APIs with libFuzzer-style guidance."
primary_category: "quality-security"
subcategory: "fuzzing"
tags: ["open-source", "security", "testing", "java", "cli-first", "local-first", "debugging"]
maintainer:
  name: "Code Intelligence"
  type: "company"
  url: "https://github.com/CodeIntelligenceTesting/jazzer"
external_ids:
  github_repo: "CodeIntelligenceTesting/jazzer"
links:
  official_site: null
  documentation: https://code-intelligence.com
  repository: "https://github.com/CodeIntelligenceTesting/jazzer"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/CodeIntelligenceTesting/jazzer/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source JVM fuzzer; Code Intelligence also sells a separate commercial fuzzing product."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Java", "Kotlin"]
software_status:
  state: "active"
  replaced_by: null
  note: "Based on libFuzzer concepts for the JVM; distributed via Maven Central (com.code-intelligence:jazzer) and the official repository."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.30.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2021-02-09"
fit:
  use_when:
    - statement: "A Java/Kotlin team needs coverage-guided in-process fuzzing of its own JVM APIs, parsers, and deserializers."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Non-JVM codebases, or teams unwilling to write FuzzTargetJunit/FuzzedDataProvider entry points for their own code."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "libFuzzer-style coverage guidance on the JVM, balanced against JVM/JDK version constraints and entry-point boilerplate."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:java"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Jazzer fuzz targets are Java/Kotlin classes executed on a JVM with Jazzer's coverage instrumentation."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:libfuzzer"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Jazzer is a JVM coverage-guided fuzzer based on libFuzzer's in-process design, so libFuzzer is its native-code analogue."
    status: "conditional"
    evidence_ids: ["ev-002"]

  - target_id: "tech:oss-fuzz"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Jazzer supports OSS-Fuzz for continuous JVM fuzzing."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write"]
  trust_notes: "Run on test builds, not production binaries: Jazzer feeds mutated inputs to your own JVM classes locally; fuzz only code you own or are authorised to test, in a sandbox."
evidence:
  - id: "ev-001"
    claim: "The Jazzer GitHub repository is released under the Apache-2.0 license."
    source_url: "https://github.com/CodeIntelligenceTesting/jazzer"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "The Jazzer repository describes Jazzer as a coverage-guided, in-process fuzzer for the JVM developed by Code Intelligence, based on libFuzzer."
    source_url: "https://github.com/CodeIntelligenceTesting/jazzer"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official CodeIntelligenceTesting/jazzer release v0.30.0 confirms latest stable version 0.30.0 published 2026-02-24."
    source_url: https://github.com/CodeIntelligenceTesting/jazzer/releases/tag/v0.30.0
    source_tier: "tier1_official_primary"
    version_scope: "0.30.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official Jazzer repository and README document JVM fuzzing installation and usage."
    source_url: https://github.com/CodeIntelligenceTesting/jazzer
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official CodeIntelligenceTesting/jazzer releases publish the 0.x release history used for tracked majors."
    source_url: https://github.com/CodeIntelligenceTesting/jazzer/releases
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Jazzer README documents OSS-Fuzz support for Java, Kotlin, and other JVM languages."
    source_url: https://github.com/CodeIntelligenceTesting/jazzer#oss-fuzz
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-15"
unknowns:
  - "Supported JDK/JVM versions and JUnit-platform integration details vary by release; verify against your build."
spec:
  interface: "cli"
  install_methods: ["maven", "git_clone"]
  primary_workflows: ["jvm_fuzzing", "coverage_guided_fuzzing", "crash_reproduction"]
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---
# Jazzer
## Overview
Jazzer is a coverage-guided, in-process fuzzer for the JVM from Code Intelligence, based on libFuzzer. You write a fuzz target taking a `FuzzedDataProvider`, and Jazzer mutates inputs against your Java/Kotlin code, using coverage feedback to explore paths and reporting crashes, hangs, and other findings.
## When to use
- Fuzzing your own Java/Kotlin parsers, deserializers, and APIs in local or CI runs.
- Teams wanting libFuzzer-style guidance without leaving the JVM ecosystem.
## When to avoid
- Non-JVM targets, or codebases where writing fuzz-target entry points is not feasible.
- Production JVM services: never point Jazzer at live production processes.
## Installation and setup
Add Jazzer from Maven Central (`com.code-intelligence:jazzer`) or build from the official repository:

```bash
git clone https://github.com/CodeIntelligenceTesting/jazzer.git
# or pin the Maven artifact in your build.gradle/pom.xml
```
## Configuration and usage
Write a fuzz target and run it with the Jazzer driver against a seed corpus:

```java
import com.code_intelligence.jazzer.api.FuzzedDataProvider;
public class FuzzTarget {
  public static void fuzzerTestOneInput(FuzzedDataProvider data) {
    // Feed generated values to the own-code API under test here.
  }
}
```

```bash
java -cp .:jazzer.jar --instrumentation_includes=com.example.** \
  ./jazzer_driver --fuzzing_engine=libfuzzer \
  --cp=fuzz_target.jar --target_class=com.example.FuzzTarget corpus/
```
## Limitations and trade-offs
- JVM-only: native/native-image targets need a different engine.
- JDK version support and JUnit integration shift between releases; pin versions in CI.
## Security and trust
- Run on test builds, not production binaries: Jazzer executes mutated inputs in-process on your JVM, so sandbox runs and cap CPU/memory.
- Fuzz only classes you own or are authorised to test; treat corpora/crash inputs as potentially sensitive test data.
## Version notes
- Jazzer releases track JVM/JDK compatibility; read release notes before upgrading.
- `latest_stable` is pinned to 0.30.0 from the official CodeIntelligenceTesting/jazzer release tag.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The Jazzer GitHub repository is released under the Apache-2.0 license. | https://github.com/CodeIntelligenceTesting/jazzer | 2026-12-11 |
| `ev-002` | The Jazzer repository describes Jazzer as a coverage-guided, in-process fuzzer for the JVM developed by Code Intelligence, based on libFuzzer. | https://github.com/CodeIntelligenceTesting/jazzer | 2026-12-11 |

**Unknowns:** Supported JDK/JVM versions and JUnit-platform integration details vary by release; verify against your build.
