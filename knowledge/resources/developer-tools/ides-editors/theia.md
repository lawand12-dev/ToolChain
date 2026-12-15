---
schema_version: "2.0.0"
id: "tech:theia"
record_revision: 2
kind: "developer_tool"
name: "Eclipse Theia"
aliases: ["Theia IDE", "Eclipse Theia platform"]
summary: "Eclipse Foundation platform and IDE for building browser and desktop development environments with VS Code-compatible extensions, hosted locally or in the cloud."
primary_category: "developer-tools"
subcategory: "ides-editors"
tags: ["open-source", "editor", "extensible", "typescript", "cross-platform", "desktop", "lsp"]
maintainer:
  name: "Eclipse Foundation"
  type: "foundation"
  url: "https://www.eclipse.org/"
external_ids:
  github_repo: "eclipse-theia/theia"
links:
  official_site: "https://theia-ide.org/"
  documentation: "https://theia-ide.org/docs/"
  repository: "https://github.com/eclipse-theia/theia"
license:
  spdx: "EPL-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "EPL-2.0-licensed open-source software; some bundled components carry additional licence terms."
  status: "verified"
platforms: ["linux", "macos", "windows", "browser"]
languages: ["TypeScript", "Java"]
software_status:
  state: "active"
  note: "Eclipse Foundation platform behind Theia IDE and vendor cloud IDEs; actively developed with a VS Code extension compatibility layer."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.78.0"
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2020-05-19"
    - major: '1'
      status: current
      released_at: "2020-05-19"
fit:
  use_when:
    - {statement: "You need a browser or desktop IDE you can brand, embed, and govern as a platform rather than adopting a single-vendor editor.", evidence_ids: ["ev-002"]}
    - {statement: "You host cloud development environments and want an open-source, VS Code-compatible IDE backend under your own operations.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You simply want a ready-made editor with the full VS Code marketplace; use VS Code or code-server instead of assembling Theia.", evidence_ids: ["ev-002"]}
    - {statement: "You cannot staff the build, packaging, and upgrade work that a custom Theia application requires.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "A vendor-neutral, embeddable IDE platform, traded against the engineering effort of assembling, packaging, and supporting your own Theia-based product.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:vscode", relation: "alternative_to", conditions: "Both offer VS Code-style editing; Theia is an embeddable open-source platform, VS Code is Microsoft's finished editor product.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:eclipse", relation: "alternative_to", conditions: "Both are Eclipse Foundation IDE technologies; Theia is a modern web-native platform, Eclipse IDE is the classic desktop workbench.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:nodejs"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Theia backend processes run on Node.js per its official architecture documentation."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "A self-hosted Theia backend runs workspace code and terminal sessions server-side; authenticate users, isolate workspaces per tenant, and treat backend hosts like CI runners."
evidence:
  - {id: "ev-001", claim: "The official eclipse-theia/theia repository publishes Theia under the Eclipse Public License 2.0, with some components under additional licences listed in NOTICE files.", source_url: "https://github.com/eclipse-theia/theia", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Theia documentation documents Eclipse Theia's official product/documentation surface.", source_url: "https://theia-ide.org/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official eclipse-theia/theia GitHub release v1.78.0 confirms latest stable version 1.78.0.", source_url: "https://github.com/eclipse-theia/theia/releases/tag/v1.78.0", source_tier: "tier1_official_primary", version_scope: "1.78.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official eclipse-theia/theia GitHub releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/eclipse-theia/theia/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Theia architecture documentation states that the backend process runs on Node.js."
    source_url: "https://theia-ide.org/docs/architecture/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check theia-ide.org before citing one."
  - "Theia mixes EPL-2.0 with GPL-2.0-classpath and MIT components; check NOTICE files before redistributing a custom build."
spec:
  interface: "browser"
  install_methods: ["npm", "docker"]
  primary_workflows: ["custom_ide_building", "browser_ide_hosting", "desktop_ide_building", "extension_development"]
  config_files: [".vscode/settings.json", "~/.theia/"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# Eclipse Theia

## Overview
Eclipse Theia is an extensible platform for building integrated development environments that run in the browser or as desktop applications. It offers a VS Code-compatible extension model — editors, terminals, debuggers, and language services — without forking VS Code, and one codebase can be packaged for local use or hosted as a multi-user cloud IDE. The Eclipse Foundation governs the project, and vendors ship commercial products built on the same platform.

## When to use
- You need a browser or desktop IDE you can brand, embed, and govern as a platform rather than adopting a single-vendor editor.
- You host cloud development environments and want an open-source, VS Code-compatible IDE backend under your own operations.

## When to avoid
- You simply want a ready-made editor with the full VS Code marketplace; use VS Code or code-server instead of assembling Theia.
- You cannot staff the build, packaging, and upgrade work that a custom Theia application requires.

## Installation and setup
Install Eclipse Theia with the package manager for your platform:
```bash
# Build a Theia application from the blueprint, then run it locally:
npx @theia/cli build --mode development
npx @theia/cli start --port=3000
```

## Configuration and usage
Workspace settings follow the VS Code JSON model; the application itself (menus, branding, included extensions) is defined in the Theia application package you build:
```bash
# Open http://localhost:3000 after the build above; settings live per-workspace:
cat .vscode/settings.json 2>/dev/null || echo "{}"
```

## Limitations and trade-offs
- You operate the platform: updates, extension compatibility, authentication, and hosting are your engineering responsibility.
- VS Code extension compatibility is broad but not identical to Microsoft's proprietary builds and marketplace terms.
- Bundled components carry mixed licences (EPL-2.0, GPL-2.0 with classpath exception, MIT); redistribution needs a NOTICE review.

## Security and trust
- Hosted Theia instances execute code in backend workspaces; isolate tenants, require authentication, and apply the same controls as remote development servers.
- Only install extensions you trust: Theia extensions run with full backend privileges in the hosted model.

## Version notes
- Exact latest stable release was not pinned for this record; check theia-ide.org download and release pages for the current release.
- Theia IDE is EPL-2.0 licensed as a whole, but individual components have their NOTICE-file terms; check before redistributing.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Theia repository and licence | github.com | 2026-12-11 |
| `ev-002` | Official Theia documentation | theia-ide.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check theia-ide.org before citing one. Theia mixes EPL-2.0 with GPL-2.0-classpath and MIT components; check NOTICE files before redistributing a custom build.
