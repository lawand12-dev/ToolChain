---
schema_version: 2.0.0
id: skill:claude-code-templates
record_revision: 2
kind: agent_skill
name: Claude Code Templates
aliases:
- davila7/claude-code-templates
- aitmpl
summary: Registry and CLI catalog of Claude Code components - skills, subagents, commands, hooks, MCPs, and settings - installable in one command.
primary_category: agent-ecosystem
subcategory: agent-skills
tags:
- agent-skill
- agentskills-io
- llm
- open-source
- extensible
maintainer:
  name: davila7
  type: individual
  url: https://github.com/davila7
external_ids:
  github_repo: davila7/claude-code-templates
links:
  official_site: https://www.aitmpl.com
  documentation: https://github.com/davila7/claude-code-templates/blob/main/README.md
  repository: https://github.com/davila7/claude-code-templates
  changelog: null
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed catalog/CLI; individual catalog components keep their own licences.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- cross-platform
languages:
- Markdown
- TypeScript
software_status:
  state: active
  replaced_by: null
  note: Community registry/CLI (aitmpl.com); component entries come from many authors.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: unversioned
  latest_stable: 1.29.7
  lts: null
  tracked_majors:
  - major: "1"
    status: "current"
    released_at: null
fit:
  use_when:
  - statement: You want a browsable Claude Code component catalog with one-command installs.
    evidence_ids:
    - ev-001
  avoid_when:
  - statement: You need only skills (no agents/commands/hooks/MCP settings) from a single-vendor source.
    evidence_ids:
    - ev-001
  tradeoffs:
  - statement: Catalog breadth trades against per-component licence/script review.
    evidence_ids:
    - ev-001
relationships:
- target_id: resource:agentskills-spec
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: Repository ships SKILL.md skills against the agentskills.io format.
  status: verified
  evidence_ids:
  - ev-001
- target_id: skill:anthropic-skills
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: Same SKILL.md ecosystem as Anthropic's reference skills; complementary curated packs.
  status: verified
  evidence_ids:
  - ev-001
- target_id: "tech:claude-code"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "The skills in this collection are packaged for use with Claude Code and compatible agent harnesses."
  status: "verified"
  evidence_ids: ["ev-001"]
security:
  execution_model: prompt_instructions
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: 'Catalog components are third-party contributed: review each component''s files (especially hooks/scripts) before installing.'
evidence:
- id: ev-001
  claim: README describes an open catalog of 1,980+ Claude Code components (skills, agents, commands, hooks, MCPs, settings) installable with `npx claude-code-templates@latest`.
  source_url: https://github.com/davila7/claude-code-templates/blob/main/README.md
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: ev-002
  claim: GitHub repository metadata shows MIT license for davila7/claude-code-templates.
  source_url: https://github.com/davila7/claude-code-templates
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official davila7/claude-code-templates LICENSE file presents the MIT terms governing the project codebase."
  source_url: "https://github.com/davila7/claude-code-templates/blob/main/LICENSE"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Individual catalog components carry their own licences; the MIT licence covers the catalog/CLI repository.
- No release version was recorded during verification; the CLI is consumed as @latest.
spec:
  spec_standard: agentskills.io
  compatible_agents:
  - claude-code
  trigger_summary: Installing Claude Code skills, agents, commands, hooks, MCP servers, or settings components.
  has_executable_scripts: true
  install_command: npx claude-code-templates@latest
  allowed_tools: []
  bundled_dirs: []
  content_hash_sha256: null
---

# Claude Code Templates

## Overview
Claude Code Templates (`davila7/claude-code-templates`, aitmpl.com) is an open registry and CLI for Claude Code configuration components: 1,980+ skills, subagents, slash commands, hooks, MCP servers, settings, and mods, each installable with one `npx` command (interactive browsing or direct component paths like `--skill creative-design/frontend-design`).

## When to use
- Discovering and installing Claude Code components beyond skills.md packs.
- Bootstrapping a Claude Code setup from vetted catalog components.

## When to avoid
- Installing hooks/settings components without reading them (they execute in your session).
- Expecting one licence/quality bar across contributor components.

## Installation and setup
Browse interactively or install a named component directly:

```bash
npx claude-code-templates@latest
# direct component examples:
npx claude-code-templates@latest --skill creative-design/frontend-design
npx claude-code-templates@latest --agent development-tools/code-reviewer
```

## Configuration and usage
Every component page on aitmpl.com shows its exact install command; add `--yes` to skip confirmation. The CLI also offers analytics/health subcommands.

## Limitations and trade-offs
- Third-party catalog: component quality and licences vary.
- Consumed as `@latest`, so pin behavior by reviewing installed files.

## Security and trust
- Read hooks and scripts before installing any component.
- Keep an inventory of installed components for audits.

## Version notes
Recorded as `unversioned`: the CLI is consumed via `@latest`; no release version was recorded during verification.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | README describes an open catalog of 1,980+ Claude Code components (skills, agents, commands, hooks, MCPs, settings) installable with `npx claude-code-templates@latest`. | github.com/davila7/claude-code-templates/blob/main/README.md | 2026-12-11 |
| `ev-002` | GitHub repository metadata shows MIT license for davila7/claude-code-templates. | github.com/davila7/claude-code-templates | 2026-12-11 |

**Unknowns:** Individual catalog components carry their own licences; the MIT licence covers the catalog/CLI repository. No release version was recorded during verification; the CLI is consumed as @latest.
