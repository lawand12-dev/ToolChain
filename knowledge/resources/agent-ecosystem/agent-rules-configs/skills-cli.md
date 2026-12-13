---
schema_version: "2.0.0"
id: "tech:skills-cli"
record_revision: 1
kind: "developer_tool"
name: "Skills CLI"
aliases: ["skills", "npx skills"]
summary: "MIT-licensed CLI from Vercel Labs for discovering, installing, and managing portable SKILL.md agent-skill packages across coding-agent harnesses."
primary_category: "agent-ecosystem"
subcategory: "agent-rules-configs"
tags: ["open-source", "agent-skill", "cli-first", "typescript", "open-standard"]
maintainer:
  name: "Vercel Labs"
  type: "company"
  url: "https://vercel.com"
external_ids:
  github_repo: "vercel-labs/skills"
  npm_package: "skills"
  context7_id: "/vercel-labs/skills"
links:
  official_site: "https://skills.sh"
  documentation: "https://skills.sh/docs"
  repository: "https://github.com/vercel-labs/skills"
  changelog: "https://github.com/vercel-labs/skills/releases"
  security_advisories: "https://github.com/vercel-labs/skills/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source CLI; installing third-party skills is free, though skills may add executable scripts you must audit."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["TypeScript", "Markdown"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained by Vercel Labs; v1.10.1 verified on 2026-12-11 via GitHub releases."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "1.10.1"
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
    - statement: "You want to add a published SKILL.md skill pack to a repository for the coding agents your team actually uses, without manual copying."
      evidence_ids: ["ev-002"]
    - statement: "You maintain a skills repository and want a standard CLI for versioning, listing, and removing installed skills per project."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You only need static repo instructions and have no on-demand procedural skills to install."
      evidence_ids: ["ev-002"]
    - statement: "Your environment forbids `npx` or network fetches during agent setup."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "One install command fans a skill out to multiple agent directories, but third-party skill scripts still require the same audit as any dependency."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "resource:agentskills-spec"
    relation: "integrates_with"
    source_version_range: ">=1.0"
    target_version_range: null
    conditions: "Installs and manages skill packages that follow the agentskills.io SKILL.md specification."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "resource:agents-md"
    relation: "works_with"
    source_version_range: ">=1.0"
    target_version_range: null
    conditions: "Complements always-on AGENTS.md repo instructions with on-demand skills installed per agent."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "plugin:claude-code-plugins"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Skills CLI installs Agent Skills into supported coding agents including Claude Code plugin environments."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: tech:yaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["filesystem_write", "outbound_network"]
  trust_notes: "Skills can bundle executable scripts and shell commands; review SKILL.md contents and any scripts before adding third-party skills to a repository."
evidence:
  - id: "ev-001"
    claim: "Skills CLI v1.10.1 is published on GitHub under MIT."
    source_url: "https://github.com/vercel-labs/skills/releases/tag/v1.10.1"
    source_tier: "tier1_official_primary"
    version_scope: "1.10.1"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official skills.sh site documents discovering, installing, and managing SKILL.md skills across multiple coding agents with the skills CLI."
    source_url: "https://skills.sh"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official changelog or releases page for Skills CLI lists versioned releases and changes."
    source_url: "https://github.com/vercel-labs/skills/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official repository for Skills CLI contains source code, README, and project documentation."
    source_url: "https://github.com/vercel-labs/skills"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:yaml for tech:skills-cli: npm registry dependencies of skills@1.10.1: yaml ^2.9.1 (source: https://registry.npmjs.org/skills).'
    source_url: https://registry.npmjs.org/skills
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Which agent target directories each skills release writes to can change; verify with `skills add --help` for your pinned version."
spec:
  interface: "cli"
  install_methods: ["npx", "npm"]
  primary_workflows: ["skill_discovery", "skill_installation", "skill_management"]
  config_files: ["skills-lock.json"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# Skills CLI

## Overview
Skills CLI (`skills`) is Vercel Labs' MIT-licensed package manager for agent skills: portable `SKILL.md` instruction bundles that coding agents load on demand. Instead of hand-copying skill folders into each tool's config directory (`.claude/skills/`, `.codex/skills/`, `.cursor/skills/`, and so on), the CLI fetches a skill from a Git repository and installs it for the agents you target, records it in the project's lockfile, and can list or remove skills later. It is the distribution layer for the open Agent Skills format.

## When to use
- Adding a vetted third-party or internal skill (code-review checklists, release procedures, domain conventions) to a team repository.
- Publishing your own skills repo and giving teammates a one-command install.
- Standardizing which skills every cloned repo gets, via the committed lockfile.

## When to avoid
- Projects that only need always-on instructions; a concise `AGENTS.md` may be enough.
- Air-gapped environments where `npx` cannot fetch packages (vendor skills into the repo instead).

## Installation and setup
Run the pinned CLI directly with `npx` (no global install required):

```bash
npx skills@1.10.1 --help
```

## Configuration and usage
Add a skill by owner/repo (and optionally a specific skill name), targeting the agents your team uses:

```bash
# Install a skill pack for your detected/agents of choice
npx skills@1.10.1 add vercel-labs/agent-skills

# List and remove installed skills
npx skills@1.10.1 list
npx skills@1.10.1 remove <skill-name>
```

Installed skills land in per-agent directories with a `skills-lock.json` recording sources and versions; commit the lockfile (not secrets) so teammates reproduce the same skill set.

## Limitations and trade-offs
- The CLI manages distribution, not skill quality: a skill's instructions and bundled scripts are only as trustworthy as their source repository.
- Target-directory conventions differ per agent and evolve; re-check `skills add --help` after upgrading the CLI.
- Skills are loaded into agent context on trigger, so installing many broad skills can dilute attention; curate per repo.

## Security and trust
- Read every `SKILL.md` and any bundled scripts before installing third-party skills; skills are instructions plus optional executable code.
- Pin the CLI version (`npx skills@1.10.1`) and skill sources in team docs to avoid silent supply-chain drift.
- Treat skills from untrusted repositories like untrusted `AGENTS.md` files: they can attempt prompt injection.

## Version notes
- `v1.10.1` is the latest verified stable release as of 2026-12-11 (GitHub `releases/latest`, MIT).
- A skill repo's own versioning is independent of the CLI version; the lockfile records what was installed.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v1.10.1` and `MIT` license | GitHub release + license | 2026-12-11 |
| `ev-002` | Discovery/install/management of SKILL.md skills across agents | skills.sh | 2026-12-11 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official repository | GitHub repository | 2026-12-11 |

**Unknowns:** Exact per-agent target directories can change between CLI releases; verify with `--help` for the pinned version.
