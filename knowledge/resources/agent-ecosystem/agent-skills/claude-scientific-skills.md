---
schema_version: 2.0.0
id: skill:claude-scientific-skills
record_revision: 2
kind: agent_skill
name: Scientific Agent Skills (K-Dense AI)
aliases:
- K-Dense-AI/claude-scientific-skills
- K-Dense-AI/scientific-agent-skills
summary: 'K-Dense AI''s scientific agent skills library: 177 validated skills turning coding agents into research assistants across databases and analysis tools.'
primary_category: agent-ecosystem
subcategory: agent-skills
tags:
- agent-skill
- agentskills-io
- documentation
- open-source
- markdown
maintainer:
  name: K-Dense AI
  type: company
  url: https://github.com/K-Dense-AI
external_ids:
  github_repo: K-Dense-AI/claude-scientific-skills
links:
  official_site: null
  documentation: https://github.com/K-Dense-AI/claude-scientific-skills/blob/main/README.md
  repository: https://github.com/K-Dense-AI/claude-scientific-skills
  changelog: null
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed collection (vendored Anthropic document skills were removed upstream per README).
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
  note: Actively maintained library (README badge showed v2.72.0 at check time); repository renamed to scientific-agent-skills.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: unversioned
  latest_stable: 2.72.0
  lts: null
  tracked_majors:
  - major: "2"
    status: "current"
    released_at: null
fit:
  use_when:
  - statement: Your agent does scientific data analysis, literature/database lookup, or lab workflows.
    evidence_ids:
    - ev-001
  avoid_when:
  - statement: General software/marketing agents with no science workloads.
    evidence_ids:
    - ev-001
  tradeoffs:
  - statement: Large validated library, but per-skill dependencies and APIs differ; test before trusting outputs.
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
  status: "conditional"
  evidence_ids: ["ev-001"]
security:
  execution_model: prompt_instructions
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: Skills execute with agent permissions; review each SKILL.md and any bundled script before global install and pin a commit hash for team rollouts.
evidence:
- id: ev-001
  claim: 'README presents Scientific Agent Skills: 177 validated skills for science workflows, installed with `npx skills add K-Dense-AI/scientific-agent-skills`.'
  source_url: https://raw.githubusercontent.com/K-Dense-AI/claude-scientific-skills/main/README.md
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: ev-002
  claim: GitHub repository metadata shows MIT license for K-Dense-AI/claude-scientific-skills.
  source_url: https://github.com/K-Dense-AI/claude-scientific-skills
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official K-Dense-AI/claude-scientific-skills LICENSE.md file presents the MIT terms governing the project codebase."
  source_url: "https://github.com/K-Dense-AI/claude-scientific-skills/blob/main/LICENSE.md"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Repository renamed upstream to K-Dense-AI/scientific-agent-skills; the recorded candidate name redirects.
- Per-skill external database/API dependencies apply; not every skill works offline.
spec:
  spec_standard: agentskills.io
  compatible_agents:
  - claude-code
  - codex
  - gemini-cli
  - cursor
  trigger_summary: Scientific research, data analysis, database queries, or lab/biomedical workflows.
  has_executable_scripts: true
  install_command: npx skills add K-Dense-AI/scientific-agent-skills
  allowed_tools: []
  bundled_dirs: []
  content_hash_sha256: null
---

# Scientific Agent Skills (K-Dense AI)

## Overview
Scientific Agent Skills (`K-Dense-AI/claude-scientific-skills`, renamed to `K-Dense-AI/scientific-agent-skills`) is K-Dense AI's library of 177 validated Agent Skills for science: database access (100+ sources), analysis tooling, and research workflows, installable with the standard `npx skills add` flow across Claude Code, Cowork, Codex, Gemini CLI, Antigravity, and Cursor hosts.

## When to use
- Turning a coding agent into a research assistant for literature, omics, chemistry, or stats work.
- Teams standardizing scientific workflows as installable skills.

## When to avoid
- Workloads where the needed database/API credentials are unavailable.
- Uncritical acceptance of generated scientific outputs without validation.

## Installation and setup
Standard skills installer command from the README:

```bash
npx skills add K-Dense-AI/scientific-agent-skills
```

## Configuration and usage
Install the whole library or selected skills, then configure any per-skill API keys the chosen skills require. The README notes previously vendored Anthropic document skills are no longer bundled.

## Limitations and trade-offs
- Per-skill external dependencies (databases, APIs, Python packages) vary.
- Scientific correctness remains the user's responsibility.

## Security and trust
- Review skills that execute code against your data before running them.
- Keep API keys for scientific databases scoped and out of committed config.

## Version notes
Recorded as `unversioned` here despite upstream versioning badges (v2.72.0 seen at check time); pin a commit or release for reproducible installs.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | README presents Scientific Agent Skills: 177 validated skills for science workflows, installed with `npx skills add K-Dense-AI/scientific-agent-skills`. | raw.githubusercontent.com/K-Dense-AI/claude-scientific-skills/main/README.md | 2026-12-11 |
| `ev-002` | GitHub repository metadata shows MIT license for K-Dense-AI/claude-scientific-skills. | github.com/K-Dense-AI/claude-scientific-skills | 2026-12-11 |

**Unknowns:** Repository renamed upstream to K-Dense-AI/scientific-agent-skills; the recorded candidate name redirects. Per-skill external database/API dependencies apply; not every skill works offline.
