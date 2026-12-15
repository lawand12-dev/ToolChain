---
schema_version: "2.0.0"
id: "tech:checkstyle"
record_revision: 2
kind: "developer_tool"
name: "Checkstyle"
aliases: ["checkstyle"]
summary: "Checkstyle is a Java development tool that checks source code against configurable coding standards (Sun/Google styles) via a CLI and build-plugin integrations."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source", "java", "linting", "code-review", "cli-first", "ci-cd", "local-first", "gpl"]
maintainer:
  name: "Checkstyle Contributors"
  type: "community"
  url: "https://checkstyle.org"
external_ids:
  github_repo: "checkstyle/checkstyle"
links:
  official_site: "https://checkstyle.org"
  documentation: "https://checkstyle.org/config.html"
  repository: "https://github.com/checkstyle/checkstyle"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/checkstyle/checkstyle/security/advisories"
license:
  spdx: "LGPL-2.1-or-later"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "LGPL-2.1-or-later open-source Java style checker."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Java"]
software_status:
  state: "active"
  replaced_by: null
  note: "XML config selects checks; ships google_checks.xml / sun_checks.xml, runs as CLI jar or Maven/Gradle plugin."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 14.5.0
  lts: null
  tracked_majors: [{"major": "14", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "A Java codebase wants enforcement of a named coding standard (Google Java Style / Sun conventions) in build and CI."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Kotlin/other JVM languages (use detekt/ktlint), or teams preferring IDE-native linters only."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Mature, standardised Java style configs and build integrations, balanced against verbose XML configuration."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:ktlint"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Checkstyle Java checks with ktlint's Kotlin style enforcement."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:java"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Checkstyle analyses Java source files against XML-configured rules."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:pmd"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Checkstyle and PMD both analyse Java source code; Checkstyle focuses on style checks while PMD also detects code defects."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Maven"
  openssf_scorecard: null
  permissions_required: ["workspace_read"]
  trust_notes: "Checkstyle statically analyses Java source; custom checks/filters are Java code, so only use trusted configurations and jars in CI."
evidence:
  - id: "ev-001"
    claim: "Checkstyle is released on GitHub under the LGPL-2.1-or-later license (with GNU classpath-style terms in the repo)."
    source_url: "https://github.com/checkstyle/checkstyle"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Checkstyle documentation describes its checks, XML configuration, and command-line/build usage."
    source_url: "https://checkstyle.org/config.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official checkstyle/checkstyle release checkstyle-14.5.0 publishes Checkstyle 14.5.0."
    source_url: "https://github.com/checkstyle/checkstyle/releases/tag/checkstyle-14.5.0"
    source_tier: "tier1_official_primary"
    version_scope: "14.5.0"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Checkstyle version was not pinned in this entry; check Maven Central/GitHub releases before pinning."
  - "Whether google_checks or a custom config fits a codebase needs a per-project decision."
spec:
  interface: "cli"
  install_methods: ["jar", "maven_plugin", "gradle_plugin", "homebrew"]
  primary_workflows: ["linting", "ci_lint_gate"]
  config_files: ["checkstyle.xml", "google_checks.xml", "sun_checks.xml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Checkstyle

## Overview
Checkstyle helps Java developers write code adhering to a coding standard. It parses Java source and applies configurable checks (naming, imports, whitespace, design, size) selected in an XML configuration, shipped presets include Google and Sun conventions, and it integrates with Maven, Gradle, and IDEs.

## When to use
- Java services enforcing Google Java Style or a corporate standard with build-failing violations.
- Legacy Java codebases ratcheting style compliance in CI.

## When to avoid
- Kotlin/Scala sources inside JVM projects; use detekt/ktlint for those languages.
- Teams wanting zero-config formatting; Checkstyle is a checker, not primarily a formatter.

## Installation and setup
Run the all-in-one jar or a build plugin:

```bash
java -jar checkstyle-all.jar -c google_checks.xml src/main/java
# Maven: maven-checkstyle-plugin with configLocation google_checks.xml
```

## Configuration and usage
Select checks in XML and fail on violations:

```
<module name="Checker">
  <module name="TreeWalker">
    <module name="UnusedImports"/>
    <module name="LineLength"><property name="max" value="100"/></module>
  </module>
</module>
```

Tune suppression files for generated/legacy code instead of blanket disables.

## Limitations and trade-offs
- XML config is verbose; large rule sets are hard to review without tooling.
- Checks are style/structure oriented; they do not replace static-analysis bug finding (Error Prone/CodeQL).

## Security and trust
- Checkstyle parses source statically and needs no credentials for local runs.
- Custom check jars execute in the build JVM; audit them before CI use.

## Version notes
- Checkstyle releases add/rename checks; pin the jar/plugin version and re-baseline violations after upgrades.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Checkstyle is released on GitHub under the LGPL-2.1-or-later license (with GNU classpath-style terms in the repo). | https://github.com/checkstyle/checkstyle | 2026-12-11 |
| `ev-002` | Official Checkstyle documentation describes its checks, XML configuration, and command-line/build usage. | https://checkstyle.org/config.html | 2026-12-11 |

**Unknowns:** Exact latest stable Checkstyle version was not pinned in this entry; check Maven Central/GitHub releases before pinning. Whether google_checks or a custom config fits a codebase needs a per-project decision.
