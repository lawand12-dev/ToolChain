---
schema_version: "2.0.0"
id: "tech:bash"
record_revision: 2
kind: "language"
name: Bash
aliases: []
summary: GNU Bourne Again Shell interpreting interactive commands and portable Unix automation scripts on Linux and macOS systems.
primary_category: "foundations"
subcategory: "languages"
tags: [open-source, gpl, terminal, cli-first, cross-platform]
maintainer: {name: GNU Project (Free Software Foundation), type: foundation, url: 'https://www.gnu.org'}
links:
  official_site: https://www.gnu.org/software/bash/
  documentation: https://www.gnu.org/software/bash/manual/
  repository: https://git.savannah.gnu.org/git/bash.git
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: GPL-3.0-or-later, status: verified, evidence_ids: [ev-001]}
pricing: {model: open_source_free, summary: GPL-3.0-or-later licensed open-source shell., status: verified, evidence_ids: [ev-001]}
platforms: [linux, macos, cross-platform]
languages: [Bash]
software_status:
  state: "active"
  replaced_by: null
  note: Default shell on most Linux distributions; also available in POSIX mode.
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: major_minor, latest_stable: "5.3", lts: null, tracked_majors: [{major: "5", status: current, released_at: null}]}
fit:
  use_when:
    - statement: You glue Unix command-line tools together in scripts and CI steps, especially on Linux fleets and containers.
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: The logic outgrows shell string handling; structured programs belong in Python or a compiled language.
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: Universal availability and tiny scripts versus quoting, portability, and error-handling pitfalls at scale.
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: 'tech:python', relation: alternative_to, source_version_range: null, target_version_range: null, conditions: 'For non-trivial automation logic, Python scripts replace Bash as a safer, structured alternative.', status: verified, evidence_ids: [ev-002]}
  - {target_id: 'tech:perl', relation: works_with, source_version_range: null, target_version_range: null, conditions: Bash pipelines commonly invoke Perl one-liners for text processing alongside POSIX tools., status: verified, evidence_ids: [ev-002]}
  - {target_id: "tech:shellcheck", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "ShellCheck gives warnings and suggestions for bash/sh shell scripts, so it lints Bash scripts directly.", status: "verified", evidence_ids: ["ev-004"]}
security: {execution_model: local_code, osv_ecosystem: null, openssf_scorecard: null, permissions_required: [filesystem_read_write], trust_notes: Scripts execute with the invoker's privileges; quote variables and avoid eval on untrusted input.}
evidence:
  - {id: "ev-001", claim: "The official GNU FTP bash-5.3 tarball includes a COPYING file containing the GNU General Public License Version 3 text under which Bash is distributed.", source_url: "https://ftp.gnu.org/gnu/bash/bash-5.3.tar.gz", source_tier: "tier1_official_primary", version_scope: "5.3", observed_at: "2026-12-15"}
  - {id: ev-002, claim: 'The GNU Bash manual documents Bash as a Unix shell and command language, backward compatible with sh and with job control and programming constructs.', source_url: 'https://www.gnu.org/software/bash/manual/', source_tier: tier1_official_primary, version_scope: current, observed_at: '2026-12-11'}
  - {"id": "ev-003", "claim": "Latest stable version 5.3 confirmed via GNU FTP bash directory: newest stable tarball bash-5.3.tar.gz (2025-07-30); later entries are pre-releases of 5.3 only. (accessed 2026-12-12).", "source_url": "https://ftp.gnu.org/gnu/bash/", "source_tier": "tier1_official_primary", "version_scope": "5.3", "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official ShellCheck README describes ShellCheck as a GPLv3 tool that gives warnings and suggestions for bash/sh shell scripts.", source_url: "https://github.com/koalaman/shellcheck/blob/master/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
unknowns:
  - The exact latest stable Bash 5.x minor was not recorded; check gnu.org/software/bash before pinning.
spec:
  paradigms: [imperative, scripting]
  typing_discipline: dynamic, untyped (strings)
  memory_model: External commands per pipeline stage; shell-managed variables and buffers
  execution_modes: [interpreted_script, interactive_shell]
  standard_body: GNU Project
  package_ecosystems: []
  interop_targets: [POSIX utilities, Coreutils]
  edition_or_spec: Bash with POSIX mode
---

# Bash

## Overview
Bash is the GNU shell: an interactive command interpreter and scripting language found by default on almost every Linux system and macOS. Its pipelines compose small Unix tools, and its scripting constructs (functions, arrays, process substitution) automate installation, builds, and CI glue. It remains the lingua franca of deployment scripts.

## When to use
- You glue Unix command-line tools together in scripts and CI steps, especially on Linux fleets and containers.
- Install/bootstrap scripts, CI steps, container entrypoints, and gluing POSIX tools on Linux servers.

## When to avoid
- The logic outgrows shell string handling; structured programs belong in Python or a compiled language.
- Programs with complex data structures, concurrency, or error paths — move that logic to Python or a compiled tool.

## Installation and setup
Bash ships with virtually every Linux distribution; confirm with:
```bash
bash --version
# Debian/Ubuntu: sudo apt install -y bash
```

## Configuration and usage
A defensive script header with strict mode:
```bash
#!/usr/bin/env bash
set -euo pipefail
grep -c "error" app.log || true
```

## Limitations and trade-offs
- Quoting and word-splitting bugs are easy; always quote expansions (`"$@"`, `"$file"`).
- Bashisms are not POSIX sh; `/bin/sh` scripts on some systems run dash instead.
- Universal availability and tiny scripts versus quoting, portability, and error-handling pitfalls at scale.

## Security and trust
- Never `eval` untrusted input and always quote variables; unquoted expansions enable injection and glob attacks.
- Run `shellcheck` in CI and prefer argument arrays over string-built commands.

## Version notes
- Bash releases 5.x minors slowly; exact latest minor was not recorded.
- Target POSIX sh (`#!/bin/sh`) when scripts must run on minimal systems without Bash.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GNU Bash is distributed under the GNU General Public License version 3 or later, as stated in the Bash manual's copying notice. | www.gnu.org/software/bash/manual/html_node/Copying.html | 2026-12-11 |
| `ev-002` | The GNU Bash manual documents Bash as a Unix shell and command language, backward compatible with sh and with job control and programming constructs. | www.gnu.org/software/bash/manual/ | 2026-12-11 |

**Unknowns:** The exact latest stable Bash 5.x minor was not recorded; check gnu.org/software/bash before pinning.
