---
schema_version: "2.0.0"
id: "skill:addyosmani-agent-skills"
record_revision: 1
kind: "agent_skill"
name: "Addy Osmani Agent Skills"
aliases:
  - "addyosmani/agent-skills"
  - "agent-skills (Addy Osmani)"
summary: "Production-grade development lifecycle skills (spec-driven, code review, TDD, shipping) covering 26 skills plus agent personas and checklists."
primary_category: "agent-ecosystem"
subcategory: "agent-skills"
tags:
  - "agent-skill"
  - "agentskills-io"
  - "coding-agent"
  - "open-source"
  - "code-review"
maintainer:
  name: "Addy Osmani"
  type: "individual"
  url: "https://github.com/addyosmani"
external_ids:
  github_repo: "addyosmani/agent-skills"
links:
  official_site: null
  documentation: "https://github.com/addyosmani/agent-skills/blob/main/README.md"
  repository: "https://github.com/addyosmani/agent-skills"
  changelog: "https://github.com/addyosmani/agent-skills/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "MIT-licensed skill pack; install routes via skills CLI or plugin marketplaces are free."
  status: "verified"
  evidence_ids:
    - "ev-001"
platforms:
  - "cross-platform"
languages:
  - "Markdown"
software_status:
  state: "active"
  replaced_by: null
  note: "Versioned 0.6.x releases; whole-repo installs also carry agents/ personas and references/ checklists."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "0.6.19"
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
    - statement: "You want a full lifecycle skill pack: spec-driven development, five-axis code review, TDD, and shipping checklists."
      evidence_ids:
        - "ev-002"
    - statement: "You need one pack installable across 70+ agents via the skills CLI or native plugins."
      evidence_ids:
        - "ev-002"
  avoid_when:
    - statement: "You need stable 1.0 APIs; the pack is on 0.6.x with fast-moving contents."
      evidence_ids:
        - "ev-004"
    - statement: "You only want a single micro-skill and not a 26-skill lifecycle suite with personas."
      evidence_ids:
        - "ev-002"
  tradeoffs:
    - statement: "Breadth (26 skills plus 5 personas and 7 checklists) trades against context budget if installed whole-repo."
      evidence_ids:
        - "ev-002"
relationships:
  - target_id: "tech:skills-cli"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Fastest path installs all 26 skills with npx skills add addyosmani/agent-skills."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "skill:anthropic-skills"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Both publish agentskills.io-format SKILL.md packs consumable by Claude Code plugins."
    status: "verified"
    evidence_ids:
      - "ev-004"
  - target_id: "tech:claude-code"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Marketplace route: /plugin marketplace add addyosmani/agent-skills then install agent-skills."
    status: "verified"
    evidence_ids:
      - "ev-002"
security:
  execution_model: "prompt_instructions"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Review skills and persona prompts before global install; pin the 0.6.19 tag for team rollouts."
evidence:
  - id: "ev-001"
    claim: "Repository license is MIT according to GitHub license metadata for addyosmani/agent-skills."
    source_url: "https://github.com/addyosmani/agent-skills"
    source_tier: "tier1_official_primary"
    version_scope: "0.6.19"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "README documents installing all 26 skills via npx skills add addyosmani/agent-skills and per-skill selection."
    source_url: "https://github.com/addyosmani/agent-skills/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "0.6.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "README describes whole-repo installs carrying agents/ personas and references/ checklists."
    source_url: "https://github.com/addyosmani/agent-skills/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "0.6.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "GitHub release tags for addyosmani/agent-skills reach 0.6.19 (no v prefix), confirming current line."
    source_url: "https://github.com/addyosmani/agent-skills/releases/tag/0.6.19"
    source_tier: "tier1_official_primary"
    version_scope: "0.6.19"
    observed_at: "2026-12-11"
unknowns:
  - "Skill count and contents change per 0.6.x release; re-check --list output before fleet updates."
spec:
  spec_standard: "agentskills.io"
  compatible_agents:
    - "claude-code"
    - "codex"
    - "cursor"
    - "github-copilot"
    - "cline"
  trigger_summary: "Activates across the development lifecycle: spec-driven planning, TDD, five-axis code review, interview-me requirements, and shipping."
  has_executable_scripts: false
  install_command: "npx skills add addyosmani/agent-skills"
  allowed_tools: []
  bundled_dirs:
    - "references"
  content_hash_sha256: null
---

# Addy Osmani Agent Skills

## Overview
Addy Osmani Agent Skills (`addyosmani/agent-skills`) is a production-grade lifecycle pack of 26 skills covering spec-driven development, test-driven development, five-axis code review, requirements interviews, and shipping discipline. Whole-repo installs also carry `agents/` reviewer personas and `references/` checklists. It installs into 70+ agents via the skills CLI or as native plugins (Claude Code marketplace, Codex plugin, Gemini skills).

## When to use
- Teams standardizing the full plan-build-review-ship loop in one maintained pack.
- Picking single skills (`--skill code-review-and-quality`, `--skill test-driven-development`) without adopting the whole suite.

## When to avoid
- Lockstep environments needing stable 1.0 APIs (pack is 0.6.x).
- Context-tight setups where installing all 26 skills whole-repo wastes budget.

## Installation and setup
```bash
npx skills add addyosmani/agent-skills --list
npx skills add addyosmani/agent-skills --skill test-driven-development
```

Claude Code marketplace route:

```bash
/plugin marketplace add addyosmani/agent-skills
/plugin install agent-skills@addy-agent-skills
```

Pin the `0.6.19` tag in team configs for reproducibility.

## Configuration and usage
Browse with `--list`, then select skills per project. In Claude Code the skills install as plugin commands; use the namespaced form (`/agent-skills:review`) where a built-in command name collides.

```text
Use the code-review-and-quality skill: review this diff on five axes
before I merge.
```

## Limitations and trade-offs
- 0.6.x contents churn; pin tags and re-diff before updates.
- Whole-repo installs add context overhead; prefer per-skill selection in large repos.

## Security and trust
- Review persona/checklist prompts before global install; skills run with agent permissions.
- Pin 0.6.19 rather than floating main in shared configs.

## Version notes
- `0.6.19` is the latest verified release (verified 2026-12-11 via repository tags; tags carry no `v` prefix).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license | GitHub repository | 2026-12-11 |
| `ev-002` | 26 skills, skills-CLI install routes | GitHub README | 2026-12-11 |
| `ev-003` | agents/ personas and references/ checklists | GitHub README | 2026-12-11 |
| `ev-004` | 0.6.19 release tag | GitHub releases | 2026-12-11 |

**Unknowns:** Skill count and contents change per 0.6.x release; re-check --list output before fleet updates.
