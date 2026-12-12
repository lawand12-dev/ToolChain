---
schema_version: 2.0.0
id: skill:travisvn-awesome-claude-skills
record_revision: 1
kind: agent_skill
name: Awesome Claude Skills (travisvn)
aliases:
- travisvn/awesome-claude-skills
summary: Community curated awesome-list of Claude Skills, resources, and tools, particularly for Claude Code customization.
primary_category: agent-ecosystem
subcategory: agent-skills
tags:
- agent-skill
- agentskills-io
- reference
- markdown
maintainer:
  name: travisvn
  type: individual
  url: https://github.com/travisvn
external_ids:
  github_repo: travisvn/awesome-claude-skills
links:
  official_site: null
  documentation: https://github.com/travisvn/awesome-claude-skills/blob/main/README.md
  repository: https://github.com/travisvn/awesome-claude-skills
  changelog: null
  security_advisories: null
license:
  spdx: null
  status: unknown
  evidence_ids:
  - ev-001
pricing:
  model: "free"
  summary: Curated list repository; no licence was declared in GitHub metadata at check time.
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
  note: Curated index; linked skills carry their own licences.
verification:
  status: verified
  last_verified_at: '2026-12-12'
  review_interval_days: 90
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
  - statement: You want an independent curated shortlist of Claude Skills for Claude Code.
    evidence_ids:
    - ev-001
  avoid_when:
  - statement: You need an installable pack with a declared licence (this is an index).
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Useful discovery, but inclusion is not vetting; check each linked repo.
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
security:
  execution_model: prompt_instructions
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: 'Index repository: review each linked skill''s licence, scripts, and provenance before installing.'
evidence:
- id: ev-001
  claim: README presents Awesome Claude Skills as a curated list of Claude Skills and resources, particularly for Claude Code, including marketplace install pointers.
  source_url: https://raw.githubusercontent.com/travisvn/awesome-claude-skills/main/README.md
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: ev-002
  claim: GitHub repository metadata lists no license (license field empty) for travisvn/awesome-claude-skills.
  source_url: https://github.com/travisvn/awesome-claude-skills
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Repo FAQ states there are no additional costs for official skills and community/custom skills are free to use (external services may cost extra), per official repo page. (accessed 2026-12-12)."
  source_url: https://github.com/travisvn/awesome-claude-skills
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- No licence declared in GitHub metadata at check time (status unknown).
- Curated list, not an installable pack; no single install command.
spec:
  spec_standard: agentskills.io
  compatible_agents:
  - claude-code
  trigger_summary: Discovering Claude Skills and customization resources for Claude Code.
  has_executable_scripts: false
  install_command: null
  allowed_tools: []
  bundled_dirs: []
  content_hash_sha256: null
---

# Awesome Claude Skills (travisvn)

## Overview
Awesome Claude Skills (`travisvn/awesome-claude-skills`) is an independent curated list of Claude Skills, resources, and tools for customizing Claude AI workflows, particularly Claude Code. It points readers to install routes such as the Anthropic skills marketplace and local-directory installs from the skills' own sources.

## When to use
- A second curated opinion alongside larger catalogs when picking skills.
- Finding niche Claude Code customization resources.

## When to avoid
- Treating list inclusion as a security review.
- Expecting a licence grant from the list repository itself.

## Installation and setup
No install command for the list itself; install chosen skills from their source repositories:

```bash
# Browse https://github.com/travisvn/awesome-claude-skills
# install a chosen skill from its own repo/marketplace
```

## Configuration and usage
Follow each linked skill's own installation instructions (marketplace add, local directory, or `npx skills add`) after review.

## Limitations and trade-offs
- No declared licence in GitHub metadata at check time.
- Curation freshness varies; verify links still resolve.

## Security and trust
- Audit each candidate skill's scripts and licence independently.
- Prefer first-party sources for anything running in your agent.

## Version notes
Recorded as `unversioned`: a curated list with no recorded release version.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | README presents Awesome Claude Skills as a curated list of Claude Skills and resources, particularly for Claude Code, including marketplace install pointers. | raw.githubusercontent.com/travisvn/awesome-claude-skills/main/README.md | 2026-12-11 |
| `ev-002` | GitHub repository metadata lists no license (license field empty) for travisvn/awesome-claude-skills. | github.com/travisvn/awesome-claude-skills | 2026-12-11 |

**Unknowns:** No licence declared in GitHub metadata at check time (status unknown). Curated list, not an installable pack; no single install command.
