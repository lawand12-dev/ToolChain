---
schema_version: "2.0.0"
id: "tech:sublime-text"
record_revision: 2
kind: "developer_tool"
name: "Sublime Text"
aliases: ["Sublime"]
summary: "Fast, keyboard-driven proprietary text editor for code with multiple selections, command palette, and a large package ecosystem, sold as a personal licence with an indefinite evaluation."
primary_category: "developer-tools"
subcategory: "ides-editors"
tags: ["editor", "desktop", "cross-platform", "local-first", "extensible"]
maintainer:
  name: "Sublime HQ"
  type: "company"
  url: "https://www.sublimetext.com"
links:
  official_site: "https://www.sublimetext.com/"
  documentation: "https://www.sublimetext.com/docs/"
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "paid"
  summary: "Proprietary editor sold under a personal licence with an indefinite free evaluation; exact current terms were not verified for this record."
  status: "unknown"
  tiers:
    - name: Personal license
      price_usd_month: null
      summary: For individuals; 9 USD one-time purchase (Total on buy page) with 3 years of updates; one key covers all computers/OS.
    - name: Business license
      price_usd_month: null
      summary: For businesses or organizations; no business-form total shown in fetched page excerpts.
platforms: ["linux", "macos", "windows"]
languages: ["C++", "Python"]
software_status:
  state: "active"
  note: "Long-established fast editor; language features such as LSP arrive through packages rather than built in."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "Build 4215"
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You want a very fast GUI editor for large files, with multiple selections and a command-palette-first workflow.", evidence_ids: ["ev-002"]}
    - {statement: "Your dotfiles already use Sublime settings, keymaps, and Package Control packages.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You require a fully open-source editor binary or only work in terminal editors such as Neovim.", evidence_ids: ["ev-002"]}
    - {statement: "Your team standardises on VS Code extensions, remote development, or notebook workflows.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Exceptional speed and keyboard flow for plain editing, traded against proprietary licensing and no built-in LSP or debugger without packages.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:vscode", relation: "alternative_to", conditions: "Both are GUI code editors; Sublime Text is a focused proprietary editor, VS Code is an open-source extension-host platform.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:zed", relation: "alternative_to", conditions: "Both are fast GUI editors; Sublime Text is long-established and package-based, Zed is a newer open-source collaborative editor.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:vim"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Vim is a terminal modal editor while Sublime Text is a graphical editor with a package-based extension system."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  permissions_required: ["workspace_filesystem", "extension_subprocesses"]
  trust_notes: "Packages can run arbitrary Python inside Sublime Text; only install Package Control packages from trusted authors and review cloned project settings."
evidence:
  - {id: "ev-001", claim: "Sublime HQ's official pages describe Sublime Text as a paid proprietary editor licensed per user; no single SPDX licence covers the product.", source_url: "https://www.sublimetext.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Sublime Text documentation covers settings, key bindings, packages, and the Python API for editor customisation.", source_url: "https://www.sublimetext.com/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version Build 4215 confirmed via Official Sublime Text download page: 'Sublime Text 4 is the current version... Version: Build 4215'. See caveats. (accessed 2026-12-12).", "source_url": "https://www.sublimetext.com/download", "source_tier": "tier1_official_primary", "version_scope": "Build 4215", "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: May be downloaded and evaluated for free, but a licence must be purchased for continued use; personal licences are a one-off purchase with 3 years of updates, per official buy page. (accessed 2026-12-12).", "source_url": "https://www.sublimetext.com/buy", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official Sublime Text download page offers Sublime Text 4 for download and free evaluation."
    source_url: "https://www.sublimetext.com/download"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: context draft applied to tech:sublime-text: pricing.tiers (source: https://www.sublimehq.com/store/text).'
    source_url: https://www.sublimehq.com/store/text
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11."
  - "Current personal-licence price and tier terms were not verified as a pinned record on 2026-12-11; check sublimetext.com before purchasing."
spec:
  interface: "gui"
  install_methods: ["installer", "homebrew", "winget", "apt"]
  primary_workflows: ["code_editing", "multi_cursor_editing", "text_search_and_replace", "package_customisation"]
  config_files: ["Packages/User/Preferences.sublime-settings", "Packages/User/Key Bindings.sublime-keymap"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Sublime Text

## Overview
Sublime Text is a fast, keyboard-centric GUI text editor for code and prose. Its strengths are instant startup, multiple selections, split editing, and a deep Package Control ecosystem, while language features such as LSP or debugging arrive through packages rather than a built-in platform.

## When to use
- You want a very fast GUI editor for large files, with multiple selections and a command-palette-first workflow.
- Your dotfiles already use Sublime settings, keymaps, and Package Control packages.

## When to avoid
- You require a fully open-source editor binary or only work in terminal editors such as Neovim.
- Your team standardises on VS Code extensions, remote development, or notebook workflows.

## Installation and setup
Download Sublime Text from sublimetext.com (Homebrew shown) and launch it on a folder:
```bash
brew install --cask sublime-text
subl --version
```

## Configuration and usage
User settings are JSON and live under Packages/User; a minimal, sane preference set:
```json
{
    "font_size": 13,
    "translate_tabs_to_spaces": true,
    "trim_trailing_white_space_on_save": true
}
```

## Limitations and trade-offs
- No first-party LSP, debugger, or remote development; packages fill gaps unevenly.
- Licence terms are proprietary per-user, unlike the open-source VS Code build.
- Package quality varies; a heavy package set can erode the speed advantage.

## Security and trust
- Review `Preferences.sublime-settings` and packages from cloned dotfiles; on-load commands execute Python with your privileges.
- Project-level settings in cloned repositories can change behaviour; inspect `.sublime-project` files before opening untrusted folders.

## Version notes
- Exact latest stable release was not pinned for this record; check sublimetext.com downloads for the current release.
- No SPDX identifier is recorded: Sublime Text is proprietary software from Sublime HQ.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Sublime Text site and licence model | sublimetext.com | 2026-12-11 |
| `ev-002` | Official Sublime Text documentation | sublimetext.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11. Current personal-licence price and tier terms were not verified as a pinned record on 2026-12-11; check sublimetext.com before purchasing.
