---
schema_version: 2.0.0
id: skill:everything-claude-code
record_revision: 2
kind: agent_skill
name: Everything Claude Code (ECC)
aliases:
- affaan-m/everything-claude-code
- affaan-m/ECC
- ECC
summary: 'Agent harness performance system (formerly Everything Claude Code): skills, memory, security, and research-first workflows for multiple coding agents.'
primary_category: agent-ecosystem
subcategory: agent-skills
tags:
- agent-skill
- agentskills-io
- extensible
- open-source
- markdown
maintainer:
  name: Affaan M
  type: individual
  url: https://github.com/affaan-m
external_ids:
  github_repo: affaan-m/everything-claude-code
links:
  official_site: null
  documentation: https://github.com/affaan-m/everything-claude-code/blob/main/README.md
  repository: https://github.com/affaan-m/everything-claude-code
  changelog: null
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed public repository per GitHub metadata.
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
  note: Actively maintained harness system; repository now branded ECC (affaan-m/ECC) per README.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: unversioned
  latest_stable: 2.2.3
  lts: null
  tracked_majors:
  - major: "2"
    status: "current"
    released_at: null
fit:
  use_when:
  - statement: You want harness-level optimizations (skills, memory, security, instincts) across Claude Code/Codex/OpenCode/Cursor.
    evidence_ids:
    - ev-001
  avoid_when:
  - statement: You need a minimal single skill; this is a whole harness operating system.
    evidence_ids:
    - ev-001
  tradeoffs:
  - statement: 'Very broad system: adopt components selectively and review hooks/scripts carefully.'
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
  trust_notes: Skills execute with agent permissions; review each SKILL.md and any bundled script before global install and pin a commit hash for team rollouts. ECC installs hooks/automation surface; audit those files before enabling.
evidence:
- id: ev-001
  claim: 'README describes ECC (formerly everything-claude-code): skills, instincts, memory, security, and research-first harness optimization for Claude Code, Codex, OpenCode, and Cursor, installed via `/plugin marketplace add https://github.com/affaan-m/ECC`.'
  source_url: https://raw.githubusercontent.com/affaan-m/everything-claude-code/main/README.md
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: ev-002
  claim: GitHub repository metadata shows MIT license for affaan-m/everything-claude-code.
  source_url: https://github.com/affaan-m/everything-claude-code
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official affaan-m/everything-claude-code LICENSE file presents the MIT terms governing the project codebase."
  source_url: "https://github.com/affaan-m/everything-claude-code/blob/main/LICENSE"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- 'Swap note: replaces heilcheng/awesome-Timber-skills, which returned 404 from the GitHub API (unverifiable).'
- Repository rebranded to affaan-m/ECC per README; recorded under the candidate name everything-claude-code.
- No release version was recorded during verification; pin a commit for reproducible installs.
spec:
  spec_standard: agentskills.io
  compatible_agents:
  - claude-code
  - codex
  - opencode
  - cursor
  trigger_summary: 'Agent harness optimization: skills, memory, security checks, or research-first workflows.'
  has_executable_scripts: true
  install_command: /plugin marketplace add https://github.com/affaan-m/ECC
  allowed_tools: []
  bundled_dirs: []
  content_hash_sha256: null
---

# Everything Claude Code (ECC)

## Overview
Everything Claude Code (ECC, `affaan-m/everything-claude-code`, now branded `affaan-m/ECC`) is an agent harness performance-optimization system: skills, instincts/memory, security tooling, and research-first development workflows for Claude Code, Codex, OpenCode, and Cursor. It ships as a self-hosted plugin marketplace plus agent config components.

## When to use
- Adopting harness-level patterns (memory, security scans, research loops) across several agent hosts.
- Copying individual ECC skills/workflows into your own setup.

## When to avoid
- Dropping the entire harness into a team repo without component-by-component review.
- Environments where hooks or background automation are not permitted.

## Installation and setup
Self-hosted marketplace route from the README:

```bash
/plugin marketplace add https://github.com/affaan-m/ECC
```

## Configuration and usage
Install the marketplace, then enable only the components your host/harness needs. Because ECC touches memory and hooks, stage adoption per component and read each SKILL.md/script first.

## Limitations and trade-offs
- Whole-harness scope: interacts with your existing agent configuration.
- Rebrand to ECC means upstream links/names move; pin a commit.

## Security and trust
- Audit hooks, scripts, and memory writes before enabling anything.
- Pin a reviewed commit and re-review on updates.

## Version notes
Recorded as `unversioned` with no `latest_stable`: no GitHub release version was recorded during verification, so none is invented.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | README describes ECC (formerly everything-claude-code): skills, instincts, memory, security, and research-first harness optimization for Claude Code, Codex, OpenCode, and Cursor, installed via `/plugin marketplace add https://github.com/affaan-m/ECC`. | raw.githubusercontent.com/affaan-m/everything-claude-code/main/README.md | 2026-12-11 |
| `ev-002` | GitHub repository metadata shows MIT license for affaan-m/everything-claude-code. | github.com/affaan-m/everything-claude-code | 2026-12-11 |

**Unknowns:** Swap note: replaces heilcheng/awesome-Timber-skills, which returned 404 from the GitHub API (unverifiable). Repository rebranded to affaan-m/ECC per README; recorded under the candidate name everything-claude-code. No release version was recorded during verification; pin a commit for reproducible installs.
