---
schema_version: 2.0.0
id: tech:nushell
record_revision: 3
kind: developer_tool
name: Nushell
aliases:
- nu
- nushell-shell
summary: 'Structured-data shell by the Nushell community: pipelines carry typed tables/records instead of text, with a built-in query language, plugins, and cross-platform binaries.'
primary_category: developer-tools
subcategory: terminal-shells
tags:
- open-source
- terminal
- cli-first
- workflows
- rust
maintainer:
  name: Nushell Community
  type: community
  url: https://www.nushell.sh
external_ids:
  purl: pkg:cargo/nu
  github_repo: nushell/nushell
  crates_crate: nu
  npm_package: nushell
  context7_id: /nushell/nushell
links:
  official_site: https://www.nushell.sh
  documentation: https://www.nushell.sh/book/
  repository: https://github.com/nushell/nushell
  changelog: https://github.com/nushell/nushell/releases
  security_advisories: https://github.com/nushell/nushell/security/advisories
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed open-source shell.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- windows
languages:
- Rust
software_status:
  state: active
  replaced_by: null
  note: Nushell 0.117.0 verified on 2026-12-11 from GitHub releases/latest; MIT confirmed via GitHub license endpoint.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 0.117.0
  lts: null
  tracked_majors:
  - major: '0'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: Your shell work is data wrangling — JSON/CSV/YAML pipelines, API responses, logs — where typed tables beat fragile grep/awk/jq chaining.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: Your scripts must run in POSIX sh on minimal systems (containers, CI images) where Nushell is not installed by default.
    evidence_ids:
    - ev-002
  - statement: You depend on decades of bash/zsh ecosystem muscle memory and plugin compatibility.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Structured pipelines and safer scripting, traded against a non-POSIX syntax, smaller ecosystem, and pre-1.0 churn (0.x).
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:ripgrep
  relation: works_with
  source_version_range: '>=0.117'
  target_version_range: '>=14.0'
  conditions: External tools like ripgrep slot into Nushell pipelines; Nushell consumes their output as structured values via `from` parsers or externs.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:ghostty
  relation: works_with
  source_version_range: '>=0.117'
  target_version_range: null
  conditions: Runs as the login shell inside terminals such as Ghostty.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:rust
  relation: works_with
  source_version_range: '>=0.117'
  target_version_range: '>=1.70'
  conditions: Written in Rust; installable via cargo (`cargo install nu`) as well as release binaries.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: cargo
  openssf_scorecard: 6.3
  permissions_required:
  - filesystem_read_write
  - network_outbound
  - process_execution
  trust_notes: Nushell still executes arbitrary external commands and scripts with your privileges; review downloaded scripts and plugin binaries (custom commands via $nu.current... plugins are native executables).
evidence:
- id: ev-001
  claim: Nushell 0.117.0 is the latest GitHub release of nushell/nushell (2026-11-10) and the repository is MIT-licensed.
  source_url: https://github.com/nushell/nushell/releases
  source_tier: tier1_official_primary
  version_scope: 0.117.0
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Nushell book documents structured pipelines, table/record values, commands, config/env files, and plugins.
  source_url: https://www.nushell.sh/book/
  source_tier: tier1_official_primary
  version_scope: 0.117.x
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official nushell/nushell LICENSE file presents the MIT terms governing the project codebase."
  source_url: "https://github.com/nushell/nushell/blob/main/LICENSE"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Pre-1.0 (0.x) release cadence can change command behaviors; pin versions in shared scripts/CI images.
spec:
  interface: cli
  install_methods:
  - brew
  - cargo_install
  - apt_repository
  - winget
  - nix
  primary_workflows:
  - structured_data_pipelines
  - scripting
  - system_administration
  - api_querying
  config_files:
  - $XDG_CONFIG_HOME/nushell/config.nu
  - $XDG_CONFIG_HOME/nushell/env.nu
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Nushell

## Overview
Nushell (`nu`) is a cross-platform shell where pipeline stages pass structured data — tables, records, and lists — instead of text. Commands like `open`, `where`, `sort-by`, and `to json` operate on typed values, so JSON/CSV/YAML wrangling, API querying, and log analysis become one coherent language rather than `curl | jq | awk` chains. It remains pre-1.0 (0.x) with monthly releases.

## When to use
- Data-oriented shell work: APIs, logs, CSV/JSON transforms, Kubernetes/Docker output reshaping.
- Safer automation scripts where structured errors and typed values reduce silent failures.
- Interactive exploration of tabular command output (built-in `explore`).

## When to avoid
- Portable POSIX scripts for minimal containers/CI where only `sh` is guaranteed.
- Heavy reliance on bash/zsh plugins and muscle memory.

## Installation and setup
```bash
brew install nushell        # macOS/Linux (Homebrew)
# or release binary / cargo:
cargo install nu --locked
nu --version                # 0.117.0
```

## Configuration and usage
Set your prompt/editors in `config.nu`:

```nu
$env.config = {
  show_banner: false
  edit_mode: vi
  table: { mode: rounded }
}
$env.EDITOR = "nvim"
```

Structured pipeline example:

```nu
open resources.json
| where kind == "database_engine"
| sort-by name
| select name license
| to md --pretty
```

Run as a script in CI with pinned images: `docker run -it nushell/nushell:0.117.0 nu -c '...'` (verify current Docker tags per release).

## Limitations and trade-offs
- Non-POSIX syntax and 0.x churn: pin versions for shared automation.
- Smaller plugin ecosystem; some tasks still drop to externals (`^git`, `^rg`).
- Learning curve for pipeline-value thinking vs text streams.

## Security and trust
- Scripts and plugins execute with your full privileges; review third-party `.nu` modules and plugin binaries before loading.
- Nushell's `http` commands can exfiltrate data like any shell — apply the same credential hygiene as bash/curl.

## Version notes
- `0.117.0` is the latest verified release (2026-11-10, observed 2026-12-11).
- Config/env file formats evolve between minors — regenerate with `nu --dump-config` after upgrades.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `0.117.0` and `MIT` license | GitHub nushell/nushell releases + license | 2026-12-11 |
| `ev-002` | Structured pipelines, commands, config, plugins | nushell.sh/book | 2026-12-11 |

**Unknowns:** 0.x breaking-change cadence — pin Nushell versions in shared scripts.
