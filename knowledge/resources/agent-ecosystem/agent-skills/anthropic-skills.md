---
schema_version: 2.0.0
id: skill:anthropic-skills
record_revision: 2
kind: agent_skill
name: Anthropic Agent Skills
aliases:
- anthropics/skills
- anthropic-agent-skills
- document-skills
summary: 'Anthropic''s public Agent Skills repository: reference SKILL.md packs (including document skills) demonstrating the agentskills.io format for Claude and compatible agents.'
primary_category: agent-ecosystem
subcategory: agent-skills
tags:
- agent-skill
- agentskills-io
- reference
- open-source
- markdown
maintainer:
  name: Anthropic
  type: company
  url: https://www.anthropic.com
external_ids:
  github_repo: anthropics/skills
  context7_id: /anthropics/skills
links:
  official_site: null
  documentation: https://support.claude.com/en/articles/12512176-what-are-skills
  repository: https://github.com/anthropics/skills
  changelog: null
  security_advisories: null
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: Public repository skills are free to use under Apache-2.0 (per-skill LICENSE.txt files); using them in Claude products follows your Claude plan terms.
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
  note: Reference skill packs plus the Agent Skills spec/template; no versioned GitHub releases are published.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: [{major: "0", status: "current", released_at: null}]
fit:
  use_when:
  - statement: You want first-party reference skills (documents, frontend design, MCP builder, web testing) to install or copy as templates.
    evidence_ids:
    - ev-001
    - ev-002
  - statement: You are authoring skills and need Anthropic's template-skill and spec as the canonical starting point.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need a pinned, versioned skill release train (this repo publishes no releases/tags).
    evidence_ids:
    - ev-003
  - statement: 'Unattended production use without testing: Anthropic marks these demonstration/educational skills.'
    evidence_ids:
    - ev-001
  tradeoffs:
  - statement: Canonical, actively maintained examples including production document skills, traded against unversioned churn and per-folder licence checks.
    evidence_ids:
    - ev-001
    - ev-003
relationships:
- target_id: resource:agentskills-spec
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: Repository ships the spec folder/template defining the agentskills.io SKILL.md format.
  status: verified
  evidence_ids:
  - ev-002
- target_id: plugin:claude-code-plugins
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: Skills are installable in Claude Code as the anthropic-agent-skills/document-skills plugin marketplaces.
  status: verified
  evidence_ids:
  - ev-002
- target_id: skill:samber-caveman
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: Both are community-consumable SKILL.md packs distributed through skills tooling against the same spec.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: prompt_instructions
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: Skills may bundle executable scripts; review each SKILL.md and script before global install and pin a commit hash for team rollouts.
evidence:
- id: ev-001
  claim: README states many skills are open source Apache-2.0, including document skills (docx/pdf/pptx/xlsx), provided for demonstration/educational purposes.
  source_url: https://github.com/anthropics/skills/blob/main/README.md
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: ev-002
  claim: README documents skill structure (folder with SKILL.md), Claude Code plugin marketplace install, Claude.ai/API use, and the spec/template folders.
  source_url: https://github.com/anthropics/skills/blob/main/README.md
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official anthropics/skills releases page lists no published releases for this unversioned repository."
  source_url: "https://github.com/anthropics/skills/releases"
  source_tier: "tier1_official_primary"
  version_scope: "unversioned"
  observed_at: "2026-12-15"
unknowns:
- Licences are per-skill LICENSE.txt files; audit the specific folder before redistribution beyond the README Apache-2.0 statement.
- 'No release tags: pin a commit hash for reproducible installs.'
spec:
  spec_standard: agentskills.io
  compatible_agents:
  - claude-code
  - claude-ai
  - claude-api
  trigger_summary: Activates when a task matches a skill description, such as creating documents, analysing data, designing frontends, or generating MCP servers.
  has_executable_scripts: true
  install_command: npx skills add anthropics/skills
  allowed_tools: []
  bundled_dirs: []
  content_hash_sha256: null
---

# Anthropic Agent Skills

## Overview
Anthropic Agent Skills (`anthropics/skills`) is Anthropic's public repository of example Agent Skills: self-contained folders with a `SKILL.md` (YAML frontmatter + instructions) plus optional scripts/references. It includes the document creation/editing skills (docx, pdf, pptx, xlsx) behind Claude's file capabilities, development/enterprise examples, the spec folder, and a template skill. Anthropic marks the repo as demonstration/educational reference material.

## When to use
- Installing canonical document/frontend/MCP-builder skills into Claude Code, Claude.ai, or the API.
- Copying the template-skill to author your own agentskills.io skills.

## When to avoid
- Pinned production rollouts requiring versioned releases (pin a commit instead).
- Using skills untested in critical workflows (README disclaimer applies).

## Installation and setup
```bash
npx skills add anthropics/skills
# Claude Code alternative:
# /plugin marketplace add anthropics/skills
```

## Configuration and usage
Install the whole repo, a single skill via skills tooling, or the documented Claude Code marketplaces (`document-skills`, `example-skills`). Skills load dynamically when a task matches their frontmatter description.

## Limitations and trade-offs
- No GitHub releases/tags: the repo is a moving reference tree, so pin commits.
- Individual skill quality varies; each folder carries its own LICENSE.txt.

## Security and trust
- Review bundled scripts (e.g. document-processing code) before running them; skills execute with agent permissions.
- Pin reviewed commits in team/marketplace configs.

## Version notes
Recorded as `unversioned` with no `latest_stable`: the repository publishes no GitHub releases or tags (verified via API), so no version is invented.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Apache-2.0 reference skills incl. document skills; educational disclaimer | GitHub README | 2026-12-11 |
| `ev-002` | SKILL.md structure, marketplaces, spec/template | GitHub README | 2026-12-11 |
| `ev-003` | No releases or tags published | GitHub releases/API | 2026-12-11 |

**Unknowns:** Per-folder licences and unversioned churn; pin commits.
