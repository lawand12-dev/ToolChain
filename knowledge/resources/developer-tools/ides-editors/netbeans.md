---
schema_version: "2.0.0"
id: "tech:netbeans"
record_revision: 2
kind: "developer_tool"
name: "Apache NetBeans"
aliases: ["NetBeans"]
summary: "Apache Software Foundation IDE for Java and Maven/Gradle projects with integrated debugging, profiling, and database tools, distributed as a free desktop application."
primary_category: "developer-tools"
subcategory: "ides-editors"
tags: ["open-source", "editor", "java", "desktop", "cross-platform", "lsp"]
maintainer:
  name: "Apache Software Foundation"
  type: "foundation"
  url: "https://netbeans.apache.org"
external_ids:
  github_repo: "apache/netbeans"
links:
  official_site: "https://netbeans.apache.org/"
  documentation: "https://netbeans.apache.org/front/main/help/"
  repository: "https://github.com/apache/netbeans"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0-licensed open-source IDE from the Apache Software Foundation."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["Java", "JavaScript", "PHP"]
software_status:
  state: "active"
  note: "Free Apache-2.0 IDE with no proprietary edition split; output of the Apache NetBeans project."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "32"
  tracked_majors:
    - major: '9'
      status: eol
      released_at: '2022-06-16'
    - major: '10'
      status: eol
      released_at: '2022-06-16'
      snapshot_path: "knowledge/versions/tech-netbeans/10.md"
      migration_url: "https://api.github.com/repos/apache/netbeans/releases?per_page=100&page=1"
    - major: '11'
      status: eol
      released_at: '2022-06-16'
      snapshot_path: "knowledge/versions/tech-netbeans/11.md"
      migration_url: "https://api.github.com/repos/apache/netbeans/releases?per_page=100&page=1"
    - major: '12'
      status: eol
      released_at: '2022-06-16'
      snapshot_path: "knowledge/versions/tech-netbeans/12.md"
      migration_url: "https://api.github.com/repos/apache/netbeans/releases?per_page=100&page=1"
    - major: '13'
      status: eol
      released_at: '2022-06-16'
      snapshot_path: "knowledge/versions/tech-netbeans/13.md"
      migration_url: "https://api.github.com/repos/apache/netbeans/releases?per_page=100&page=1"
    - major: '14'
      status: eol
      released_at: '2022-06-16'
      snapshot_path: "knowledge/versions/tech-netbeans/14.md"
      migration_url: "https://api.github.com/repos/apache/netbeans/releases?per_page=100&page=1"
    - major: '15'
      status: eol
      released_at: '2022-09-06'
      snapshot_path: "knowledge/versions/tech-netbeans/15.md"
      migration_url: "https://api.github.com/repos/apache/netbeans/releases?per_page=100&page=1"
    - major: '16'
      status: eol
      released_at: '2022-11-30'
      snapshot_path: "knowledge/versions/tech-netbeans/16.md"
      migration_url: "https://api.github.com/repos/apache/netbeans/releases?per_page=100&page=1"
    - major: '17'
      status: eol
      released_at: '2023-02-21'
      snapshot_path: "knowledge/versions/tech-netbeans/17.md"
      migration_url: "https://api.github.com/repos/apache/netbeans/releases?per_page=100&page=1"
    - major: '18'
      status: eol
      released_at: '2023-05-30'
      snapshot_path: "knowledge/versions/tech-netbeans/18.md"
      migration_url: "https://api.github.com/repos/apache/netbeans/releases?per_page=100&page=1"
    - major: '19'
      status: eol
      released_at: '2023-09-01'
      snapshot_path: "knowledge/versions/tech-netbeans/19.md"
      migration_url: "https://api.github.com/repos/apache/netbeans/releases?per_page=100&page=1"
    - major: '20'
      status: eol
      released_at: '2023-12-01'
      snapshot_path: "knowledge/versions/tech-netbeans/20.md"
      migration_url: "https://api.github.com/repos/apache/netbeans/releases?per_page=100&page=1"
    - major: '21'
      status: unknown
      released_at: '2024-02-20'
    - major: '22'
      status: unknown
      released_at: '2024-05-29'
    - major: '23'
      status: unknown
      released_at: '2024-09-19'
    - major: '24'
      status: unknown
      released_at: '2024-12-10'
    - major: '25'
      status: unknown
      released_at: '2025-02-20'
    - major: '26'
      status: unknown
      released_at: '2025-05-20'
    - major: '27'
      status: unknown
      released_at: '2025-08-22'
    - major: '28'
      status: unknown
      released_at: '2025-11-10'
    - major: '29'
      status: unknown
      released_at: '2026-02-19'
    - major: '30'
      status: unknown
      released_at: '2026-05-11'
    - major: '31'
      status: unknown
      released_at: '2026-08-05'
    - major: '32'
      status: current
      released_at: '2026-11-12'
