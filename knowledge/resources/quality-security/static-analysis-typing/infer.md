---
schema_version: "2.0.0"
id: "tech:infer"
record_revision: 2
kind: "developer_tool"
name: "Infer (Meta)"
aliases: ["meta-infer", "facebook-infer"]
summary: "Infer is Meta's static analysis tool that detects null dereferences, resource leaks, and other bugs in C++, Java, Kotlin, and Objective-C code."
primary_category: "quality-security"
subcategory: "static-analysis-typing"
tags: ["open-source", "security", "sast", "code-review", "cli-first", "ci-cd"]
maintainer:
  name: "Meta"
  type: "company"
  url: "https://fbinfer.com"
external_ids:
  github_repo: "facebook/infer"
links:
  official_site: "https://fbinfer.com"
  documentation: "https://github.com/facebook/infer/blob/main/README.md"
  repository: "https://github.com/facebook/infer"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/facebook/infer/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source static analyser from Meta."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos"]
languages: ["C++", "Java", "Objective-C", "Kotlin"]
software_status:
  state: "active"
  replaced_by: null
  note: "Capture build invocations (`infer -- <build command>`) and inspect issues in the `infer-out` report directory."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.3.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2015-06-11'
    - major: '1'
      status: current
      released_at: '2020-10-12'
fit:
  use_when:
    - statement: "A C++/Java/Kotlin codebase wants interprocedural bug-finding (null derefs, leaks, race-prone patterns) beyond compiler warnings."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Windows-only builds, interpreted-only stacks, or teams needing a hosted dashboard rather than a local CLI analyser."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Deep separation-logic analysis catches subtle bugs, balanced against build-capture setup and platform limits (Linux/macOS)."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:codeql"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Infer build-capture analysis with CodeQL query-based analysis."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:java"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Infer analyses Java/Kotlin code compiled with javac."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:cpp"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Infer analyses C++ code; Infer supports Java, C++, Objective-C, and C."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["workspace_read_write", "local_build_execution"]
  trust_notes: "Infer runs your build commands locally to capture compilation; only analyse trusted repositories and review infer-out reports."
evidence:
  - id: "ev-001"
    claim: "Infer is released on GitHub under the MIT license."
    source_url: "https://github.com/facebook/infer"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "The Infer repository documentation describes installing Infer and running it against a project's build commands."
    source_url: "https://github.com/facebook/infer/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official meta/infer release v1.3.0 confirms latest stable version 1.3.0."
    source_url: "https://github.com/meta/infer/releases/tag/v1.3.0"
    source_tier: "tier1_official_primary"
    version_scope: "1.3.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official meta/infer releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/meta/infer/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official meta/infer tags page lists tagged releases used for tracked-major lifecycle classification."
    source_url: "https://github.com/meta/infer/tags"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Infer README describes Infer as a static analysis tool for Java, C++, Objective-C, and C."
    source_url: "https://github.com/meta/infer/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Infer version was not pinned in this entry; check GitHub releases before pinning."
  - "Checker/language coverage varies across Infer releases and platforms; verify supported languages for your pinned version."
spec:
  interface: "cli"
  install_methods: ["homebrew", "binary_release"]
  primary_workflows: ["static_analysis", "bug_detection", "ci_analysis_gate"]
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Infer (Meta)

## Overview
Infer, developed by Meta, is a static analyser that works by running your build and capturing compiler invocations, then applying separation-logic checkers for issues such as null dereferences, resource leaks, and incorrect locking. It supports C/C++, Objective-C/Swift (partially), and Java/Kotlin.

## When to use
- Large C++/Java codebases where compiler warnings miss interprocedural null/lifetime bugs.
- CI jobs analysing a clean build's captured compilation database on Linux or macOS.

## When to avoid
- Windows-native build chains Infer does not support.
- Projects expecting instant, zero-setup analysis without a capturable build.

## Installation and setup
Install Infer for Linux or macOS from official releases (Homebrew shown):

```bash
brew install infer
infer --version
```

## Configuration and usage
Run Infer over the project's build command, then inspect results:

```
infer -- make -j4
# Inspect captured issues:
infer explore --results-dir infer-out
```

For Java, capture a `javac`/`gradle` build the same way and gate CI on `infer-out/report.json` issues.

## Limitations and trade-offs
- Build capture must succeed cleanly; flaky or distributed builds may not analyse as intended.
- Checker coverage differs per language; confirm your language/configuration is a supported Infer target.

## Security and trust
- Infer executes build commands from the analysed repo, so treat untrusted checkouts as untrusted code execution.
- Reports in `infer-out/` contain source-derived findings; handle them as sensitive artifacts.

## Version notes
- Infer versions are not pinned here; check release notes for checker/language support changes before upgrading CI images.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Infer is released on GitHub under the MIT license. | https://github.com/facebook/infer | 2026-12-11 |
| `ev-002` | The Infer repository documentation describes installing Infer and running it against a project's build commands. | https://github.com/facebook/infer/blob/main/README.md | 2026-12-11 |

**Unknowns:** Exact latest stable Infer version was not pinned in this entry; check GitHub releases before pinning. Checker/language coverage varies across Infer releases and platforms; verify supported languages for your pinned version.
