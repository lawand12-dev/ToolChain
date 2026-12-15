---
schema_version: 2.0.0
id: skill:voltagent-awesome-agent-skills
record_revision: 2
kind: agent_skill
name: Awesome Agent Skills (VoltAgent)
aliases:
- VoltAgent/awesome-agent-skills
summary: VoltAgent's curated collection of 1,000+ agent skills from official developer teams and the community for major coding agents.
primary_category: agent-ecosystem
subcategory: agent-skills
tags:
- agent-skill
- agentskills-io
- reference
- open-source
- markdown
maintainer:
  name: VoltAgent
  type: company
  url: https://github.com/VoltAgent
external_ids:
  github_repo: VoltAgent/awesome-agent-skills
links:
  official_site: null
  documentation: https://github.com/VoltAgent/awesome-agent-skills/blob/main/README.md
  repository: https://github.com/VoltAgent/awesome-agent-skills
  changelog: null
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed index repository; individual listed skills keep their own licences.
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
  note: Curated cross-agent index; linked skills live in their own repositories.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors:
  - major: "0"
    status: "current"
    released_at: null
fit:
  use_when:
  - statement: You want cross-agent (Claude Code/Codex/Cursor/Gemini CLI) skill discovery in one index.
    evidence_ids:
    - ev-001
  avoid_when:
  - statement: You need a single pinned skill bundle with one licence covering every entry.
    evidence_ids:
    - ev-001
  tradeoffs:
  - statement: Breadth is the point; per-skill licence and script review remains on you.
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
  trust_notes: 'Index repository: audit each linked skill''s licence and bundled scripts before installing.'
evidence:
- id: ev-001
  claim: README presents a curated collection of official Agent Skills from leading development teams and the community, compatible with Claude Code, Codex, Gemini CLI, and Cursor.
  source_url: https://github.com/VoltAgent/awesome-agent-skills/blob/main/README.md
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: ev-002
  claim: GitHub repository metadata shows MIT license for VoltAgent/awesome-agent-skills.
  source_url: https://github.com/VoltAgent/awesome-agent-skills
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official VoltAgent/awesome-agent-skills LICENSE file presents the MIT terms governing the project codebase."
  source_url: "https://github.com/VoltAgent/awesome-agent-skills/blob/main/LICENSE"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Individual listed skills carry their own licences; the MIT licence covers this index repository.
spec:
  spec_standard: agentskills.io
  compatible_agents:
  - claude-code
  - codex
  - cursor
  - gemini-cli
  trigger_summary: Discovering installable agent skills by domain, vendor, or agent host.
  has_executable_scripts: false
  install_command: null
  allowed_tools: []
  bundled_dirs: []
  content_hash_sha256: null
---

# Awesome Agent Skills (VoltAgent)

## Overview
Awesome Agent Skills (`VoltAgent/awesome-agent-skills`) is VoltAgent's hand-picked catalog of 1,000+ agent skills from official developer teams (e.g. Firebase, DuckDB, Red Hat entries) and the community, compatible with Claude Code, Codex, Gemini CLI, Cursor, and more. It is a discovery index: skills themselves live in their source repositories.

## When to use
- Finding official/vendor skills for your stack across multiple agent hosts.
- Comparing several candidate skills for the same task.

## When to avoid
- Assuming one licence or quality bar covers every linked skill.
- Installing from unreviewed third-party entries in unattended setups.

## Installation and setup
No single install command: pick entries from the catalog and install each from its source.

```bash
# Browse https://github.com/VoltAgent/awesome-agent-skills
# then install a chosen skill, e.g.:
npx skills add <owner/repo>
```

## Configuration and usage
Prefer official-team entries where available. After choosing a skill, follow its own repository's install instructions and review its scripts.

## Limitations and trade-offs
- Catalog scale means uneven maintenance across entries.
- Compatibility claims are per-skill; verify your host is supported.

## Security and trust
- Check each skill's licence and scripts before adoption.
- Pin commits for any skill used by a team.

## Version notes
Recorded as `unversioned`: a living catalog with no recorded release version.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | README presents a curated collection of official Agent Skills from leading development teams and the community, compatible with Claude Code, Codex, Gemini CLI, and Cursor. | github.com/VoltAgent/awesome-agent-skills/blob/main/README.md | 2026-12-11 |
| `ev-002` | GitHub repository metadata shows MIT license for VoltAgent/awesome-agent-skills. | github.com/VoltAgent/awesome-agent-skills | 2026-12-11 |

**Unknowns:** Individual listed skills carry their own licences; the MIT licence covers this index repository.