fit:
  use_when:
    - {statement: "You want a free Apache-2.0 GUI IDE for Java or Maven/Gradle work without proprietary edition limits.", evidence_ids: ["ev-002"]}
    - {statement: "Your course or team standardises on NetBeans projects, its debugger, or its bundled database and profiler tools.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need the plug-in ecosystem or UI conventions of IntelliJ IDEA or VS Code that your team already uses.", evidence_ids: ["ev-002"]}
    - {statement: "You only need to edit scripts in a terminal; a lightweight editor such as Neovim is a better fit.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Free Apache-2.0 IDE with integrated debug and database tooling, traded against a smaller third-party plug-in ecosystem than VS Code or IntelliJ.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:intellij-idea", relation: "alternative_to", conditions: "Both are GUI IDEs strong on Java; NetBeans is Apache-2.0 open source, IntelliJ IDEA uses JetBrains proprietary editions.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:vscode", relation: "alternative_to", conditions: "Both are GUI editors for Java work; NetBeans is a full JDK-centric IDE, VS Code is an extension-host editor.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:java"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "NetBeans requires JDK 21 or above to build and run, per its README requirements."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  permissions_required: ["workspace_filesystem", "terminal_shell", "extension_subprocesses"]
  trust_notes: "NetBeans plug-ins and project build files run with user privileges; review imported Maven/Gradle builds and plug-ins from trusted sources."
evidence:
  - {id: "ev-001", claim: "The official apache/netbeans repository publishes Apache NetBeans under the Apache License 2.0 terms.", source_url: "https://github.com/apache/netbeans", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Apache NetBeans documentation covers getting started, projects, debugging, and IDE configuration.", source_url: "https://netbeans.apache.org/front/main/help/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 32 confirmed via Official Apache NetBeans downloads page: 'Latest release Apache NetBeans 32 ... released on November 16, 2026'. (accessed 2026-12-12).", "source_url": "https://netbeans.apache.org/download/index.html", "source_tier": "tier1_official_primary", "version_scope": "32", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official apache/netbeans releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/apache/netbeans/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official apache/netbeans releases page lists versioned releases with publication dates."
    source_url: "https://github.com/apache/netbeans/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Apache NetBeans README lists JDK 21 or above as a requirement to build and run NetBeans."
    source_url: "https://raw.githubusercontent.com/apache/netbeans/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check netbeans.apache.org downloads before citing one."
  - "Bundled third-party components keep their own licences; confirm component terms before redistributing a custom bundle."
spec:
  interface: "gui"
  install_methods: ["installer", "homebrew", "winget", "apt"]
  primary_workflows: ["code_editing", "java_development", "debugging", "profiling", "build_and_test"]
  config_files: ["nbproject/", "~/.config/NetBeans/"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: true
---

# Apache NetBeans

## Overview
Apache NetBeans is a free, Apache-2.0 IDE from the Apache Software Foundation for Java and related JVM and web stacks. It provides project templates, a debugger and profiler, database tooling, and Maven/Gradle integration in one desktop application, with no proprietary edition split.

## When to use
- You want a free Apache-2.0 GUI IDE for Java or Maven/Gradle work without proprietary edition limits.
- Your course or team standardises on NetBeans projects, its debugger, or its bundled database and profiler tools.

## When to avoid
- You need the plug-in ecosystem or UI conventions of IntelliJ IDEA or VS Code that your team already uses.
- You only need to edit scripts in a terminal; a lightweight editor such as Neovim is a better fit.

## Installation and setup
Install NetBeans from the official download page (Homebrew shown), then check it launches:
```bash
brew install --cask netbeans
netbeans --version
```

## Configuration and usage
Builds should go through the committed Maven or Gradle wrapper so IDE runs match CI; use a separate user directory when testing a second installation:
```bash
./mvnw -q test
netbeans --userdir "$HOME/.netbeans-dev"
```

## Limitations and trade-offs
- The plug-in ecosystem and community templates are smaller than IntelliJ/VS Code marketplaces.
- Some frameworks assume IntelliJ or VS Code tooling; check your stack's NetBeans support before standardising.
- Large projects still need JDK and Maven/Gradle memory tuning in netbeans.conf.

## Security and trust
- Treat NetBeans plug-ins as code execution inside the IDE; install only from trusted publishers.
- Review build files in cloned projects before first run; Maven/Gradle builds execute arbitrary code.

## Version notes
- Exact latest stable release was not pinned for this record; check netbeans.apache.org downloads for the current release.
- Apache NetBeans is Apache-2.0 licensed; bundled third-party components keep their own licences.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Apache NetBeans repository and Apache-2.0 licence | github.com | 2026-12-11 |
| `ev-002` | Official NetBeans help documentation | netbeans.apache.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check netbeans.apache.org downloads before citing one. Bundled third-party components keep their own licences; confirm component terms before redistributing a custom bundle.
