---
schema_version: "2.0.0"
id: "tech:htop"
record_revision: 2
kind: "developer_tool"
name: "htop"
aliases: ["htop process viewer"]
summary: "Interactive process viewer for Unix-like systems with a colourised, sortable process tree, live CPU/memory bars, and keyboard-driven signal and priority management."
primary_category: "developer-tools"
subcategory: "debugging-profiling"
tags: ["open-source", "terminal", "cli-first", "local-first", "systems-programming", "metrics"]
maintainer:
  name: "htop contributors"
  type: "community"
  url: "https://htop.dev/"
external_ids:
  github_repo: "htop-dev/htop"
links:
  official_site: "https://htop.dev/"
  documentation: "https://github.com/htop-dev/htop/blob/HEAD/README.md"
  repository: "https://github.com/htop-dev/htop"
license:
  spdx: "GPL-2.0-only"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-2.0-only-licensed open-source software."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["C"]
software_status:
  state: "active"
  note: "The classic interactive top replacement, maintained by the htop-dev community on Linux, macOS, and BSDs."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.5.3"
  tracked_majors:
    - major: '2'
      status: unknown
      released_at: "2020-08-21"
    - major: '3'
      status: current
      released_at: "2020-08-26"
fit:
  use_when:
    - {statement: "A box is slow and you want a live, sortable view of processes by CPU/memory with a navigable process tree.", evidence_ids: ["ev-002"]}
    - {statement: "You need to send signals, renice, or kill a process from the same keyboard-driven screen.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need historical metrics, alerting, or multi-host dashboards; use Prometheus/Grafana-class monitoring for that.", evidence_ids: ["ev-002"]}
    - {statement: "You are scripting process queries; parse `ps` output instead of scraping a TUI.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Immediate, humane process inspection on any Unix host, traded against no history, no alerting, and a purely local view.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:sysdig", relation: "alternative_to", conditions: "Both inspect live system behaviour; htop shows the process table interactively, Sysdig traces syscalls and containers with filters.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:psutil", relation: "alternative_to", conditions: "Both inspect operating system processes; htop is an interactive terminal interface while psutil is a programmatic Python API.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:tmux", relation: "works_with", conditions: "htop runs inside tmux panes so live process views persist across detached terminal sessions.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "htop displays process command lines that may contain tokens or paths; avoid screenshotting shared terminals, and remember kill/renice act with your privileges."
evidence:
  - {id: "ev-001", claim: "The official htop-dev/htop repository publishes htop under GPL-2.0-only terms as an interactive process viewer.", source_url: "https://github.com/htop-dev/htop", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official htop site documents htop's official product/documentation surface.", source_url: "https://htop.dev/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official htop-dev/htop release 3.5.3 confirms latest stable version 3.5.3.","source_url":"https://github.com/htop-dev/htop/releases/tag/3.5.3","source_tier":"tier1_official_primary","version_scope":"3.5.3","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official htop-dev/htop releases page publishes the 3.x release history used for tracked majors.'
    source_url: https://github.com/htop-dev/htop/releases
    source_tier: tier1_official_primary
    version_scope: 3.x
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check htop.dev or GitHub releases before citing one."
  - "Container views depend on host/proc visibility; hidepid and namespaces change what htop can show."
spec:
  interface: "tui"
  install_methods: ["apt", "brew", "source_build"]
  primary_workflows: ["process_monitoring", "cpu_and_memory_inspection", "process_signal_management"]
  config_files: ["~/.config/htop/htoprc"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# htop

## Overview
htop is the interactive process viewer that succeeds `top`: a full-screen terminal UI with colourised CPU/memory/swap bars, a tree view of the process hierarchy, and sortable columns. From the keyboard you can search and filter processes, change priorities, and send signals — kill, TERM, STOP — without leaving the screen. It runs on Linux, macOS, and the BSDs, keeps its layout in `htoprc`, and is the first tool most engineers reach for on a mysterious load spike.

## When to use
- A box is slow and you want a live, sortable view of processes by CPU/memory with a navigable process tree.
- You need to send signals, renice, or kill a process from the same keyboard-driven screen.

## When to avoid
- You need historical metrics, alerting, or multi-host dashboards; use Prometheus/Grafana-class monitoring for that.
- You are scripting process queries; parse `ps` output instead of scraping a TUI.

## Installation and setup
Install htop with the package manager for your platform:
```bash
sudo apt install htop
htop --version
```

## Configuration and usage
Layout and options persist in `htoprc` after you adjust the setup screens; share only portable settings in team dotfiles:
```bash
htop  # F2 for Setup, F10 to quit; sane defaults need no config
cat ~/.config/htop/htoprc | head
```

## Limitations and trade-offs
- Point-in-time only: no retention, alerting, or fleet view — pair with real monitoring for anything beyond the current host.
- Namespace/hidepid setups hide processes, so container hosts can show a misleadingly empty table.
- TUI interaction only; automation belongs to `ps`/Prometheus exporters, not screen scraping.

## Security and trust
- Command lines in the process table can leak secrets (tokens in argv); treat screenshots and terminal shares as sensitive.
- Kill/renice act as your user; on shared hosts, confirm PID/PPID before signalling system processes.

## Version notes
- Exact latest stable release was not pinned for this record; check GitHub releases of htop-dev/htop for the current release.
- htop is GPL-2.0-only licensed; distro builds track upstream closely.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | htop repository and licence | github.com | 2026-12-11 |
| `ev-002` | Official htop site | htop.dev | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check htop.dev or GitHub releases before citing one. Container views depend on host/proc visibility; hidepid and namespaces change what htop can show.
