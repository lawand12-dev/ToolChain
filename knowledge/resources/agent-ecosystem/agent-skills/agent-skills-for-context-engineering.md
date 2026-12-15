---
schema_version: 2.0.0
id: skill:agent-skills-for-context-engineering
record_revision: 2
kind: agent_skill
name: Agent Skills for Context Engineering
aliases:
- muratcankoylan/Agent-Skills-for-Context-Engineering
- context-engineering-skills
summary: Community Agent Skills collection focused on context engineering, multi-agent architecture, and production agent systems.
primary_category: agent-ecosystem
subcategory: agent-skills
tags:
- agent-skill
- agentskills-io
- context-compression
- open-source
- markdown
maintainer:
  name: Muratcan Koylan
  type: individual
  url: https://github.com/muratcankoylan
external_ids:
  github_repo: muratcankoylan/Agent-Skills-for-Context-Engineering
links:
  official_site: null
  documentation: https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering/blob/main/README.md
  repository: https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering
  changelog: https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering/releases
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
- Python
software_status:
  state: active
  replaced_by: null
  note: Community-maintained skill collection (no version recorded during verification).
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: unversioned
  latest_stable: 2.3.0
  lts: null
  tracked_majors:
  - major: "2"
    status: "current"
    released_at: null
fit:
  use_when:
  - statement: You are designing context-window or multi-agent harness strategies and want worked skill patterns.
    evidence_ids:
    - ev-001
  avoid_when:
  - statement: You need a versioned, vendor-supported skill release train.
    evidence_ids:
    - ev-001
  tradeoffs:
  - statement: Deep, opinionated collection; adopt individual skills rather than the whole tree blindly.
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
  claim: README presents a comprehensive Agent Skills collection for context engineering and harness engineering and documents plugin marketplace installation.
  source_url: https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering/blob/main/README.md
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: ev-002
  claim: GitHub repository metadata shows MIT license for muratcankoylan/Agent-Skills-for-Context-Engineering.
  source_url: https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official muratcankoylan/Agent-Skills-for-Context-Engineering LICENSE file presents the MIT terms governing the project codebase."
  source_url: "https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering/blob/main/LICENSE"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- No GitHub release version was recorded during verification; pin a commit hash for reproducible installs.
spec:
  spec_standard: agentskills.io
  compatible_agents:
  - claude-code
  trigger_summary: Building, optimizing, or debugging agent context windows, harnesses, and multi-agent systems.
  has_executable_scripts: true
  install_command: /plugin marketplace add muratcankoylan/Agent-Skills-for-Context-Engineering
  allowed_tools: []
  bundled_dirs: []
  content_hash_sha256: null
---

# Agent Skills for Context Engineering

## Overview
Agent Skills for Context Engineering (`muratcankoylan/Agent-Skills-for-Context-Engineering`) is a community collection of Agent Skills about curating context windows, multi-agent architectures, and production agent harnesses. The README frames context engineering as managing attention degradation (lost-in-the-middle effects) rather than merely writing better prompts, and ships Python examples demonstrating the patterns.

## When to use
- Learning or copying context-engineering skill patterns for your own agents.
- Stocking a Claude Code marketplace with context/harness engineering skills.

## When to avoid
- Unreviewed bulk installation into production agent configs.
- Teams needing vendor support or stable release versions.

## Installation and setup
Claude Code plugin marketplace route from the README:

```bash
/plugin marketplace add muratcankoylan/Agent-Skills-for-Context-Engineering
```

## Configuration and usage
Install the marketplace, then enable the individual skills relevant to your harness work. Skills activate from their frontmatter descriptions when a task matches.

## Limitations and trade-offs
- Opinionated community patterns; validate against your own agent's behavior.
- Example scripts are demonstrations, not production utilities.

## Security and trust
- Review SKILL.md instructions and example scripts before enabling in shared configs.
- Pin a reviewed commit for team installs.

## Version notes
Recorded as `unversioned` with no `latest_stable`: no GitHub release version was recorded during verification, so none is invented.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | README presents a comprehensive Agent Skills collection for context engineering and harness engineering and documents plugin marketplace installation. | github.com/muratcankoylan/Agent-Skills-for-Context-Engineering/blob/main/README.md | 2026-12-11 |
| `ev-002` | GitHub repository metadata shows MIT license for muratcankoylan/Agent-Skills-for-Context-Engineering. | github.com/muratcankoylan/Agent-Skills-for-Context-Engineering | 2026-12-11 |

**Unknowns:** No GitHub release version was recorded during verification; pin a commit hash for reproducible installs.
