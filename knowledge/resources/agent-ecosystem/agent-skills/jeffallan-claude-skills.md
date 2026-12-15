---
schema_version: 2.0.0
id: skill:jeffallan-claude-skills
record_revision: 2
kind: agent_skill
name: Claude Skills (Jeffallan)
aliases:
- Jeffallan/claude-skills
- fullstack-dev-skills
summary: 72 specialized full-stack development skills for Claude Code, turning it into an expert pair programmer across the stack.
primary_category: agent-ecosystem
subcategory: agent-skills
tags:
- agent-skill
- agentskills-io
- llm
- open-source
- markdown
maintainer:
  name: Jeff Allan
  type: individual
  url: https://github.com/jeffallan
external_ids:
  github_repo: Jeffallan/claude-skills
links:
  official_site: null
  documentation: https://github.com/Jeffallan/claude-skills/blob/main/README.md
  repository: https://github.com/Jeffallan/claude-skills
  changelog: null
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed public skill collection.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- cross-platform
languages:
- Markdown
software_status:
  state: active
  replaced_by: null
  note: Community skill collection by Jeff Allan; no version recorded during verification (badge showed 0.5.4 at check time).
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: unversioned
  latest_stable: 0.5.4
  lts: null
  tracked_majors:
  - major: "0"
    status: "current"
    released_at: null
fit:
  use_when:
  - statement: You want full-stack specialist skills (frontend through backend) for Claude Code.
    evidence_ids:
    - ev-001
  avoid_when:
  - statement: You need non-Claude hosts only; this pack is Claude Code oriented per its README.
    evidence_ids:
    - ev-001
  tradeoffs:
  - statement: Focused 72-skill set is easier to vet than mega-collections.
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
  trust_notes: Skills execute with agent permissions; review each SKILL.md and any bundled script before global install and pin a commit hash for team rollouts.
evidence:
- id: ev-001
  claim: README presents 72 specialized skills for full-stack developers and documents `/plugin marketplace add jeffallan/claude-skills` plus an install for the fullstack-dev-skills plugin.
  source_url: https://github.com/Jeffallan/claude-skills/blob/main/README.md
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: ev-002
  claim: GitHub repository metadata shows MIT license for Jeffallan/claude-skills.
  source_url: https://github.com/Jeffallan/claude-skills
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official Jeffallan/claude-skills LICENSE file presents the MIT terms governing the project codebase."
  source_url: "https://github.com/Jeffallan/claude-skills/blob/main/LICENSE"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- 'Swap note: replaces wshobson/agents, whose repository is already recorded as plugin:wshobson-agents (duplicate repo avoided).'
- No release version was recorded during verification; pin a commit for team installs.
spec:
  spec_standard: agentskills.io
  compatible_agents:
  - claude-code
  trigger_summary: Full-stack development tasks matched by a specialist skill description.
  has_executable_scripts: true
  install_command: /plugin marketplace add jeffallan/claude-skills
  allowed_tools: []
  bundled_dirs: []
  content_hash_sha256: null
---

# Claude Skills (Jeffallan)

## Overview
Claude Skills (`Jeffallan/claude-skills`) is Jeff Allan's collection of 72 specialized skills for full-stack developers, packaging Claude Code as an expert pair programmer across frontend, backend, and related disciplines. It installs as a Claude Code plugin marketplace (`fullstack-dev-skills`).

## When to use
- Stack-test-driven development help from specialist skills inside Claude Code.
- Copying individual full-stack skills into your own agent setup.

## When to avoid
- Non-Claude agent hosts without checking per-skill portability.
- Enabling all 72 skills at once without need (trigger/context clutter).

## Installation and setup
Claude Code marketplace route from the README:

```bash
/plugin marketplace add jeffallan/claude-skills
/plugin install fullstack-dev-skills@fullstack-dev-skills
```

## Configuration and usage
Install the marketplace, then the plugin bundle; skills activate on description/customer-task match. See the repo QUICKSTART.md for alternative install methods.

## Limitations and trade-offs
- Claude Code-oriented packaging; other hosts need manual porting.
- No recorded release version in this record; pin a commit.

## Security and trust
- Review bundled scripts/references per skill before team rollout.
- Pin a reviewed commit hash.

## Version notes
Recorded as `unversioned` with no `latest_stable`: no GitHub release version was recorded during verification, so none is invented.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | README presents 72 specialized skills for full-stack developers and documents `/plugin marketplace add jeffallan/claude-skills` plus an install for the fullstack-dev-skills plugin. | github.com/Jeffallan/claude-skills/blob/main/README.md | 2026-12-11 |
| `ev-002` | GitHub repository metadata shows MIT license for Jeffallan/claude-skills. | github.com/Jeffallan/claude-skills | 2026-12-11 |

**Unknowns:** Swap note: replaces wshobson/agents, whose repository is already recorded as plugin:wshobson-agents (duplicate repo avoided). No release version was recorded during verification; pin a commit for team installs.
