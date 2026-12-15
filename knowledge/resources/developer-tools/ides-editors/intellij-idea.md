---
schema_version: "2.0.0"
id: "tech:intellij-idea"
record_revision: 2
kind: "developer_tool"
name: "IntelliJ IDEA"
aliases: ["idea", "IntelliJ"]
summary: "JetBrains Java and JVM-focused IDE with deep refactoring, integrated debugger, build tools, and framework-aware code assistance for large codebases."
primary_category: "developer-tools"
subcategory: "ides-editors"
tags: ["editor", "java", "extensible", "lsp", "desktop"]
maintainer:
  name: "JetBrains"
  type: "company"
  url: "https://www.jetbrains.com"
external_ids:
  github_repo: "JetBrains/intellij-community"
links:
  official_site: "https://www.jetbrains.com/idea/"
  documentation: "https://www.jetbrains.com/help/idea/"
  repository: "https://github.com/JetBrains/intellij-community"
  changelog: "https://www.jetbrains.com/idea/whatsnew/"
license:
  spdx: Apache-2.0
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Proprietary JetBrains product with free and paid editions; exact current tier terms were not verified for this record."
  status: "unknown"
  tiers:
    - name: IntelliJ IDEA Ultimate
      price_usd_month: null
      summary: '$719.00 per user, per year; annual commercial subscription for individuals or organizations. New pricing from Feb 1, 2027: $785.00 per user, per year.'
    - name: All Products Pack
      price_usd_month: null
      summary: '$979.00 per user, per year; annual subscription for individuals or organizations. New pricing from Feb 1, 2027: $1,069.00 per user, per year; includes 16 tools.'
