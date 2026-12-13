---
schema_version: "2.0.0"
id: "plugin:oh-my-claudecode"
record_revision: 1
kind: "plugin_extension"
name: "Oh My Claudecode"
aliases:
  - "oh-my-claudecode"
  - "OMC"
  - "oh-my-claude-sisyphus"
summary: "Multi-agent orchestration plugin for Claude Code bundling autopilot/team skills, agent teams, and worker spawning across Codex, Gemini, Cursor, and other CLIs."
primary_category: "agent-ecosystem"
subcategory: "agent-plugins"
tags:
  - "agent-plugin"
  - "agent-skill"
  - "multi-agent"
  - "coding-agent"
  - "open-source"
maintainer:
  name: "Yeachan Heo"
  type: "individual"
  url: "https://github.com/Yeachan-Heo"
external_ids:
  github_repo: "Yeachan-Heo/oh-my-claudecode"
  npm_package: "oh-my-claude-sisyphus"
  purl: "pkg:npm/oh-my-claude-sisyphus"
links:
  official_site: null
  documentation: "https://github.com/Yeachan-Heo/oh-my-claudecode/blob/main/README.md"
  repository: "https://github.com/Yeachan-Heo/oh-my-claudecode"
  changelog: "https://github.com/Yeachan-Heo/oh-my-claudecode/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "MIT-licensed plugin and npm runtime; underlying model/API usage in Claude Code and spawned CLIs follows those vendors' terms."
  status: "verified"
  evidence_ids:
    - "ev-001"
    - "ev-003"
platforms:
  - "linux"
  - "macos"
  - "windows"
languages:
  - "TypeScript"
  - "Markdown"
  - "Shell"
software_status:
  state: "active"
  replaced_by: null
  note: "Plugin manifest and npm runtime both at 5.8.10; project branded oh-my-claudecode while the npm package is oh-my-claude-sisyphus."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "5.8.10"
  lts: null
  tracked_majors:
    - major: "5"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You want Claude Code autopilot and team orchestration that spawns worker CLIs (Codex, Gemini, Cursor) on demand."
      evidence_ids:
        - "ev-002"
    - statement: "You need dozens of bundled skills (architect, autopilot, arena, babysit) behind one plugin install."
      evidence_ids:
        - "ev-001"
  avoid_when:
    - statement: "You run a single-agent setup with no need for multi-agent teams or worker spawning."
      evidence_ids:
        - "ev-002"
    - statement: "You cannot install the peer CLIs (codex, gemini, cursor-agent) the team workers delegate to."
      evidence_ids:
        - "ev-002"
  tradeoffs:
    - statement: "Orchestration power trades against subscription burn: parallel workers multiply model usage per task."
      evidence_ids:
        - "ev-002"
relationships:
  - target_id: "plugin:claude-code-plugins"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Installs through the Claude Code plugin marketplace system as oh-my-claudecode."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:claude-code"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "The plugin extends Claude Code sessions; terminal commands run via the omc CLI runtime."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:cursor"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Team workers can delegate implementation/review stages to cursor-agent."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: tech:modelcontextprotocol-sdk
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:ajv
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:better-sqlite3
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:chalk
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:commander
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:tsx
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:zod
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required:
    - "shell_execution"
    - "subagent_execution"
    - "filesystem_write"
  trust_notes: "OMC spawns subagents and external CLIs with your credentials; review hooks/skills and pin 5.8.10 before fleet use."
