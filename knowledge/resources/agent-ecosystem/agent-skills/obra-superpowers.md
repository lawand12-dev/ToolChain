---
schema_version: "2.0.0"
id: "skill:obra-superpowers"
record_revision: 1
kind: "agent_skill"
name: "Superpowers"
aliases:
  - "obra/superpowers"
  - "Superpowers (obra)"
summary: "Agentic skills framework of composable development workflows (brainstorming, planning, subagent execution, TDD, debugging) for many coding harnesses."
primary_category: "agent-ecosystem"
subcategory: "agent-skills"
tags:
  - "agent-skill"
  - "agentskills-io"
  - "coding-agent"
  - "open-source"
  - "multi-agent"
maintainer:
  name: "Jesse Vincent (obra)"
  type: "individual"
  url: "https://github.com/obra"
external_ids:
  github_repo: "obra/superpowers"
links:
  official_site: null
  documentation: "https://github.com/obra/superpowers/blob/main/README.md"
  repository: "https://github.com/obra/superpowers"
  changelog: "https://github.com/obra/superpowers/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "MIT-licensed skill framework; using it inside a hosted coding agent follows that agent product's plan terms."
  status: "verified"
  evidence_ids:
    - "ev-001"
platforms:
  - "cross-platform"
languages:
  - "Markdown"
  - "Shell"
software_status:
  state: "active"
  replaced_by: null
  note: "Versioned releases reached v7.0.2; distributed both as SKILL.md skills and per-harness plugin packages."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "7.0.2"
  lts: null
  tracked_majors:
    - major: "7"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You want opinionated multi-step workflows (plan, execute with subagents, verify) in Claude Code, Codex, or Cursor."
      evidence_ids:
        - "ev-002"
    - statement: "You need one skill set reused across several agent harnesses instead of per-agent prompt copies."
      evidence_ids:
        - "ev-002"
  avoid_when:
    - statement: "You want a single narrow skill; Superpowers installs a workflow suite with session hooks."
      evidence_ids:
        - "ev-002"
        - "ev-003"
    - statement: "You forbid third-party session-start hooks running commands in your agent environment."
      evidence_ids:
        - "ev-003"
  tradeoffs:
    - statement: "Per-harness plugin routes drift (Cursor, Gemini, Copilot each install differently) versus one skills.sh copy."
      evidence_ids:
        - "ev-002"
relationships:
  - target_id: "plugin:claude-code-plugins"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Ships as a Claude Code plugin via the official marketplace and the obra marketplace."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "skill:anthropic-skills"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Both distribute SKILL.md packs against the agentskills.io specification."
    status: "verified"
    evidence_ids:
      - "ev-004"
  - target_id: "tech:claude-code"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Primary harness; README documents Claude Code marketplace installation first."
    status: "verified"
    evidence_ids:
      - "ev-002"
security:
  execution_model: "prompt_instructions"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
    - "hook_execution"
    - "subagent_execution"
  trust_notes: "Superpowers installs session hooks and directs subagent execution; review hook scripts and pin the v7.0.2 tag for team installs."
evidence:
  - id: "ev-001"
    claim: "Repository license is MIT according to the GitHub license metadata for obra/superpowers."
    source_url: "https://github.com/obra/superpowers"
    source_tier: "tier1_official_primary"
    version_scope: "7.0.2"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "README documents per-harness installation: Claude Code, Codex, Cursor, Gemini CLI, Copilot, OpenCode, and others."
    source_url: "https://github.com/obra/superpowers/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "skills.sh directory lists obra/superpowers with 15 skills installable via npx skills add obra/superpowers."
    source_url: "https://www.skills.sh/obra/superpowers"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "GitHub release tags for obra/superpowers reach v7.0.2, confirming the current stable major line."
    source_url: "https://github.com/obra/superpowers/releases/tag/v7.0.2"
    source_tier: "tier1_official_primary"
    version_scope: "7.0.2"
    observed_at: "2026-12-11"
unknowns:
  - "Hook behavior varies per harness; verify session-start side effects in each host before fleet rollout."
spec:
  spec_standard: "agentskills.io"
  compatible_agents:
    - "claude-code"
    - "codex"
    - "cursor"
    - "gemini-cli"
    - "opencode"
  trigger_summary: "Activates for multi-step development: brainstorming, writing and executing plans with subagents, TDD, systematic debugging, and reviews."
  has_executable_scripts: true
  install_command: "npx skills add obra/superpowers"
  allowed_tools: []
  bundled_dirs: []
  content_hash_sha256: null
---

# Superpowers

## Overview
Superpowers (`obra/superpowers`) is Jesse Vincent's agentic skills framework: a suite of composable SKILL.md workflows covering brainstorming, plan writing and execution dispatching fresh subagents per task, test-driven development, systematic debugging, and branch review. It ships both as portable skills (15 listed on skills.sh) and as per-harness plugin packages for Claude Code, Codex, Cursor, Gemini CLI, Copilot, OpenCode, and others, at the v7.0.2 release line.

## When to use
- Teams wanting one opinionated workflow system across several coding agents.
- Long tasks that benefit from explicit plan/execute/verify phases with subagent-per-task discipline.

## When to avoid
- Minimal setups that only need one narrow skill without session hooks.
- Environments where third-party hooks may not execute shell commands.

## Installation and setup
Skills-CLI route (portable copy):

```bash
npx skills add obra/superpowers
```

Claude Code plugin route (pin the marketplace to the v7.0.2 tag in team configs):

```bash
/plugin marketplace add obra/superpowers-marketplace
/plugin install superpowers@superpowers-marketplace
```

## Configuration and usage
Install separately per harness (README requirement), then invoke workflows by describing the task; the skills themselves instruct the agent to brainstorm before building and to dispatch a fresh subagent per implementation task with review gates.

```text
Use Superpowers: brainstorm this feature, write a plan, then execute
it task-by-task with subagents and verify each step.
```

## Limitations and trade-offs
- Installation differs per harness; the portable skills.sh copy and plugin copies can drift.
- Session hooks add startup behavior that must be understood before fleet rollout.

## Security and trust
- Review hook scripts before enabling; hooks run with your agent's permissions.
- Pin the v7.0.2 tag/commit for reproducible team installs rather than floating main.

## Version notes
- `7.0.2` is the latest verified stable release (verified 2026-12-11 via repository tags).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license | GitHub repository | 2026-12-11 |
| `ev-002` | Per-harness installation routes | GitHub README | 2026-12-11 |
| `ev-003` | 15 skills, skills.sh install | skills.sh directory | 2026-12-11 |
| `ev-004` | v7.0.2 release tag | GitHub releases | 2026-12-11 |

**Unknowns:** Hook behavior varies per harness; verify session-start side effects in each host before fleet rollout.