platforms: ["linux", "macos", "windows"]
languages: ["Java", "Kotlin"]
software_status:
  state: "active"
  note: "Proprietary JetBrains IDE; Community and Ultimate editions differ in framework support, so check edition terms before standardising."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2026.3.1"
  tracked_majors:
    - major: "2026"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "You develop Java or Kotlin services and want deep refactoring, navigation, an integrated debugger, and build-tool integration in one GUI.", evidence_ids: ["ev-002"]}
    - {statement: "Your codebase relies on framework-aware assistance for Spring, Jakarta EE, or similar JVM stacks.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a fully open-source editor binary or only edit small scripts in a terminal (prefer Neovim or VS Code).", evidence_ids: ["ev-002"]}
    - {statement: "Your team standardises on VS Code extensions and workflows that do not port to IntelliJ plugins.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Richest JVM-aware editing and refactoring, traded against a heavier footprint and JetBrains edition/licence terms.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:vscode", relation: "alternative_to", conditions: "Both are GUI IDEs/editors; IntelliJ IDEA is JVM-centric, VS Code is language-agnostic via extensions.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:java", relation: "works_with", conditions: "IntelliJ IDEA provides Java development support with editing, refactoring, and debugging tools.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:git", relation: "works_with", conditions: "IntelliJ IDEA integrates Git version control into its editor and project views.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["workspace_filesystem", "terminal_shell", "extension_subprocesses"]
  trust_notes: "Plugins and project build scripts run with user privileges; review imported project files and third-party plugins before opening untrusted projects."
evidence:
  - {id: "ev-001", claim: "JetBrains' official IntelliJ IDEA pages describe the IDE and its Community and Ultimate editions under JetBrains proprietary terms; no single SPDX licence covers the product.", source_url: "https://www.jetbrains.com/idea/", source_tier: "tier1_official_primary", version_scope: "current editions", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official JetBrains documentation covers editing, refactoring, debugging, build tools, and IDE settings for IntelliJ IDEA.", source_url: "https://www.jetbrains.com/help/idea/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official JetBrains page listing IntelliJ IDEA release changes and new-version highlights.", source_url: "https://www.jetbrains.com/idea/whatsnew/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-004", "claim": "Latest stable version 2026.3.1 confirmed via Official JetBrains IntelliJ IDEA download page: 'Version: 2026.3.1, Build: 263.8311.190'. (accessed 2026-12-12).", "source_url": "https://www.jetbrains.com/idea/download/", "source_tier": "tier1_official_primary", "version_scope": "2026.3.1", "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Official pricing page states: Free unified download includes former Community Edition functionality plus 30-day Ultimate trial; Ultimate is a paid subscription per JetBrains pages. (accessed 2026-12-12).", "source_url": "https://www.jetbrains.com/idea/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-006"
    claim: "Official JetBrains/intellij-community LICENSE.txt states IntelliJ IDEA open-source builds consist of software subject to the Apache 2.0 License."
    source_url: "https://raw.githubusercontent.com/JetBrains/intellij-community/HEAD/LICENSE.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: context draft applied to tech:intellij-idea: pricing.tiers (source: https://www.jetbrains.com/idea/buy/?section=commercial&billing=yearly&special-offers=discounts).'
    source_url: https://www.jetbrains.com/idea/buy/?section=commercial&billing=yearly&special-offers=discounts
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version number and Community versus Ultimate feature boundaries were not verified as a pinned release on 2026-12-11."
  - "Openssf score and advisory posture were not verified for this record."
spec:
  interface: "gui"
  install_methods: ["installer", "homebrew", "snap", "jetbrains_toolbox"]
  primary_workflows: ["code_editing", "refactoring", "debugging", "build_and_test", "framework_navigation"]
  config_files: [".idea/", "~/.config/JetBrains/"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: true
---

# IntelliJ IDEA

## Overview

IntelliJ IDEA is JetBrains' flagship IDE for Java and the wider JVM. It combines a polyglot editor with static analysis, refactoring, an integrated debugger and profiler hooks, build-tool integration (Maven/Gradle), version control, and database tooling. The Community Edition covers core JVM development, while the paid Ultimate Edition adds framework and enterprise tooling.

## When to use

- You develop Java or Kotlin services and want deep refactoring, navigation, an integrated debugger, and build-tool integration in one GUI.
- Your codebase relies on framework-aware assistance for Spring, Jakarta EE, or similar JVM stacks.

## When to avoid

- You need a fully open-source editor binary or only edit small scripts in a terminal (prefer Neovim or VS Code).
- Your team standardises on VS Code extensions and workflows that do not port to IntelliJ plugins.

## Installation and setup

Install the desktop application from JetBrains or Homebrew (macOS):

```bash
brew install --cask intellij-idea
idea --version
```

## Configuration and usage

Keep per-project settings in `.idea/` only for shared run configurations; open a project and define a compound run configuration in the IDE UI. A minimal shared example is a Maven wrapper command:

```bash
./mvnw -q test
./gradlew test
```

Prefer the Gradle/Maven wrapper committed in the repository over IDE-bundled tool versions so CI and local runs match.

## Limitations and trade-offs

- Heavier memory footprint than lightweight editors; large monorepos need indexing time and RAM.
- Best value is on the JVM; polyglot non-JVM work often still uses VS Code or Neovim alongside it.
- Ultimate-only features create edition differences that must be documented for contributors.

## Security and trust

- Review `.idea/` workspace files and run configurations from cloned repositories before executing them; they can invoke arbitrary commands.
- Only install plugins from trusted publishers; plugins execute inside the IDE process with user privileges.

## Version notes

- Exact latest stable version was not pinned for this record; check the official download page for the current release before pinning in documentation.
- JetBrains licence terms differ between Community and Ultimate editions and are not represented by an SPDX identifier here.

## Sources and unknowns

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official IntelliJ IDEA site and terms | www.jetbrains.com | 2026-12-11 |
| `ev-002` | Official IntelliJ IDEA documentation | www.jetbrains.com | 2026-12-11 |
| `ev-003` | Official IntelliJ IDEA changelog | www.jetbrains.com | 2026-12-11 |

**Unknowns:** Exact latest stable version number and Community versus Ultimate feature boundaries were not verified as a pinned release on 2026-12-11. Openssf score and advisory posture were not verified for this record.
