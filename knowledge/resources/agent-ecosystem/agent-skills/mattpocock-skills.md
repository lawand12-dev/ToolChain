---
schema_version: "2.0.0"
id: "skill:mattpocock-skills"
record_revision: 1
kind: "agent_skill"
name: "Matt Pocock Skills"
aliases:
  - "mattpocock/skills"
  - "mattpocock-skills"
summary: "Matt Pocock's engineering and productivity SKILL.md packs (TDD, architecture, debugging) distributed as auto-updating agent plugins or copied skills."
primary_category: "agent-ecosystem"
subcategory: "agent-skills"
tags:
  - "agent-skill"
  - "agentskills-io"
  - "coding-agent"
  - "open-source"
maintainer:
  name: "Matt Pocock"
  type: "individual"
  url: "https://github.com/mattpocock"
external_ids:
  github_repo: "mattpocock/skills"
links:
  official_site: null
  documentation: "https://github.com/mattpocock/skills/blob/main/README.md"
  repository: "https://github.com/mattpocock/skills"
  changelog: "https://github.com/mattpocock/skills/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "MIT-licensed skills; managed plugin routes update from the public repository at no cost."
  status: "verified"
  evidence_ids:
    - "ev-001"
platforms:
  - "cross-platform"
languages:
  - "Markdown"
software_status:
  state: "active"
  replaced_by: null
  note: "Plugin route self-updates per harness; skills.sh route copies editable files that you update manually."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "1.3.2"
  lts: null
  tracked_majors:
    - major: "1"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You want opinionated engineering skills (TDD, architecture, debugging) from a known TypeScript educator."
      evidence_ids:
        - "ev-002"
    - statement: "You prefer managed plugins that self-update over manually copied skill files."
      evidence_ids:
        - "ev-002"
  avoid_when:
    - statement: "You need version-pinned skills for a locked team rollout without pinning the v1.3.2 tag yourself."
      evidence_ids:
        - "ev-004"
    - statement: "You only work in a harness with no plugin marketplace and cannot run the skills installer."
      evidence_ids:
        - "ev-002"
  tradeoffs:
    - statement: "Self-updating plugins stay current but drift from what was reviewed; skills.sh copies are editable but stale-prone."
      evidence_ids:
        - "ev-002"
relationships:
  - target_id: "tech:skills-cli"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "skills.sh route installs via npx skills add mattpocock/skills for non-plugin harnesses."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "skill:anthropic-skills"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Both publish SKILL.md packs following the agentskills.io format."
    status: "verified"
    evidence_ids:
      - "ev-004"
  - target_id: "tech:claude-code"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Claude Code route installs mattpocock-skills from the official plugin marketplace."
    status: "verified"
    evidence_ids:
      - "ev-002"
security:
  execution_model: "prompt_instructions"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Skills are prompt instructions executed with agent permissions; pin v1.3.2 for team rollouts instead of floating self-updates."
evidence:
  - id: "ev-001"
    claim: "Repository license is MIT according to GitHub license metadata for mattpocock/skills."
    source_url: "https://github.com/mattpocock/skills"
    source_tier: "tier1_official_primary"
    version_scope: "1.3.2"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "README documents per-harness install routes: Claude Code, Codex, Copilot, VS Code, Gemini, and skills.sh."
    source_url: "https://github.com/mattpocock/skills/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "skills.sh directory entry exists for mattpocock/skills as the copy-and-update-manually route."
    source_url: "https://www.skills.sh/mattpocock/skills"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "GitHub release tags for mattpocock/skills reach v1.3.2, confirming the current stable line."
    source_url: "https://github.com/mattpocock/skills/releases/tag/v1.3.2"
    source_tier: "tier1_official_primary"
    version_scope: "1.3.2"
    observed_at: "2026-12-11"
unknowns:
  - "Individual skill contents churn between releases; diff the v1.3.2 tag before adopting updates in teams."
spec:
  spec_standard: "agentskills.io"
  compatible_agents:
    - "claude-code"
    - "codex"
    - "github-copilot"
    - "gemini-cli"
    - "cursor"
  trigger_summary: "Activates for engineering and productivity tasks such as TDD, architecture, debugging, and the setup-matt-pocock-skills configuration flow."
  has_executable_scripts: false
  install_command: "npx skills@latest add mattpocock/skills"
  allowed_tools: []
  bundled_dirs: []
  content_hash_sha256: null
---

# Matt Pocock Skills

## Overview
Matt Pocock Skills (`mattpocock/skills`) is Matt Pocock's published set of engineering and productivity skills (grouped under `skills/engineering` and `skills/productivity`), including a `setup-matt-pocock-skills` configuration skill. Distribution is dual-route: managed plugins that self-update in Claude Code, Codex, Copilot, and VS Code, or editable copies installed via skills.sh that you update by hand.

## When to use
- TDD/architecture/debugging workflows shaped by an established TypeScript educator's opinions.
- Harnesses with plugin marketplaces where auto-update is acceptable.

## When to avoid
- Locked, audited rollouts unless you pin the v1.3.2 tag and disable auto-update drift.
- Harnesses without plugin or skills-installer support.

## Installation and setup
Managed plugin (Claude Code) or skills copy (other agents):

```bash
claude plugin install mattpocock-skills@claude-plugins-official
npx skills@latest add mattpocock/skills -a claude-code
```

For reproducible team installs, pin the repository checkout to the `v1.3.2` tag.

## Configuration and usage
Include `setup-matt-pocock-skills` when the installer asks which skills to take; run `npx skills@latest update` and re-run `add` to refresh the copied route.

```text
Set up Matt Pocock skills for this repo, then use the TDD skill to
build the next feature test-first.
```

## Limitations and trade-offs
- Self-updating plugins can change behavior between sessions without review.
- Copied skills go stale until you re-run the installer.

## Security and trust
- Treat skills as executable-with-agent-permissions instructions; review before global install.
- Pin v1.3.2 in team configs rather than floating latest.

## Version notes
- `1.3.2` is the latest verified stable release (verified 2026-12-11 via repository tags).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license | GitHub repository | 2026-12-11 |
| `ev-002` | Per-harness install routes | GitHub README | 2026-12-11 |
| `ev-003` | skills.sh copy route | skills.sh directory | 2026-12-11 |
| `ev-004` | v1.3.2 release tag | GitHub releases | 2026-12-11 |

**Unknowns:** Individual skill contents churn between releases; diff the v1.3.2 tag before adopting updates in teams.
