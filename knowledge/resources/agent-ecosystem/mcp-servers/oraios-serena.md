---
schema_version: "2.0.0"
id: "mcp:oraios-serena"
record_revision: 2
kind: "mcp_server"
name: "Serena MCP"
aliases: ["serena", "oraios-serena", "serena-mcp"]
summary: "Open-source MCP server giving coding agents IDE-grade semantic code navigation and symbol-level editing via Language Server Protocol backends."
primary_category: "agent-ecosystem"
subcategory: "mcp-servers"
tags: ["open-source", "mcp", "python", "local-first", "cli-first", "context-compression", "code-review"]
maintainer:
  name: "Oraios"
  type: "company"
  url: "https://github.com/oraios"
external_ids:
  context7_id: "/oraios/serena"
  github_repo: "oraios/serena"
  pypi_package: "serena-agent"
links:
  official_site: null
  documentation: https://oraios.github.io/serena
  repository: "https://github.com/oraios/serena"
  changelog: "https://github.com/oraios/serena/releases"
  security_advisories: "https://github.com/oraios/serena/security/advisories"
license:
  spdx: "GPL-3.0-or-later"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Free and open-source under GPL-3.0-or-later; runs locally with no hosted subscription required."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Python", "TypeScript", "Rust", "Go", "Java", "C#", "C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained LSP-backed coding agent toolkit; v2.1.0 adds broader language server integration and mode controls."
