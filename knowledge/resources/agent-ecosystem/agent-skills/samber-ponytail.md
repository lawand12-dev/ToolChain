---
schema_version: 2.0.0
id: skill:samber-ponytail
record_revision: 4
kind: agent_skill
name: Ponytail
aliases:
  - ponytail-dev
  - ponytail skill
summary: Minimal-change engineering Agent Skill emphasizing smallest complete diffs, plain-English code review, and explicit shortcut debt tracking, keeping diffs and token use minimal.
primary_category: agent-ecosystem
subcategory: agent-skills
tags:
  - open-source
  - agent-skill
  - agentskills-io
  - code-review
  - cli-first
maintainer:
  name: Samuel Berthe (samber)
  type: individual
  url: https://github.com/samber
external_ids:
  github_repo: samber/cc-skills-ponytail
links:
  official_site: null
  documentation: null
  repository: https://github.com/samber/cc-skills-ponytail
license:
  spdx: MIT
  status: verified
  evidence_ids:
    - ev-002
pricing:
  model: open_source_free
  summary: MIT-licensed open-source skill.
  status: verified
  evidence_ids:
    - ev-002
platforms:
  - cross-platform
languages:
  - Markdown
software_status:
  state: active
  replaced_by: null
  note: Community-maintained Agent Skill pack.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 1.x
  lts: null
  tracked_majors: [{major: "1", status: "current", released_at: null}]
fit:
  use_when:
    - statement: You want coding agents to resist over-engineering, keep diffs minimal, and review PRs in plain English.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: You need automated enterprise SAST compliance scanning rather than behavioral coding-agent review rules.
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Strong anti-abstraction bias prevents premature bloat but requires explicit overrides when designing foundational shared modules.
      evidence_ids:
        - ev-001
relationships:
  - target_id: skill:samber-caveman
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Pairs minimal code diffs with terse communication.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: resource:agentskills-spec
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Ponytail is packaged as a SKILL.md following the agentskills.io specification.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: resource:agents-md
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: AGENTS.md always-on instructions can direct agents to apply Ponytail minimal-change rules.
    status: verified
    evidence_ids:
      - ev-001
security:
  execution_model: prompt_instructions
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: Prompt-only instructions; audit skill updates via commit hash pinning.
evidence:
  - id: ev-001
    claim: Repository describes Ponytail as minimal-change coding mode with code review, repo audit, and shortcut debt ledger.
    source_url: https://github.com/samber/cc-skills-ponytail
    source_tier: tier1_official_primary
    version_scope: 1.x
    observed_at: '2026-12-01'
  - id: ev-002
    claim: Repository LICENSE confirms MIT license.
    source_url: https://github.com/samber/cc-skills-ponytail/blob/main/LICENSE
    source_tier: tier1_official_primary
    version_scope: all
    observed_at: '2026-12-01'
unknowns:
  - Long-term maintenance cadence from individual maintainer is unknown.
spec:
  spec_standard: agentskills.io
  compatible_agents:
    - claude-code
    - codex
    - cursor
    - opencode
  trigger_summary: Activates on /ponytail-review, /ponytail-audit, or requests for YAGNI minimal-diff implementation.
  has_executable_scripts: false
  install_command: npx skills add samber/cc-skills-ponytail
  allowed_tools: []
  bundled_dirs: []
  content_hash_sha256: null
---

# Ponytail

## Overview
Ponytail is an open-source Agent Skill suite that constrains coding agents to the smallest change that fully solves a task while offering plain-English diff review, repo audits, and shortcut debt tracking.

## When to use
- Curbing AI over-engineering and unnecessary abstractions during everyday feature and bugfix work.

## When to avoid
- Replacing deterministic SAST/DAST security scanners or formal architecture design phases.

## Installation and setup
```bash
npx skills add samber/cc-skills-ponytail
```

## Configuration and usage
Supports `/ponytail`, `/ponytail-review`, `/ponytail-audit`, and `/ponytail-debt` commands.

## Limitations and trade-offs
- Behavioral prompt rules depend on model compliance and do not replace automated linters or tests.

## Security and trust
- Pure Markdown prompt rules; pin commit SHAs in `skills-lock.json`.

## Version notes
- Tracks `1.x` instructions on GitHub.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Minimal-change & review workflow | GitHub repository | 2026-12-01 |
| `ev-002` | MIT license | GitHub LICENSE | 2026-12-01 |

**Unknowns:** Long-term maintenance commitment is unverified.
