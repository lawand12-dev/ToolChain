---
schema_version: 2.0.0
id: skill:samber-caveman
record_revision: 3
kind: agent_skill
name: Caveman
aliases:
  - caveman-dev
  - caveman skill
summary: Terse output-compression Agent Skill keeping every technical fact while stripping prose filler to reduce token usage.
primary_category: agent-ecosystem
subcategory: agent-skills
tags:
  - open-source
  - agent-skill
  - agentskills-io
  - context-compression
  - cli-first
maintainer:
  name: Samuel Berthe (samber)
  type: individual
  url: https://github.com/samber
external_ids:
  github_repo: samber/cc-skills-caveman
links:
  official_site: null
  documentation: null
  repository: https://github.com/samber/cc-skills-caveman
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
    - statement: You want terse, fact-dense agent responses and compressed instruction files to reduce output token spend.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: You are generating polished external user documentation or narrative prose.
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Compressed terse replies save tokens but can reduce readability for non-expert readers.
      evidence_ids:
        - ev-001
relationships:
  - target_id: skill:samber-ponytail
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Commonly paired for minimal code changes plus concise responses.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: resource:agentskills-spec
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Caveman is packaged as a SKILL.md following the agentskills.io specification.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: resource:agents-md
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: AGENTS.md always-on instructions can direct agents to use Caveman terse-response mode.
    status: verified
    evidence_ids:
      - ev-001
security:
  execution_model: prompt_instructions
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: Review prompt instructions before installing third-party skills globally.
evidence:
  - id: ev-001
    claim: Repository describes Caveman as terse output compression preserving technical facts.
    source_url: https://github.com/samber/cc-skills-caveman
    source_tier: tier1_official_primary
    version_scope: 1.x
    observed_at: '2026-12-01'
  - id: ev-002
    claim: Repository LICENSE confirms MIT license.
    source_url: https://github.com/samber/cc-skills-caveman/blob/main/LICENSE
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
  trigger_summary: Activates on /caveman or requests for brief, low-token technical responses.
  has_executable_scripts: false
  install_command: npx skills add samber/cc-skills-caveman
  allowed_tools: []
  bundled_dirs: []
  content_hash_sha256: null
---

# Caveman

## Overview
Caveman is an open-source Agent Skill that switches coding agents into a terse, answer-first communication mode that preserves technical accuracy while eliminating conversational filler.

## When to use
- High-iteration engineering sessions where reducing output token latency and cost matters.

## When to avoid
- Authoring external user documentation, RFCs, or customer-facing copy.

## Installation and setup
```bash
npx skills add samber/cc-skills-caveman
```

## Configuration and usage
Invoke via `/caveman` or "caveman mode" and exit with "normal mode".

## Limitations and trade-offs
- Overly clipped phrasing can occasionally omit nuance in complex architectural explanations.

## Security and trust
- Pure Markdown prompt instructions; pin commit hashes when installing from third-party Git repositories.

## Version notes
- Tracks `1.x` skill instructions on GitHub.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Terse compression behavior | GitHub repository | 2026-12-01 |
| `ev-002` | MIT license | GitHub LICENSE | 2026-12-01 |

**Unknowns:** Long-term maintenance commitment is unverified.