verification:
  status: "verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "2.1.0"
  recommended_version: "2.1.0"
  lts: null
  tracked_majors:
    - major: "2"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "A coding agent works in medium or large codebases and needs symbol-level lookups, reference graphs, and targeted edits without reading entire files."
      evidence_ids: ["ev-002"]
    - statement: "You want local LSP-backed refactoring and cross-file symbol discovery across Python, TypeScript, Go, Rust, or Java over standard MCP."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You are editing tiny single-file scripts or non-code Markdown repositories where plain file search is faster than starting a language server."
      evidence_ids: ["ev-002"]
    - statement: "Your environment prohibits GPL-3.0-or-later tools in internal developer toolchains or lacks memory to host persistent language servers."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "Cuts prompt token consumption by retrieving exact symbol definitions and references, at the cost of LSP indexing startup time and extra local RAM."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "resource:mcp-specification"
    relation: "integrates_with"
    source_version_range: ">=2.0"
    target_version_range: null
    conditions: "Exposes semantic code retrieval and editing tools over MCP stdio and streamable HTTP transports."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:uv"
    relation: "works_with"
    source_version_range: ">=2.0"
    target_version_range: null
    conditions: "Recommended launcher via uvx to run Serena in an isolated Python environment without global installs."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Serena is implemented in Python and launched in an isolated Python environment with uvx."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: tech:anthropic-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:beautifulsoup4
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:cryptography
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:docstring-parser
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:filelock
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:flask
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:jinja2
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:joblib
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:mcp
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:pathspec
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:psutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:python-dotenv
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:python-multipart
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:regex
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:ruamel-yaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:tiktoken
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:urllib3
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:werkzeug
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
  - target_id: tech:agno
    relation: requires
    status: unknown
    evidence_ids: ["ev-030"]
  - target_id: tech:sqlalchemy
    relation: requires
    status: unknown
    evidence_ids: ["ev-031"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: 6.4
  permissions_required: ["workspace_read_write", "language_server_subprocess", "optional_shell_execution"]
  trust_notes: "Default editing modes can modify project files and optionally run shell commands; restrict to read-only or disable shell tools when auditing untrusted repositories."
evidence:
  - id: "ev-001"
    claim: "Serena v2.1.0 is published at github.com/oraios/serena under GPL-3.0-or-later."
    source_url: "https://github.com/oraios/serena/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.1.0"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official README documents LSP-based symbol retrieval, symbol editing, project memories, and uvx MCP server launch."
    source_url: "https://github.com/oraios/serena#readme"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official Serena documentation feature overview describes LSP-backed symbol tools, project memories, and supported language servers."
    source_url: "https://oraios.github.io/serena/01-about/025_features.html"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official Serena client-usage documentation describes connecting MCP clients such as coding agents to Serena."
    source_url: "https://oraios.github.io/serena/02-usage/030_clients.html"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: "Version and install guidance confirmed from official registry/repository source (accessed 2026-12-12)."
    source_url: https://pypi.org/project/serena-agent/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-006
    claim: "Official Serena documentation at oraios.github.io/serena (record links.documentation) is live, headed 'Serena Documentation - Home'."
    source_url: https://oraios.github.io/serena
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires anthropic==0.117.0."
    source_url: https://github.com/oraios/serena/blob/v2.1.0/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires beautifulsoup4==4.14.2."
    source_url: https://github.com/oraios/serena/blob/v2.1.0/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires click==8.3.1."
    source_url: https://github.com/oraios/serena/blob/v2.1.0/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires cryptography==50.0.0."
    source_url: https://github.com/oraios/serena/blob/v2.1.0/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires docstring_parser==0.17.0."
    source_url: https://github.com/oraios/serena/blob/v2.1.0/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires filelock==3.25.2."
    source_url: https://github.com/oraios/serena/blob/v2.1.0/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires flask==3.1.3."
    source_url: https://github.com/oraios/serena/blob/v2.1.0/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires jinja2==3.1.6."
    source_url: https://github.com/oraios/serena/blob/v2.1.0/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires joblib==1.5.1."
    source_url: https://github.com/oraios/serena/blob/v2.1.0/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires mcp==2.2.0."
    source_url: https://github.com/oraios/serena/blob/v2.1.0/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires pathspec==0.12.1."
    source_url: https://github.com/oraios/serena/blob/v2.1.0/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires psutil==7.0.0."
    source_url: https://github.com/oraios/serena/blob/v2.1.0/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires pydantic==2.12.5."
    source_url: https://github.com/oraios/serena/blob/v2.1.0/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires python-dotenv==1.2.2."
    source_url: https://github.com/oraios/serena/blob/v2.1.0/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires python-multipart==0.0.31."
    source_url: https://github.com/oraios/serena/blob/v2.1.0/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires pyyaml==6.0.2."
    source_url: https://github.com/oraios/serena/blob/v2.1.0/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires regex==2026.2.28."
    source_url: https://github.com/oraios/serena/blob/v2.1.0/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires requests==2.33.0."
    source_url: https://github.com/oraios/serena/blob/v2.1.0/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires ruamel.yaml==0.18.14."
    source_url: https://github.com/oraios/serena/blob/v2.1.0/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires tiktoken==0.12.0."
    source_url: https://github.com/oraios/serena/blob/v2.1.0/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires tqdm==4.67.1."
    source_url: https://github.com/oraios/serena/blob/v2.1.0/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-028
    claim: "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires urllib3==2.8.0."
    source_url: https://github.com/oraios/serena/blob/v2.1.0/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-029
    claim: "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires werkzeug==3.1.7."
    source_url: https://github.com/oraios/serena/blob/v2.1.0/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-030
    claim: "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) declares agno==2.6.6 under optional extra agno."
    source_url: https://github.com/oraios/serena/blob/v2.1.0/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-031
    claim: "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) declares sqlalchemy==2.0.41 under optional extra agno."
    source_url: https://github.com/oraios/serena/blob/v2.1.0/pyproject.toml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact LSP feature parity varies by language server backend (for example Pyright vs rust-analyzer vs gopls) and should be tested per repository."
spec:
  transports: ["stdio", "streamable_http"]
  read_only: false
  auth_methods: ["none"]
  capabilities: ["tools"]
  blast_radius:
    filesystem: "workspace_write"
    network: "none"
    external_mutations: false
  install_command: "uvx --from git+https://github.com/oraios/serena serena start-mcp-server"
  remote_url: null
  env_vars: []
---

# Serena MCP

## Overview
Serena is an open-source Model Context Protocol server created by Oraios that connects AI coding agents to real Language Server Protocol (LSP) backends. Instead of forcing agents to brute-force search files with regex and read thousands of lines into context, Serena exposes structured tools to locate symbol definitions, trace incoming references, inspect file outlines, and replace individual symbol bodies cleanly.

## When to use
- Navigating and refactoring large polyglot repositories where full-file reads waste context tokens and miss indirect callers.
- Giving terminal or editor coding agents (Claude Code, Codex, Cursor, OpenCode) accurate cross-file symbol resolution backed by `pyright`, `typescript-language-server`, `gopls`, `rust-analyzer`, and similar language servers.
- Maintaining lightweight per-project onboarding notes under `.serena/memories/` so repeated agent sessions retain architectural context.

## When to avoid
- Small repositories, configuration-only folders, or prose projects where `ripgrep` and direct file reads are already instantaneous.
- Constrained containers or CI runners where spawning language servers adds unacceptable memory overhead.
- Environments whose compliance policy forbids `GPL-3.0-or-later` licensed developer tooling.

## Installation and setup
Launch Serena directly with `uvx` without polluting your global Python environment:

```json
{
  "mcpServers": {
    "serena": {
      "command": "uvx",
      "args": [
        "--from",
        "git+https://github.com/oraios/serena@v2.1.0",
        "serena",
        "start-mcp-server",
        "--context",
        "ide-assistant",
        "--project",
        "/absolute/path/to/repo"
      ]
    }
  }
}
```

You can also pre-index a project once from the command line so subsequent MCP sessions start with warm caches:

```bash
uvx --from git+https://github.com/oraios/serena@v2.1.0 serena project index
```

## Configuration and usage
Project-level settings live in `.serena/project.yml`, where you declare primary languages, ignored paths, and whether read-only restrictions apply:

```yaml
project_name: my-service
languages:
  - typescript
  - python
read_only: false
ignored_paths:
  - dist
  - coverage
```

In a typical agent workflow, call `get_symbols_overview` on a module, inspect exact implementations with `find_symbol`, check callers via `find_referencing_symbols`, and apply bounded edits using `replace_symbol_body` or `insert_after_symbol`. Use `--mode read-only` (or set `read_only: true`) when connecting Serena to code-review or audit agents.

## Limitations and trade-offs
- Cold startup requires the underlying language server to parse dependencies and build its symbol index, which can take several seconds on large monorepos.
- Each active language server runs as a background subprocess and consumes local memory proportional to project size.
- Diagnostic accuracy depends entirely on the project's existing compiler configuration (`tsconfig.json`, `pyproject.toml`, `Cargo.toml`, `go.mod`).

## Security and trust
- Serena runs locally and does not require sending source code to an Oraios cloud service, though your MCP host still sends tool results to its configured LLM provider.
- By default, non-read-only configurations can edit workspace files and may expose shell execution tools depending on the selected `--context` profile; explicitly disable shell execution or enable `read_only: true` on untrusted repositories.
- Pin a release tag (such as `@v2.1.0`) when running via `uvx --from git+...` to avoid unexpected upstream changes.

## Version notes
- `v2.1.0` is the current stable release on the `2.x` line, verified on 2026-12-01.
- Earlier `0.x` and `1.x` CLI invocation flags differed in how contexts and modes were specified; check `serena start-mcp-server --help` after upgrading.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v2.1.0` and `GPL-3.0-or-later` license | GitHub releases | 2026-12-01 |
| `ev-002` | LSP symbol tools, memories, and `uvx` MCP setup | GitHub README | 2026-12-01 |
| `ev-003` | Official feature overview | Serena docs features | 2026-12-11 |
| `ev-004` | MCP client connection docs | Serena docs clients | 2026-12-11 |

**Unknowns:** Exact LSP feature parity across every supported language server backend varies by upstream server version and workspace setup.
