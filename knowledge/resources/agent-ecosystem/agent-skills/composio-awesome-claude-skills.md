---
schema_version: 2.0.0
id: skill:composio-awesome-claude-skills
record_revision: 3
kind: agent_skill
name: Awesome Claude Skills (Composio)
aliases:
- ComposioHQ/awesome-claude-skills
summary: Composio's curated awesome-list of Claude Skills, resources, and tools for customizing Claude workflows.
primary_category: agent-ecosystem
subcategory: agent-skills
tags:
- agent-skill
- agentskills-io
- reference
- markdown
maintainer:
  name: Composio
  type: company
  url: https://github.com/ComposioHQ
external_ids:
  github_repo: ComposioHQ/awesome-claude-skills
links:
  official_site: null
  documentation: https://github.com/ComposioHQ/awesome-claude-skills/blob/master/README.md
  repository: https://github.com/ComposioHQ/awesome-claude-skills
  changelog: null
  security_advisories: null
license:
  spdx: Apache-2.0
  status: unknown
  evidence_ids:
  - ev-001
pricing:
  model: "open_source_free"
  summary: Curated list repository; no license was declared in GitHub metadata at check time, so pricing/licence status is unknown.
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
  note: Curated index maintained by Composio; linked skills carry their own licences.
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
  - statement: You want a curated starting point for discovering community Claude Skills and related tooling.
    evidence_ids:
    - ev-001
  avoid_when:
  - statement: You need one installable, licence-clear skill pack (this is an index, not a pack).
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: High discovery value, but every linked skill needs its own licence/security review.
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
- target_id: "skill:awesome-claude-code"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both are curated lists of Claude Code skills and resources; the ComposioHQ list focuses on Claude Skills for customizing Claude workflows."
  status: "conditional"
  evidence_ids: ["ev-001"]
security:
  execution_model: prompt_instructions
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: 'This repository is an index: review each linked skill''s repository, licence, and scripts before installing anything it lists.'
evidence:
- id: ev-001
  claim: README presents Awesome Claude Skills as a curated list of Claude Skills, resources, and tools for customizing Claude AI workflows.
  source_url: https://raw.githubusercontent.com/ComposioHQ/awesome-claude-skills/master/README.md
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: ev-002
  claim: GitHub repository metadata lists no license (license field empty) for ComposioHQ/awesome-claude-skills.
  source_url: https://github.com/ComposioHQ/awesome-claude-skills
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Repository is licensed under Apache License 2.0 (individual skills may have different licenses), per official repo page. (accessed 2026-12-12)."
  source_url: https://github.com/ComposioHQ/awesome-claude-skills
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- No licence declared in GitHub metadata at check time (status unknown); audit linked repositories individually.
- Curated list rather than an installable pack; no single install command.
spec:
  spec_standard: agentskills.io
  compatible_agents:
  - claude-code
  - claude-ai
  trigger_summary: Discovering Claude Skills, resources, and tools to customize Claude workflows.
  has_executable_scripts: false
  install_command: null
  allowed_tools: []
  bundled_dirs: []
  content_hash_sha256: null
---

# Awesome Claude Skills (Composio)

## Overview
Awesome Claude Skills (`ComposioHQ/awesome-claude-skills`) is Composio's curated awesome-list: links to Claude Skills, skill collections, and customization resources/tools for Claude AI workflows. It is an index for discovery, not a single installable skill pack.

## When to use
- Discovering community skills and tooling before choosing what to install.
- Cross-checking what the ecosystem offers against your workflow gaps.

## When to avoid
- Treating list inclusion as a security or licence endorsement.
- Bulk-installing everything linked without per-repo review.

## Installation and setup
No install command: browse the list and install chosen skills from their own repositories.

```bash
# Browse https://github.com/ComposioHQ/awesome-claude-skills
# then install individual skills from their source repos
```

## Configuration and usage
Use the list as a discovery index. For any candidate skill, install it with `npx skills add <owner/repo>` or its documented marketplace, after review.

## Limitations and trade-offs
- No licence declared in GitHub metadata at check time.
- List quality reflects curation, not per-skill maintenance guarantees.

## Security and trust
- Independently review licence, scripts, and provenance of every linked skill.
- Prefer skills also listed by their original authors.

## Version notes
Recorded as `unversioned`: a curated list with no recorded release version.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | README presents Awesome Claude Skills as a curated list of Claude Skills, resources, and tools for customizing Claude AI workflows. | raw.githubusercontent.com/ComposioHQ/awesome-claude-skills/master/README.md | 2026-12-11 |
| `ev-002` | GitHub repository metadata lists no license (license field empty) for ComposioHQ/awesome-claude-skills. | github.com/ComposioHQ/awesome-claude-skills | 2026-12-11 |

**Unknowns:** No licence declared in GitHub metadata at check time (status unknown); audit linked repositories individually. Curated list rather than an installable pack; no single install command.