evidence:
  - id: "ev-001"
    claim: "plugin.json declares name oh-my-claudecode, version 5.8.10, MIT license, and multi-agent orchestration skills."
    source_url: "https://raw.githubusercontent.com/Yeachan-Heo/oh-my-claudecode/main/.claude-plugin/plugin.json"
    source_tier: "tier1_official_primary"
    version_scope: "5.8.10"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "README documents marketplace install (/plugin marketplace add then /plugin install oh-my-claudecode) and team worker CLIs."
    source_url: "https://github.com/Yeachan-Heo/oh-my-claudecode/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "npm registry lists oh-my-claude-sisyphus latest 5.8.10 under MIT from the oh-my-claudecode repository."
    source_url: "https://www.npmjs.com/package/oh-my-claude-sisyphus"
    source_tier: "tier1_official_primary"
    version_scope: "5.8.10"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "GitHub release tags for Yeachan-Heo/oh-my-claudecode reach v5.8.10."
    source_url: "https://github.com/Yeachan-Heo/oh-my-claudecode/releases/tag/v5.8.10"
    source_tier: "tier1_official_primary"
    version_scope: "5.8.10"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:modelcontextprotocol-sdk for plugin:oh-my-claudecode: npm registry dependencies of oh-my-claude-sisyphus@5.8.10: @modelcontextprotocol/sdk ^1.32.0 (source: https://registry.npmjs.org/oh-my-claude-sisyphus).'
    source_url: https://registry.npmjs.org/oh-my-claude-sisyphus
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:ajv for plugin:oh-my-claudecode: npm registry dependencies of oh-my-claude-sisyphus@5.8.10: ajv ^8.18.0 (source: https://registry.npmjs.org/oh-my-claude-sisyphus).'
    source_url: https://registry.npmjs.org/oh-my-claude-sisyphus
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:better-sqlite3 for plugin:oh-my-claudecode: npm registry dependencies of oh-my-claude-sisyphus@5.8.10: better-sqlite3 ^12.10.0 (source: https://registry.npmjs.org/oh-my-claude-sisyphus).'
    source_url: https://registry.npmjs.org/oh-my-claude-sisyphus
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:chalk for plugin:oh-my-claudecode: npm registry dependencies of oh-my-claude-sisyphus@5.8.10: chalk ^5.3.0 (source: https://registry.npmjs.org/oh-my-claude-sisyphus).'
    source_url: https://registry.npmjs.org/oh-my-claude-sisyphus
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:commander for plugin:oh-my-claudecode: npm registry dependencies of oh-my-claude-sisyphus@5.8.10: commander ^12.1.0 (source: https://registry.npmjs.org/oh-my-claude-sisyphus).'
    source_url: https://registry.npmjs.org/oh-my-claude-sisyphus
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:tsx for plugin:oh-my-claudecode: npm registry dependencies of oh-my-claude-sisyphus@5.8.10: tsx ^4.19.2 (source: https://registry.npmjs.org/oh-my-claude-sisyphus).'
    source_url: https://registry.npmjs.org/oh-my-claude-sisyphus
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:zod for plugin:oh-my-claudecode: npm registry dependencies of oh-my-claude-sisyphus@5.8.10: zod ^3.23.8 (source: https://registry.npmjs.org/oh-my-claude-sisyphus).'
    source_url: https://registry.npmjs.org/oh-my-claude-sisyphus
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Worker CLI availability and pricing change per vendor; verify codex/gemini/cursor-agent installs before enabling teams."
spec:
  host_product_id: "claude-code"
  extension_format: ".claude-plugin/plugin.json plus skills/, commands/, hooks/ and omc CLI runtime (oh-my-claude-sisyphus)"
  install_method: "/plugin marketplace add https://github.com/Yeachan-Heo/oh-my-claudecode"
  marketplace_url: "https://github.com/Yeachan-Heo/oh-my-claudecode"
  permissions_manifest:
    - "skills"
    - "commands"
    - "hooks"
    - "subagents"
    - "worker_clis"
  config_keys:
    - "name"
    - "version"
    - "skills"
    - "mcpServers"
    - "OMC_PLUGIN_ROOT"
---

# Oh My Claudecode

## Overview
Oh My Claudecode (OMC) is a multi-agent orchestration plugin for Claude Code: an `autopilot` mode, agent teams, and on-demand workers that spawn external CLIs (Codex, Gemini, Antigravity, Cursor Agent), plus dozens of bundled skills (architect, arena, babysit, benchmark-checklist, and more). The plugin manifest and the npm runtime package (`oh-my-claude-sisyphus`, keep the older name in mind when upgrading) are both at 5.8.10, MIT-licensed.

## When to use
- Claude Code workflows that parallelize research, implementation, and review across agent teams.
- Delegating stages to best-of-breed CLIs (for example Codex for implementation, Gemini for design review).

## When to avoid
- Single-agent sessions where orchestration overhead exceeds the task size.
- Environments without the peer CLIs or subscription headroom for parallel workers.

## Installation and setup
```bash
# Inside Claude Code:
/plugin marketplace add https://github.com/Yeachan-Heo/oh-my-claudecode
/plugin install oh-my-claudecode
```

Terminal runtime (pinned):

```bash
npm install -g oh-my-claude-sisyphus@5.8.10
omc --version
```

## Configuration and usage
In-session skills run inside Claude Code after install; team stages delegate to worker CLIs, for example configuring autopilot's implementation stage to `omc team 1:cursor "..."` per the README. Update the marketplace (`/plugin marketplace update omc`) before re-running setup on upgrades.

```text
Run autopilot on this issue: plan with the architect skill, implement
with a team worker, and verify before finishing.
```

## Limitations and trade-offs
- Parallel workers multiply subscription/API consumption; size teams to the task.
- Two names for one project (plugin `oh-my-claudecode`, npm `oh-my-claude-sisyphus`) confuse upgrades.
- A known npm warning about `prebuild-install` during native installs is documented as benign.

## Security and trust
- OMC executes hooks and spawns CLIs under your credentials; review skills before fleet rollout.
- Pin 5.8.10 in team configs and audit worker prompts touching production systems.

## Version notes
- `5.8.10` is the latest verified stable release across plugin.json, npm, and GitHub tags (verified 2026-12-11).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Manifest version, MIT, skills list | plugin.json raw | 2026-12-11 |
| `ev-002` | Marketplace install and team workers | GitHub README | 2026-12-11 |
| `ev-003` | npm runtime 5.8.10 MIT | npm registry | 2026-12-11 |
| `ev-004` | v5.8.10 release tag | GitHub releases | 2026-12-11 |

**Unknowns:** Worker CLI availability and pricing change per vendor; verify codex/gemini/cursor-agent installs before enabling teams.
