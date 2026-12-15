---
schema_version: 2.0.0
id: skill:awesome-claude-code
record_revision: 3
kind: agent_skill
name: Awesome Claude Code
aliases:
- hesreallyhim/awesome-claude-code
summary: Hand-picked awesome-list of Claude Code resources - skills, plugins, tooling, and guides - for power users.
primary_category: agent-ecosystem
subcategory: agent-skills
tags:
- agent-skill
- agentskills-io
- reference
- llm
- markdown
maintainer:
  name: hesreallyhim
  type: individual
  url: https://github.com/hesreallyhim
external_ids:
  github_repo: hesreallyhim/awesome-claude-code
links:
  official_site: null
  documentation: https://github.com/hesreallyhim/awesome-claude-code/blob/main/README.md
  repository: https://github.com/hesreallyhim/awesome-claude-code
  changelog: null
  security_advisories: null
license:
  spdx: CC-BY-NC-ND-4.0
  status: unknown
  evidence_ids:
  - ev-001
pricing:
  model: "free"
  summary: Curated list repository with NOASSERTION licence metadata; no clear SPDX grant was verified.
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
  note: Curated index of Claude Code ecosystem resources, not a single skill pack.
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
  - statement: You want a broad, curated map of the Claude Code ecosystem beyond just skills.
    evidence_ids:
    - ev-001
  avoid_when:
  - statement: You need one vetted, licence-clear skill pack to install today.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Excellent discovery surface; every linked project needs its own review.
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
  conditions: "The collection curates Claude Code resources for Claude Code users."
  status: "verified"
  evidence_ids: ["ev-001"]
security:
  execution_model: prompt_instructions
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: 'Index repository: independently review licence and code for every linked project before use.'
evidence:
- id: ev-001
  claim: README presents a hand-picked collection of Claude Code resources (skills, plugins, tooling, guides) curated for Claude Code users.
  source_url: https://raw.githubusercontent.com/hesreallyhim/awesome-claude-code/main/README.md
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: ev-002
  claim: GitHub repository metadata reports NOASSERTION license for hesreallyhim/awesome-claude-code (no clear SPDX licence).
  source_url: https://github.com/hesreallyhim/awesome-claude-code
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: List repository LICENSE is Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International, per official repo LICENSE file. (accessed 2026-12-12)."
  source_url: https://raw.githubusercontent.com/hesreallyhim/awesome-claude-code/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- Licence metadata is NOASSERTION at check time (status unknown); do not assume reuse rights for list content beyond linking.
- Broad resource list (skills, plugins, tools, guides), not an installable SKILL.md pack.
spec:
  spec_standard: agentskills.io
  compatible_agents:
  - claude-code
  trigger_summary: Discovering Claude Code skills, plugins, tooling, and workflow resources.
  has_executable_scripts: false
  install_command: null
  allowed_tools: []
  bundled_dirs: []
  content_hash_sha256: null
---

# Awesome Claude Code

## Overview
Awesome Claude Code (`hesreallyhim/awesome-claude-code`) is a hand-picked collection of resources for Anthropic's Claude Code: skills, plugins (including the official plugin directory), harnesses, guides, and tooling, curated with a stated bias toward resources not on prior iterations of the list. It is an ecosystem map, not an installable skill pack.

## When to use
- Surveying the Claude Code ecosystem before adopting tools/plugins.
- Finding maintained alternatives to dead or stale resources.

## When to avoid
- Copying list content as if it were licence-cleared for reuse (metadata is NOASSERTION).
- Installing linked tools without provenance checks.

## Installation and setup
No install command: use the list for discovery, then install chosen projects from their sources.

```bash
# Browse https://github.com/hesreallyhim/awesome-claude-code
# install chosen resources from their own repositories
```

## Configuration and usage
For skills specifically, prefer installing from the skill's own repo or official marketplaces (`/plugin marketplace add ...`, `npx skills add ...`).

## Limitations and trade-offs
- Scope goes beyond skills, so signal/noise varies by section.
- No clear SPDX licence in metadata at check time.

## Security and trust
- Verify each linked project's maintainer, licence, and scripts before adoption.
- Be wary of typosquatted tools that ride on popular-list traffic.

## Version notes
Recorded as `unversioned`: a continuously curated list with no recorded release version.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | README presents a hand-picked collection of Claude Code resources (skills, plugins, tooling, guides) curated for Claude Code users. | raw.githubusercontent.com/hesreallyhim/awesome-claude-code/main/README.md | 2026-12-11 |
| `ev-002` | GitHub repository metadata reports NOASSERTION license for hesreallyhim/awesome-claude-code (no clear SPDX licence). | github.com/hesreallyhim/awesome-claude-code | 2026-12-11 |

**Unknowns:** Licence metadata is NOASSERTION at check time (status unknown); do not assume reuse rights for list content beyond linking. Broad resource list (skills, plugins, tools, guides), not an installable SKILL.md pack.
