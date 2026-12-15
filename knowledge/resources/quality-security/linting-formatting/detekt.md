---
schema_version: "2.0.0"
id: "tech:detekt"
record_revision: 2
kind: "developer_tool"
name: "detekt"
aliases: ["detekt-gradle-plugin"]
summary: "detekt is a static code analysis tool for Kotlin that detects code smells, complexity issues, and style problems with a Gradle plugin and baseline support."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source", "linting", "code-review", "cli-first", "ci-cd", "local-first"]
maintainer:
  name: "detekt Contributors"
  type: "community"
  url: "https://detekt.dev"
external_ids:
  github_repo: "detekt/detekt"
links:
  official_site: "https://detekt.dev"
  documentation: "https://detekt.dev/docs/introduction/"
  repository: "https://github.com/detekt/detekt"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/detekt/detekt/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source Kotlin static analysis tool."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Kotlin", "Java"]
software_status:
  state: "active"
  replaced_by: null
  note: "Gradle plugin io.github.detekt; YAML config + baseline file suppress existing debt during adoption."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.23.8"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2019-08-13"
fit:
  use_when:
    - statement: "A Kotlin (Android/JVM) codebase wants smell/complexity/style analysis integrated into Gradle/CI with baseline-based adoption."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Pure Java codebases (use Checkstyle/Error Prone), or formatting-only needs (ktlint covers style formatting)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Kotlin-aware smell/complexity rules with Gradle-native adoption via baselines, balanced against rule tuning per project."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:ktlint"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare detekt smell/complexity analysis with ktlint's Kotlin formatting/style checks."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kotlin"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "detekt statically analyses Kotlin source in JVM/Android builds."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:gradle"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "detekt runs through its Gradle plugin and requires Gradle 6.8.3 or higher."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Maven"
  openssf_scorecard: null
  permissions_required: ["workspace_read"]
  trust_notes: "detekt statically analyses Kotlin source; custom rule sets are JVM code, so only load trusted rulesets in CI."
evidence:
  - id: "ev-001"
    claim: "detekt is released on GitHub under the Apache-2.0 license."
    source_url: "https://github.com/detekt/detekt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official detekt documentation describes the Gradle plugin, YAML configuration, rulesets, and baseline files."
    source_url: "https://detekt.dev/docs/introduction/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official detekt/detekt release v1.23.8 confirms latest stable version 1.23.8."
    source_url: "https://github.com/detekt/detekt/releases/tag/v1.23.8"
    source_tier: "tier1_official_primary"
    version_scope: "1.23.8"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official detekt/detekt releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/detekt/detekt/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official detekt documentation for running with the Gradle plugin states detekt requires Gradle 6.8.3 or higher."
    source_url: "https://detekt.dev/docs/gettingstarted/gradle/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable detekt version was not pinned in this entry; check Maven Central/GitHub releases before pinning."
  - "GroupId/plugin coordinates changed across detekt majors; verify for your Gradle version."
spec:
  interface: "cli"
  install_methods: ["gradle_plugin", "maven_plugin", "homebrew", "docker", "jar"]
  primary_workflows: ["linting", "static_analysis", "ci_lint_gate"]
  config_files: ["detekt.yml", "detekt-baseline.xml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# detekt

## Overview
detekt is a static code analysis tool for the Kotlin programming language. It inspects Kotlin (and some Java) sources for code smells, complexity, empty blocks, naming/style issues, and potential bugs, organised into rulesets configured by `detekt.yml`, with a baseline mechanism for adopting it in existing codebases.

## When to use
- Kotlin JVM/Android builds gating smells and complexity in Gradle and CI.
- Adopting analysis incrementally via `--create-baseline` without a big-bang cleanup.

## When to avoid
- Java-only projects, where Checkstyle/Error Prone fit better.
- Micro-formatting disagreements; ktlint owns pure formatting style.

## Installation and setup
Apply the Gradle plugin (or run the CLI jar):

```bash
// build.gradle.kts
plugins { id("io.github.detekt") version "<pinned>" }
./gradlew detekt
```

## Configuration and usage
Generate a config and baseline for adoption:

```
./gradlew detekt --auto-correct
./gradlew detektBaseline
# detekt.yml: build / complexity / style ruleset thresholds
```

Commit `detekt-baseline.xml` so only new issues fail the build; burn the baseline down over time.

## Limitations and trade-offs
- Thresholds (complexity, LongMethod) need per-module tuning to avoid noise.
- Detekt finds smells/patterns, not deep dataflow bugs; pair with tests/CodeQL for those.

## Security and trust
- detekt runs in the Gradle JVM; only apply trusted plugin/rule versions.
- Baseline entries are deferred debt: review them like TODOs, not permanent waivers.

## Version notes
- detekt plugin ids/coordinates changed across majors; pin plugin+Gradle versions and regenerate config on upgrade.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | detekt is released on GitHub under the Apache-2.0 license. | https://github.com/detekt/detekt | 2026-12-11 |
| `ev-002` | Official detekt documentation describes the Gradle plugin, YAML configuration, rulesets, and baseline files. | https://detekt.dev/docs/introduction/ | 2026-12-11 |

**Unknowns:** Exact latest stable detekt version was not pinned in this entry; check Maven Central/GitHub releases before pinning. GroupId/plugin coordinates changed across detekt majors; verify for your Gradle version.
