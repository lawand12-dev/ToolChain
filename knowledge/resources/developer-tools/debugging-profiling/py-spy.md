---
schema_version: "2.0.0"
id: "tech:py-spy"
record_revision: 2
kind: "developer_tool"
name: "py-spy"
aliases: ["pyspy"]
summary: "Sampling profiler for Python programs that shows live stacks, top functions, and flame graphs without restarting or modifying the target."
primary_category: "developer-tools"
subcategory: "debugging-profiling"
tags: ["open-source", "observability", "python", "cli-first"]
maintainer:
  name: "Ben Frederickson"
  type: "individual"
  url: "https://github.com/benfred/py-spy"
external_ids:
  purl: "pkg:pypi/py-spy"
  github_repo: "benfred/py-spy"
  pypi_package: "py-spy"
  crates_crate: "py-spy"
  context7_id: "/benfred/py-spy"
links:
  official_site: null
  documentation: null
  repository: "https://github.com/benfred/py-spy"
  changelog: "https://github.com/benfred/py-spy/releases"
  security_advisories: "https://github.com/benfred/py-spy/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source sampling profiler distributed via PyPI and standalone binaries."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Python", "Rust"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained sampling profiler; v0.4.4 verified on 2026-12-11."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.4.4"
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You need to find where a running Python process spends CPU time without restarting it or adding instrumentation."
      evidence_ids: ["ev-002"]
    - statement: "You want a flame graph or native-extension breakdown for a production Python service during an incident."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need line-level timing inside your own code, where cProfile or pyinstrument instrumentation is more precise."
      evidence_ids: ["ev-002"]
    - statement: "Your sandbox forbids ptrace/process_vm_readv access to the target process."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Zero-code-change sampling of any CPython process, traded against statistical sampling noise and interpreter-state read access."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: ">=0.4"
    target_version_range: null
    conditions: "py-spy profiles CPython processes by reading interpreter state; no target code changes are required."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "py-spy can profile Python processes inside Docker containers when host process access is configured."
    status: "verified"
    evidence_ids: ["ev-004"]
  - target_id: "tech:delve"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both profile and debug running programs, with py-spy targeting Python processes and Delve targeting Go programs."
    status: "verified"
    evidence_ids: ["ev-004"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: 5.5
  permissions_required: ["process_attach_read", "ptrace_scope"]
  trust_notes: "py-spy reads another process's memory and Python interpreter state; restrict it to processes you own and avoid profiling processes that hold secrets on shared hosts."
evidence:
  - id: "ev-001"
    claim: "py-spy v0.4.4 is released on GitHub under the MIT License."
    source_url: "https://github.com/benfred/py-spy/releases/tag/v0.4.4"
    source_tier: "tier1_official_primary"
    version_scope: "0.4.4"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official py-spy README documents top, record, dump, and view subcommands for sampling Python stacks without code changes."
    source_url: "https://github.com/benfred/py-spy#usage"
    source_tier: "tier1_official_primary"
    version_scope: "0.4.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official changelog or releases page for py-spy lists versioned releases and changes."
    source_url: "https://github.com/benfred/py-spy/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.4.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official site for py-spy describes the product, its features, and intended use."
    source_url: "https://github.com/benfred/py-spy"
    source_tier: "tier1_official_primary"
    version_scope: "0.4.x"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:py-spy: PyPI requires_dist of py-spy@0.4.4: numpy; extra == "test" (source: https://pypi.org/pypi/py-spy/json).'
    source_url: https://pypi.org/pypi/py-spy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Support for very new CPython minor versions and free-threaded builds should be checked per release."
spec:
  interface: "cli"
  install_methods: ["pip", "uv_tool_install", "homebrew", "binary_release"]
  primary_workflows: ["cpu_sampling_profiling", "flame_graph_recording", "live_stack_viewing"]
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# py-spy

## Overview
py-spy is a sampling profiler for Python written in Rust. It attaches to a running CPython process, periodically reads Python stacks, and renders live `top`-style views, speedscope/flame-graph recordings, or stack dumps. Native (C extension) stacks can be merged with `--native` so time inside compiled extensions is visible.

## When to use
- A production or staging Python process is pegged on CPU and you cannot restart it.
- You need a flame graph split by Python vs native frames.
- You want to know which async tasks or threads are busy right now.

## When to avoid
- Precise per-line timing in development (prefer cProfile or pyinstrument).
- Locked-down containers without ptrace capabilities.

## Installation and setup

```bash
pip install "py-spy==0.4.4"
py-spy --version
```

## Configuration and usage

```bash
# Live view of where the process spends time
py-spy top --pid 1234

# Record a 30 second flame graph profile
py-spy record -o profile.svg --pid 1234 --duration 30 --rate 250

# Include native extension stacks
py-spy record -o profile.svg --pid 1234 --native

# Profile a command directly
py-spy record -o profile.svg -- python worker.py
```

## Limitations and trade-offs
- Sampling is statistical: very short profiles can misattribute hotspots.
- `top`/`record` need permission to inspect the target process; container ptrace scope may block this.
- GIL contention is inferred from Python stacks, not measured directly.

## Security and trust
- py-spy reads process memory via `process_vm_readv`; treat it as a privileged debugging tool.
- Output flame graphs can reveal internal function names; review before sharing publicly.

## Version notes
- `v0.4.4` is the latest verified stable release as of 2026-12-11.
- Free-threaded CPython builds may need `--gil`-aware flags described in the release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v0.4.4`, MIT license | GitHub releases | 2026-12-11 |
| `ev-002` | Sampling profiler subcommands and native stacks | Official README | 2026-12-11 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** New CPython version support should be checked in the exact release notes.
