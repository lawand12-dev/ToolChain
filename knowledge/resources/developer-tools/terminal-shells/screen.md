---
schema_version: "2.0.0"
id: "tech:screen"
record_revision: 2
kind: "developer_tool"
name: "GNU Screen"
aliases: ["screen multiplexer"]
summary: "GNU terminal multiplexer that detaches and reattaches persistent shell sessions on a server, predecessor and alternative to tmux for long-running remote work."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source", "terminal", "cli-first", "local-first", "gpl"]
maintainer:
  name: "GNU Project"
  type: "foundation"
  url: "https://www.gnu.org/software/screen/"
links:
  official_site: "https://www.gnu.org/software/screen/"
  documentation: "https://www.gnu.org/software/screen/manual/screen.html"
  repository: "https://git.savannah.gnu.org/cgit/screen.git/"
license:
  spdx: "GPL-3.0-or-later"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-3.0-or-later-licensed open-source software."
  status: "verified"
platforms: ["linux", "macos"]
languages: ["C"]
software_status:
  state: "active"
  note: "GNU Project multiplexer and tmux's predecessor; mature and widely packaged, with slower release cadence than tmux."
verification:
  status: "verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 5.0.3
  tracked_majors:
    - major: "5"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "You SSH into servers where GNU Screen is already installed and need detachable, reattachable sessions.", evidence_ids: ["ev-002"]}
    - {statement: "You maintain legacy scripts, runbooks, or training material written around Screen commands and keybindings.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are choosing a multiplexer today; tmux and Zellij offer more active development and scripting ecosystems.", evidence_ids: ["ev-002"]}
    - {statement: "You need a modern JavaScript/TypeScript-configurable multiplexer; Screen's rc-file model is intentionally minimal.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Ubiquitous, tiny-footprint session persistence on legacy servers, traded against a dated scripting model and slower feature development than tmux.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:tmux", relation: "alternative_to", conditions: "Both detach and reattach terminal sessions; Screen is the GNU predecessor, tmux has a larger scripting and community ecosystem.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:zellij", relation: "alternative_to", conditions: "Both are terminal multiplexers; Screen targets plain persistent sessions, Zellij adds layout opinions and plugin panels.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:bash", relation: "works_with", conditions: "GNU Screen runs shell sessions such as Bash inside detachable terminal windows.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "Screen sessions persist as server processes holding your shell environment and credentials in memory; attach only to your own sessions and lock detached sessions on shared hosts."
evidence:
  - {id: "ev-001", claim: "GNU publishes Screen as GNU software under GPLv3-or-later terms on the project page at gnu.org/software/screen.", source_url: "https://www.gnu.org/software/screen/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The GNU Screen manual documents detach/reattach, windows, copy mode, and the ~/.screenrc configuration file.", source_url: "https://www.gnu.org/software/screen/manual/screen.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official GNU FTP index for screen lists the screen-5.0.3.tar.gz tarball among GNU Screen releases."
    source_url: "https://ftp.gnu.org/gnu/screen/"
    source_tier: "tier1_official_primary"
    version_scope: "5.0.3"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check gnu.org/software/screen before citing one."
  - "Detached-session persistence is per-host: sessions do not migrate between machines, unlike SSH-plus-multiplexer workflows planned per host."
spec:
  interface: "cli"
  install_methods: ["apt", "dnf", "homebrew", "source_build"]
  primary_workflows: ["terminal_multiplexing", "session_detach_reattach", "remote_shell_persistence"]
  config_files: ["~/.screenrc", "/etc/screenrc"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# GNU Screen

## Overview
GNU Screen is a terminal multiplexer: run `screen` to start a session with windows running shells, detach with Ctrl-A d, and reattach later with `screen -r` — the shell, its jobs, and scrollback survive network drops and logout. It is tmux's predecessor, still preinstalled on many servers and embedded images, and remains the tool many legacy runbooks assume. For new setups tmux or Zellij usually offer better scripting ecosystems.

## When to use
- You SSH into servers where GNU Screen is already installed and need detachable, reattachable sessions.
- You maintain legacy scripts, runbooks, or training material written around Screen commands and keybindings.

## When to avoid
- You are choosing a multiplexer today; tmux and Zellij offer more active development and scripting ecosystems.
- You need a modern JavaScript/TypeScript-configurable multiplexer; Screen's rc-file model is intentionally minimal.

## Installation and setup
Install GNU Screen with the package manager for your platform:
```bash
sudo apt install screen
screen --version
```

## Configuration and usage
Behaviour is tuned in `~/.screenrc`; the daily loop is start, detach (Ctrl-A d), and reattach (`screen -r`):
```bash
screen -S work
# inside: run long jobs, then Ctrl-A d to detach; later: screen -r work
```

## Limitations and trade-offs
- Configuration and scripting are minimal compared with tmux's command model and Zellij's layouts.
- Copy mode, search, and mouse handling are dated; long scrollback review is clunkier than modern multiplexers.
- Sessions are host-local and invisible to teammates by default; multi-user pairing needs explicit permissions and discipline.

## Security and trust
- A detached Screen session keeps authenticated shells alive; lock or exit sessions on shared servers and never leave root sessions detached.
- `~/.screenrc` can run commands at startup; review rc files from untrusted sources before starting Screen with them.

## Version notes
- Exact latest stable release was not pinned for this record; check gnu.org/software/screen release announcements for the current release.
- GNU Screen is GPL-3.0-or-later licensed; distro packages track GNU releases at their own cadence.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GNU Screen repository and licence | gnu.org | 2026-12-11 |
| `ev-002` | Official GNU Screen documentation | gnu.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check gnu.org/software/screen before citing one. Detached-session persistence is per-host: sessions do not migrate between machines, unlike SSH-plus-multiplexer workflows planned per host.
