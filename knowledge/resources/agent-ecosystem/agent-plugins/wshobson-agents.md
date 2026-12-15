---
schema_version: "2.0.0"
id: "plugin:wshobson-agents"
record_revision: 2
kind: "plugin_extension"
name: "Wshobson Agents (Claude Code Plugin Marketplace)"
aliases:
  - "wshobson/agents"
  - "claude-code-workflows"
summary: "Multi-harness Claude Code plugin marketplace with 93 installable plugins bundling specialized agents, SKILL.md skills, commands, hooks, and MCP config."
primary_category: "agent-ecosystem"
subcategory: "agent-plugins"
tags:
  - "agent-plugin"
  - "agent-skill"
  - "mcp"
  - "extensible"
  - "open-source"
  - "multi-agent"
maintainer:
  name: "wshobson"
  type: "individual"
  url: "https://github.com/wshobson"
external_ids:
  github_repo: "wshobson/agents"
links:
  official_site: null
  documentation: "https://github.com/wshobson/agents/blob/main/README.md"
  repository: "https://github.com/wshobson/agents"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "MIT-licensed plugin marketplace; costs come only from the underlying agent products you run the plugins in."
  status: "verified"
  evidence_ids:
    - "ev-001"
platforms:
  - "linux"
  - "macos"
  - "windows"
languages:
  - "Markdown"
  - "JSON"
  - "Python"
software_status:
  state: "active"
  replaced_by: null
  note: "Unversioned marketplace repository (no release tags); adapters generate Codex, Cursor, OpenCode, Copilot, and Pi variants from Claude Code source."
verification:
  status: "verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 90
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "You want granular installable plugins (one per domain: python-development, security, cloud) via a Claude Code marketplace."
      evidence_ids:
        - "ev-002"
        - "ev-004"
    - statement: "You run multiple harnesses and want agents/skills generated for Codex, Cursor, OpenCode, or Copilot from one source."
      evidence_ids:
        - "ev-003"
  avoid_when:
    - statement: "You need JSON-schema conformance only (this is a working plugin repo, not the agentskills specification)."
      evidence_ids:
        - "ev-002"
    - statement: "You require release-tagged versions; the marketplace is unversioned, so pin a commit."
      evidence_ids:
        - "ev-002"
  tradeoffs:
    - statement: "93 plugins and hundreds of components give breadth, but generated-harness adapters lag native Claude Code features."
      evidence_ids:
        - "ev-003"
relationships:
  - target_id: "plugin:claude-code-plugins"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Publishes .claude-plugin marketplace entries consumed by the Claude Code plugin system."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "skill:anthropic-skills"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Plugin skills are SKILL.md folders loaded by the same agentskills.io mechanism."
    status: "verified"
    evidence_ids:
      - "ev-003"
  - target_id: "tech:claude-code"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "README quick start registers the marketplace inside Claude Code and installs python-development."
    status: "verified"
    evidence_ids:
      - "ev-002"
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
    - "hook_execution"
    - "filesystem_read"
    - "filesystem_write"
  trust_notes: "Plugins bundle hooks and MCP config that run with agent permissions; install only vetted plugins and pin the marketplace commit."
evidence:
  - id: "ev-001"
    claim: "Repository license is MIT according to GitHub license metadata for wshobson/agents."
    source_url: "https://github.com/wshobson/agents"
    source_tier: "tier1_official_primary"
    version_scope: "unversioned"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "README quick start: /plugin marketplace add wshobson/agents then /plugin install python-development@claude-code-workflows."
    source_url: "https://github.com/wshobson/agents/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "unversioned"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "README table lists 93 plugins and multi-harness install routes for Codex, Cursor, OpenCode, Copilot, and Pi."
    source_url: "https://github.com/wshobson/agents/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "unversioned"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "plugins/ directory lists installable plugin folders such as python-development and agent-orchestration."
    source_url: "https://github.com/wshobson/agents/tree/main/plugins"
    source_tier: "tier1_official_primary"
    version_scope: "unversioned"
    observed_at: "2026-12-11"
unknowns:
  - "No release tags: pin a marketplace commit hash and re-diff plugin contents before fleet updates."
spec:
  host_product_id: "claude-code"
  extension_format: ".claude-plugin marketplace with plugins/<name> directories (agents, skills, commands, hooks, .mcp.json)"
  install_method: "/plugin marketplace add wshobson/agents"
  marketplace_url: "https://github.com/wshobson/agents"
  permissions_manifest:
    - "agents"
    - "skills"
    - "commands"
    - "hooks"
    - "mcp_servers"
  config_keys:
    - "name"
    - "description"
    - "agents"
    - "skills"
    - "commands"
    - "hooks"
    - "mcpServers"
---

# Wshobson Agents (Claude Code Plugin Marketplace)

## Overview
Wshobson Agents (`wshobson/agents`) is a production-ready Claude Code plugin marketplace: 93 installable plugins (91 local plus 2 external) grouping specialized agents, SKILL.md skills, commands, hooks, and MCP configuration by domain. Components are authored once in Claude Code plugin format, and adapters generate variants for Codex, Cursor, OpenCode, GitHub Copilot, Antigravity, and Pi.

## When to use
- Cherry-picking domain plugins (for example `python-development`) instead of hand-writing agent sets.
- Multi-harness teams that want generated artifacts for Codex/Cursor/OpenCode from one Markdown source.

## When to avoid
- Pinned release trains: the repository publishes no tags, so pin a commit.
- Minimal setups needing a single hook rather than a marketplace of plugins.

## Installation and setup
Inside Claude Code:

```bash
/plugin marketplace add wshobson/agents
/plugin install python-development@claude-code-workflows
```

For OpenCode, clone the repo and run `make install-opencode` (requires `uv`); pin the cloned commit SHA for teams.

## Configuration and usage
Score a plugin's skills locally with the bundled evaluator before installing:

```bash
uv run --project plugins/plugin-eval plugin-eval score plugins/python-development/skills/python-testing-patterns --depth quick
```

Individual skills can also be installed without the marketplace:

```bash
npx skills add wshobson/agents --skill python-testing-patterns
```

## Limitations and trade-offs
- Generated variants for non-Claude harnesses lag native features and translate tool permissions imperfectly.
- Breadth is large: audit each plugin's hooks and MCP servers before enabling.

## Security and trust
- Treat every plugin as executable code: review hooks and `.mcp.json` commands.
- Pin marketplace commits in team configs; do not float main.

## Version notes
Recorded as `unversioned` with no `latest_stable`: the marketplace publishes no GitHub release tags (verified 2026-12-11), so no version is invented.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license | GitHub repository | 2026-12-11 |
| `ev-002` | Marketplace add/install quick start | GitHub README | 2026-12-11 |
| `ev-003` | 93 plugins, multi-harness routes | GitHub README | 2026-12-11 |
| `ev-004` | plugins/ directory contents | GitHub tree | 2026-12-11 |

**Unknowns:** No release tags: pin a marketplace commit hash and re-diff plugin contents before fleet updates.
