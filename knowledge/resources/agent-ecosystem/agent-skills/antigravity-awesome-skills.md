---
schema_version: 2.0.0
id: skill:antigravity-awesome-skills
record_revision: 2
kind: agent_skill
name: Agentic Awesome Skills (formerly Antigravity Awesome Skills)
aliases:
- sickn33/antigravity-awesome-skills
- sickn33/agentic-awesome-skills
- AAS
summary: Large library of 3,400+ installable SKILL.md playbooks plus the AAS Core local catalog tooling for major coding agents.
primary_category: agent-ecosystem
subcategory: agent-skills
tags:
- agent-skill
- agentskills-io
- open-source
- markdown
maintainer:
  name: sickn33
  type: individual
  url: https://github.com/sickn33
external_ids:
  github_repo: sickn33/antigravity-awesome-skills
links:
  official_site: https://aaskills.tech
  documentation: https://github.com/sickn33/antigravity-awesome-skills/blob/main/README.md
  repository: https://github.com/sickn33/antigravity-awesome-skills
  changelog: null
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed repository per GitHub metadata; AAS distribution is via GitHub Releases checkout.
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
  note: Actively released library (README cites V22.1.0 at check time); core catalog tooling is preview/experimental.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: unversioned
  latest_stable: 22.3.0
  lts: null
  tracked_majors:
  - major: "22"
    status: "current"
    released_at: null
fit:
  use_when:
  - statement: You want a very large searchable library of SKILL.md playbooks for Claude Code/Codex/Cursor/Gemini CLI.
    evidence_ids:
    - ev-001
  avoid_when:
  - statement: You need a small, tightly curated skill set; 3,400+ entries require filtering discipline.
    evidence_ids:
    - ev-001
  tradeoffs:
  - statement: Scale plus a local catalog/apply tool trades against per-skill vetting burden.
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
  trust_notes: Skills execute with agent permissions; review each SKILL.md and any bundled script before global install and pin a commit hash for team rollouts.
evidence:
- id: ev-001
  claim: README describes Agentic Awesome Skills as a library of 3,434+ installable SKILL.md playbooks for Claude Code, Codex, Cursor, and Gemini CLI, distributed via GitHub Releases.
  source_url: https://raw.githubusercontent.com/sickn33/antigravity-awesome-skills/main/README.md
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: ev-002
  claim: GitHub repository metadata shows MIT license for sickn33/antigravity-awesome-skills.
  source_url: https://github.com/sickn33/antigravity-awesome-skills
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official sickn33/antigravity-awesome-skills LICENSE file presents the MIT terms governing the project codebase."
  source_url: "https://github.com/sickn33/antigravity-awesome-skills/blob/main/LICENSE"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Repository renamed upstream to sickn33/agentic-awesome-skills (per README); the recorded candidate name redirects.
- README notes AAS Core apply/recovery remain experimental; pin a release for reproducible installs.
spec:
  spec_standard: agentskills.io
  compatible_agents:
  - claude-code
  - codex
  - cursor
  - gemini-cli
  trigger_summary: Installing reusable SKILL.md playbooks for coding, docs, ops, or creative tasks.
  has_executable_scripts: true
  install_command: null
  allowed_tools: []
  bundled_dirs: []
  content_hash_sha256: null
---

# Agentic Awesome Skills (formerly Antigravity Awesome Skills)

## Overview
Agentic Awesome Skills (`sickn33/antigravity-awesome-skills`, renamed upstream to `sickn33/agentic-awesome-skills`) is a library of 3,434+ installable `SKILL.md` playbooks for Claude Code, Codex, Cursor, Gemini CLI, and other agents, plus AAS Core tooling for local catalog discovery, selection, and plan preview. Distribution is through GitHub Releases checkouts.

## When to use
- Searching a large cross-domain playbook library instead of authoring skills from scratch.
- Previewing a selected skill set locally (AAS Core) before applying it.

## When to avoid
- Bulk-applying unreviewed playbooks into production agent configs.
- Relying on AAS Core's experimental apply/recovery paths for critical rollouts.

## Installation and setup
Prepare the release checkout and install selected skills per the linked docs at aaskills.tech:

```bash
# See https://aaskills.tech/docs/ for per-agent setup
# (distribution via GitHub Releases checkout)
```

## Configuration and usage
Use AAS Core to search the local catalog and preview the exact skill set, then apply selectively. The README states apply and recovery remain experimental.

## Limitations and trade-offs
- Library scale makes per-skill quality uneven; vet what you enable.
- Rename to agentic-awesome-skills means old links redirect.

## Security and trust
- Review each selected playbook and any scripts before applying.
- Pin the exact release checkout used for team installs.

## Version notes
Recorded as `unversioned` here: the library releases frequently (V22.1.0 cited in README at check time); pin a release rather than tracking main.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | README describes Agentic Awesome Skills as a library of 3,434+ installable SKILL.md playbooks for Claude Code, Codex, Cursor, and Gemini CLI, distributed via GitHub Releases. | raw.githubusercontent.com/sickn33/antigravity-awesome-skills/main/README.md | 2026-12-11 |
| `ev-002` | GitHub repository metadata shows MIT license for sickn33/antigravity-awesome-skills. | github.com/sickn33/antigravity-awesome-skills | 2026-12-11 |

**Unknowns:** Repository renamed upstream to sickn33/agentic-awesome-skills (per README); the recorded candidate name redirects. README notes AAS Core apply/recovery remain experimental; pin a release for reproducible installs.
