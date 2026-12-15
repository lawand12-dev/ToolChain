---
schema_version: "2.0.0"
id: "tech:eclipse"
record_revision: 2
kind: "developer_tool"
name: "Eclipse IDE"
aliases: ["Eclipse"]
summary: "Eclipse Foundation extensible IDE and Eclipse Platform built around OSGi plug-ins, best known for Java development with debuggers, refactoring, and many language toolkits."
primary_category: "developer-tools"
subcategory: "ides-editors"
tags: ["open-source", "editor", "java", "extensible", "lsp", "desktop", "cross-platform"]
maintainer:
  name: "Eclipse Foundation"
  type: "foundation"
  url: "https://www.eclipse.org"
external_ids:
  github_repo: "eclipse-platform/eclipse.platform"
links:
  official_site: "https://www.eclipse.org/ide/"
  documentation: "https://help.eclipse.org/docs/"
  repository: "https://github.com/eclipse-platform/eclipse.platform"
license:
  spdx: "EPL-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "EPL-2.0-licensed open-source IDE from the Eclipse Foundation."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["Java"]
software_status:
  state: "active"
  note: "Mature OSGi-based platform behind Java, C/C++, and modelling toolkits; distributions differ in bundled plug-ins."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2026-12"
  tracked_majors: [{"major": "2026", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You develop Java in a team that uses Eclipse Platform plug-ins, JDT tooling, or OSGi-based internal tools.", evidence_ids: ["ev-002"]}
    - {statement: "You need a free GUI IDE with integrated debugging, refactoring, and Maven or Gradle build support.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want a lightweight editor for a five-minute edit; Eclipse starts a full workspace and index.", evidence_ids: ["ev-002"]}
    - {statement: "Your stack is polyglot and your team standardises on IntelliJ IDEA or VS Code workflows.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Deep OSGi plug-in extensibility and mature Java tooling, traded against workspace complexity and a heavier footprint than lightweight editors.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:intellij-idea", relation: "alternative_to", conditions: "Both are GUI IDEs with strong Java support; Eclipse is EPL-2.0 and plug-in based, IntelliJ uses JetBrains proprietary editions.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:vscode", relation: "alternative_to", conditions: "Both are extensible GUI editors; Eclipse is a Java-centric OSGi platform, VS Code is a language-agnostic extension host.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:netbeans", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Both are Java integrated development environments, with Eclipse using an OSGi plug-in platform and NetBeans using a modular NetBeans Platform.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["workspace_filesystem", "terminal_shell", "extension_subprocesses"]
  trust_notes: "Eclipse plug-ins and workspace build files execute with user privileges; only install plug-ins from trusted update sites and review imported projects."
evidence:
  - {id: "ev-001", claim: "The official Eclipse Platform repository publishes Eclipse software under the Eclipse Public License 2.0 terms.", source_url: "https://github.com/eclipse-platform/eclipse.platform", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Eclipse IDE documentation covers the workbench, Java development tooling, debugging, and workspace configuration.", source_url: "https://help.eclipse.org/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 2026-12 confirmed via Official Eclipse downloads page: 'Eclipse IDE 2026-12 R Packages' / 'Try the Eclipse Installer 2026-12 R'. See caveats (release-train naming). (accessed 2026-12-12).", "source_url": "https://www.eclipse.org/downloads/packages/", "source_tier": "tier1_official_primary", "version_scope": "2026-12", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check eclipse.org/ide before citing one."
  - "Individual Eclipse plug-ins may carry licences other than EPL-2.0; check each plug-in before redistributing a custom distribution."
spec:
  interface: "gui"
  install_methods: ["installer", "homebrew", "winget", "tarball"]
  primary_workflows: ["code_editing", "java_development", "debugging", "refactoring", "build_and_test"]
  config_files: [".project", ".classpath", ".settings/"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: true
---

# Eclipse IDE

## Overview
Eclipse IDE is the Eclipse Foundation's extensible development platform: an OSGi-based workbench where language toolkits plug in as features. It is best known for Java development through JDT, with integrated refactoring, debugging, and version-control support, but the same platform hosts tooling for C/C++, web, and modelling workspaces.

## When to use
- You develop Java in a team that uses Eclipse Platform plug-ins, JDT tooling, or OSGi-based internal tools.
- You need a free GUI IDE with integrated debugging, refactoring, and Maven or Gradle build support.

## When to avoid
- You want a lightweight editor for a five-minute edit; Eclipse starts a full workspace and index.
- Your stack is polyglot and your team standardises on IntelliJ IDEA or VS Code workflows.

## Installation and setup
Download the Eclipse Installer package for your Java stack (Homebrew shown), then verify the launcher:
```bash
brew install --cask eclipse-ide
eclipse-ide --version
```

## Configuration and usage
Shared project metadata lives in versioned files; builds should go through the committed wrapper so IDE and CI match:
```bash
./mvnw -q test
# workspace metadata: .project, .classpath, .settings/ (commit only shared settings)
```

## Limitations and trade-offs
- Workspace and plug-in setup is the steepest part of Eclipse; first-time indexing of large Java trees can be slow.
- Many distributions and update sites exist; pin one package per team to avoid plug-in drift.
- Eclipse Platform licensing is EPL-2.0 for the platform, while individual plug-ins may carry other licences.

## Security and trust
- Review `.project` and launch configurations from cloned repositories before running them; they can invoke arbitrary commands.
- Only add update sites you trust: installed plug-ins run inside the IDE process with your privileges.

## Version notes
- Exact latest stable release was not pinned for this record; check eclipse.org/ide for the current release.
- Eclipse Platform code is EPL-2.0 licensed; check each plug-in's licence separately before redistributing a custom distribution.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Eclipse Platform repository and EPL-2.0 licence | github.com | 2026-12-11 |
| `ev-002` | Official Eclipse help documentation | help.eclipse.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check eclipse.org/ide before citing one. Individual Eclipse plug-ins may carry licences other than EPL-2.0; check each plug-in before redistributing a custom distribution.
