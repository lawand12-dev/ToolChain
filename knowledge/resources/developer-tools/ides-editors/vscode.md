---
schema_version: "2.0.0"
id: "tech:vscode"
record_revision: 1
kind: "developer_tool"
name: "Visual Studio Code"
aliases: ["vscode", "vs-code", "code"]
summary: "Microsoft's extensible cross-platform code editor with built-in Git, debugging, integrated terminal, and a large extension marketplace."
primary_category: "developer-tools"
subcategory: "ides-editors"
tags: ["editor", "typescript", "extensible", "debugging", "lsp"]
maintainer:
  name: "Microsoft"
  type: "company"
  url: "https://code.visualstudio.com"
external_ids:
  github_repo: "microsoft/vscode"
  context7_id: "/microsoft/vscode"
links:
  official_site: "https://code.visualstudio.com"
  documentation: "https://code.visualstudio.com/docs"
  repository: "https://github.com/microsoft/vscode"
  changelog: "https://github.com/microsoft/vscode/releases"
  security_advisories: "https://github.com/microsoft/vscode/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Free to download and use; the microsoft/vscode source repository is MIT-licensed, while official Microsoft binaries are distributed under Microsoft's product terms."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "browser"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Monthly release cadence; 1.150.0 verified on 2026-12-11. Added as the ides-editors record because Zed already occupies that subcategory."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "1.150.0"
  lts: null
  tracked_majors:
    - major: "1"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You need a polished GUI editor with first-class debugging, Git UI, integrated terminal, and marketplace extensions across languages."
      evidence_ids: ["ev-002"]
    - statement: "Your workflow depends on specific VS Code extensions for language servers, remote development, or containers."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need an OSI-licensed editor binary or fully reproducible from-source builds (consider unbranded builds from the MIT repo)."
      evidence_ids: ["ev-001"]
    - statement: "You edit primarily over SSH in a bare terminal and prefer modal terminal editing (prefer Neovim)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Largest extension ecosystem and integrated debugging, traded against Electron memory footprint and Microsoft binary licence terms."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:zed"
    relation: "alternative_to"
    source_version_range: ">=1.150"
    target_version_range: ">=1.0"
    conditions: "Zed is the lower-latency native alternative; VS Code has the larger extension marketplace."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: ">=1.150"
    target_version_range: ">=5.0"
    conditions: "VS Code ships a TypeScript language service and is Microsoft's TypeScript reference editor surface."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:delve"
    relation: "integrates_with"
    source_version_range: ">=1.150"
    target_version_range: ">=1.27"
    conditions: "The Go extension launches Delve as the DAP debug adapter for Go programs."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["workspace_filesystem", "extension_subprocesses", "terminal_shell"]
  trust_notes: "Extensions and workspace tasks run with user privileges; review .vscode/tasks.json and extension publishers, enable Workspace Trust, and keep extensions updated."
evidence:
  - id: "ev-001"
    claim: "VS Code 1.150.0 is released on GitHub; the microsoft/vscode repository LICENSE.txt is MIT, separate from official binary product terms."
    source_url: "https://github.com/microsoft/vscode/releases/tag/1.150.0"
    source_tier: "tier1_official_primary"
    version_scope: "1.150.0"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official VS Code documentation covers editing, debugging, Git, remote development, and the extension API/marketplace."
    source_url: "https://code.visualstudio.com/docs"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official changelog or releases page for Visual Studio Code lists versioned releases and changes."
    source_url: "https://github.com/microsoft/vscode/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official site for Visual Studio Code describes the product, its features, and intended use."
    source_url: "https://code.visualstudio.com"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
unknowns:
  - "Exact differences between official Microsoft binary terms and MIT rights in unbranded source builds should be checked in the product license before redistribution."
spec:
  interface: "gui"
  install_methods: ["installer", "apt", "dnf", "homebrew", "winget", "tarball"]
  primary_workflows: ["code_editing", "debugging", "extension_host", "remote_development", "git_workflows"]
  config_files: ["settings.json", "launch.json", "tasks.json", "extensions.json"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: true
---

# Visual Studio Code

## Overview
Visual Studio Code (`code`) is Microsoft's cross-platform Electron editor. It combines a Monaco editor surface with an extension host for language servers, debuggers, formatters, and SCM providers, plus integrated Git, terminal, remote/container development, and profile/company policy management. The `microsoft/vscode` source repo is MIT-licensed; official Microsoft binaries are distributed under separate product terms, and unbranded builds from source are the MIT path.

## When to use
- Daily GUI development wanting debuggers, test explorers, and Git UI without leaving the editor.
- Workflows depending on specific marketplace extensions or Remote/Containers development.
- Mixed-language repos where one editor with per-language extensions is the team standard.

## When to avoid
- Minimal terminal/SSH environments where Neovim is lighter.
- Redistribution scenarios requiring OSI-licensed binaries (build unbranded from the MIT repo instead).

## Installation and setup

```bash
curl -fL "https://code.visualstudio.com/sha/download?build=stable&os=linux-x64" -o vscode.tar.gz
# or pin a monthly build:
curl -fL "https://update.code.visualstudio.com/1.150.0/linux-x64/stable" -o vscode-1.150.0.tar.gz
tar xzf vscode-1.150.0.tar.gz
code --version
```

Distro packages (`apt install code`) and winget/Homebrew installs track the same monthly cadence.

## Configuration and usage
Workspace settings live in `.vscode/settings.json`; debug configurations in `.vscode/launch.json`:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "go",
      "request": "launch",
      "mode": "debug",
      "program": "${workspaceFolder}"
    }
  ]
}
```

```bash
code --install-extension golang.go
code --list-extensions
```

## Limitations and trade-offs
- Electron memory/CPU footprint is higher than native or terminal editors.
- Marketplace extensions are governed by Microsoft's marketplace terms, not the MIT repo licence.
- Monthly auto-updates can change editor APIs under extensions.

## Security and trust
- Keep Workspace Trust enabled; review `tasks.json`, `launch.json`, and recommendations files in cloned repos.
- Vet extension publishers and pin/auto-update deliberately; extensions run unsandboxed Node code.

## Version notes
- `1.150.0` is the latest verified stable release as of 2026-12-11.
- This record substitutes for the suggested Zed record in ides-editors because Zed already exists in the catalog.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `1.150.0`; repo MIT vs official binary terms | GitHub releases | 2026-12-11 |
| `ev-002` | Editing, debugging, Git, extensions, remote dev | code.visualstudio.com/docs | 2026-12-11 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Redistribution rights for official binaries should be confirmed in Microsoft's product license.
