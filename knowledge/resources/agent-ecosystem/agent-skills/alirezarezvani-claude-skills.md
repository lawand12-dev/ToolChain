---
schema_version: 2.0.0
id: skill:alirezarezvani-claude-skills
record_revision: 2
kind: agent_skill
name: Claude Skills (alirezarezvani)
aliases:
- alirezarezvani/claude-skills
summary: 'Large multi-domain Claude Code skill/plugin collection: 435 skills and agents spanning engineering, product, marketing, compliance, and finance.'
primary_category: agent-ecosystem
subcategory: agent-skills
tags:
- agent-skill
- agentskills-io
- llm
- open-source
- markdown
maintainer:
  name: Ali Reza Rezvani
  type: individual
  url: https://github.com/alirezarezvani
external_ids:
  github_repo: alirezarezvani/claude-skills
links:
  official_site: null
  documentation: https://github.com/alirezarezvani/claude-skills/blob/main/README.md
  repository: https://github.com/alirezarezvani/claude-skills
  changelog: null
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed public collection.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- cross-platform
languages:
- Markdown
- Python
software_status:
  state: active
  replaced_by: null
  note: Community mega-collection; no version recorded during verification.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: unversioned
  latest_stable: 2.14.20
  lts: null
  tracked_majors:
  - major: "2"
    status: "current"
    released_at: null
fit:
  use_when:
  - statement: You want broad skill coverage (engineering plus business domains) in one marketplace.
    evidence_ids:
    - ev-001
  avoid_when:
  - statement: You need a minimal, single-purpose skill set; 435 skills is a lot of surface to vet.
    evidence_ids:
    - ev-001
  tradeoffs:
  - statement: Breadth and multi-agent support trade against per-skill review burden.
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
  claim: README presents 435 production-ready skills, 137 agents, custom commands, and references/scripts for Claude Code and other agents, installed via plugin marketplace.
  source_url: https://github.com/alirezarezvani/claude-skills/blob/main/README.md
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: ev-002
  claim: GitHub repository metadata shows MIT license for alirezarezvani/claude-skills.
  source_url: https://github.com/alirezarezvani/claude-skills
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official alirezarezvani/claude-skills LICENSE file presents the MIT terms governing the project codebase."
  source_url: "https://github.com/alirezarezvani/claude-skills/blob/main/LICENSE"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- No release version was recorded during verification; pin a commit hash for reproducible installs.
spec:
  spec_standard: agentskills.io
  compatible_agents:
  - claude-code
  - codex
  - cursor
  - gemini-cli
  trigger_summary: Engineering, product, marketing, compliance, or finance tasks matched by a specialist skill.
  has_executable_scripts: true
  install_command: /plugin marketplace add alirezarezvani/claude-skills
  allowed_tools: []
  bundled_dirs: []
  content_hash_sha256: null
---

# Claude Skills (alirezarezvani)

## Overview
Claude Skills by alirezarezvani (`alirezarezvani/claude-skills`) is a large community collection: 435 skills, 137 agents, 188 custom commands, personas, and customizable references/scripts covering engineering, product, marketing, compliance, finance, and executive workflows. It installs as a Claude Code plugin marketplace and via the open-source `skills` installer for Codex, Cursor, Gemini CLI, Copilot, and others.

## When to use
- One marketplace covering many specialist roles for Claude Code-class agents.
- Copying individual domain skills (engineering through C-suite playbooks).

## When to avoid
- Blanket-enabling hundreds of skills without selecting what your team needs.
- Workflows requiring vendor-supported, version-pinned skill releases.

## Installation and setup
Claude Code marketplace route from the README:

```bash
/plugin marketplace add alirezarezvani/claude-skills
```

## Configuration and usage
Then install individual plugin bundles (e.g. engineering-skills) per the README, or use `npx skills add alirezarezvani/claude-skills` on non-Claude hosts. Test that each skill loads for your phrasing before relying on it.

## Limitations and trade-offs
- Very large surface: quality and overlap vary by bundle.
- No recorded release version; track a commit for reproducibility.

## Security and trust
- Enable only bundles you have reviewed; scripts run with agent permissions.
- Pin a reviewed commit in team marketplaces.

## Version notes
Recorded as `unversioned` with no `latest_stable`: no GitHub release version was recorded during verification, so none is invented.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | README presents 435 production-ready skills, 137 agents, custom commands, and references/scripts for Claude Code and other agents, installed via plugin marketplace. | github.com/alirezarezvani/claude-skills/blob/main/README.md | 2026-12-11 |
| `ev-002` | GitHub repository metadata shows MIT license for alirezarezvani/claude-skills. | github.com/alirezarezvani/claude-skills | 2026-12-11 |

**Unknowns:** No release version was recorded during verification; pin a commit hash for reproducible installs.
