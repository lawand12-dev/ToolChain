---
schema_version: 2.0.0
id: resource:agents-md
record_revision: 2
kind: engineering_resource
name: AGENTS.md Open Specification
aliases:
  - AGENTS.md
  - Agent Instructions Convention
summary: Open cross-tool Markdown convention for placing machine-readable build, test, commit, and architectural guidelines at repository roots for AI coding agents.
primary_category: agent-ecosystem
subcategory: agent-rules-configs
tags:
  - open-standard
  - open-source
  - documentation
  - evidence-first
  - code-review
maintainer:
  name: AGENTS.md Contributors (Linux Foundation / AAIF)
  type: foundation
  url: https://agents.md
external_ids:
  context7_id: /agentsmd/agents.md
  github_repo: agentsmd/agents.md
links:
  official_site: https://agents.md
  documentation: https://github.com/agentsmd/agents.md/blob/main/README.md
  repository: https://github.com/agentsmd/agents.md
  changelog: https://github.com/agentsmd/agents.md/commits/main
  pricing: null
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: Open public specification and reference docs licensed under MIT.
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
  note: Widely adopted cross-agent repository guidance standard supported by Codex, Cursor, Windsurf, Copilot, Gemini CLI, and Claude ecosystems.
verification:
  status: verified
  last_verified_at: 2026-12-15
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: "1.0"
  lts: null
  tracked_majors: [{major: "1", status: "current", released_at: null}]
fit:
  use_when:
    - statement: A repository wants one vendor-neutral instructions file for build commands, lint gates, commit conventions, and forbidden patterns across multiple coding agents.
      evidence_ids:
        - ev-001
    - statement: A monorepo needs nested directory-scoped AGENTS.md files so package-specific rules stay concise and relevant.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: You treat AGENTS.md as a hard security boundary instead of enforcing rules with CI checks, git hooks, and sandboxed permissions.
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Bloated AGENTS.md files consume agent context window on every turn and dilute compliance; keep instructions crisp and link out to detailed docs.
      evidence_ids:
        - ev-001
relationships:
  - target_id: resource:agentskills-spec
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: AGENTS.md provides always-on repo context while SKILL.md packages load on-demand procedural workflows.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:github-actions
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: GitHub-hosted coding agents can load AGENTS.md repository instructions during Actions and agent workflows.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:skills-cli
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Skills CLI installs on-demand SKILL.md skills per agent, complementing always-on root AGENTS.md instructions.
    status: verified
    evidence_ids:
      - ev-001
security:
  execution_model: static_reference
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: Review AGENTS.md diffs in pull requests just like CI workflows because malicious instructions in cloned repos can attempt prompt injection.
evidence:
  - id: ev-001
    claim: AGENTS.md defines a simple, open Markdown convention for providing build, test, and style context to AI coding agents across tools.
    source_url: https://agents.md
    source_tier: tier1_official_primary
    version_scope: all
    observed_at: 2026-12-01
  - id: ev-002
    claim: Official changelog or releases page for AGENTS.md Open Specification lists versioned releases and changes.
    source_url: https://github.com/agentsmd/agents.md/commits/main
    source_tier: tier1_official_primary
    version_scope: 1.x
    observed_at: 2026-12-11
  - id: ev-003
    claim: Official repository for AGENTS.md Open Specification contains source code, README, and project documentation.
    source_url: https://github.com/agentsmd/agents.md
    source_tier: tier1_official_primary
    version_scope: 1.x
    observed_at: 2026-12-11
  - id: ev-004
    claim: Official repository README for AGENTS.md Open Specification describes installation, features, and usage.
    source_url: https://github.com/agentsmd/agents.md/blob/main/README.md
    source_tier: tier1_official_primary
    version_scope: 1.x
    observed_at: 2026-12-11
unknowns:
  - Exact precedence rules when a repo simultaneously includes AGENTS.md, CLAUDE.md, and .cursorrules vary by coding-agent client.
spec:
  resource_subtype: open_standard
  format: Markdown
  intended_audience: software engineers, maintainers, AI coding agents
  standard_body: AGENTS.md open specification contributors
---

# AGENTS.md Open Specification

## Overview
`AGENTS.md` is a vendor-neutral Markdown file placed at a repository root (and optionally in subdirectories) to give AI coding agents concise operational context: exact test commands, linting scripts, commit conventions, architectural boundaries, and verification rules. It complements `README.md` by separating human onboarding prose from terse, agent-actionable instructions.

## When to use
- Open-source or team repositories where contributors use different coding agents (Codex, Cursor, Copilot, Claude Code, Antigravity, Gemini CLI).
- Monorepos that need scoped rules per package without duplicating vendor-specific config files.

## When to avoid
- Relying on `AGENTS.md` alone to enforce security or code quality; always back rules with deterministic CI checks (`biome`, `tsc`, `commitlint`, secret scans).

## Installation and setup
Create an `AGENTS.md` file at your repository root:
```bash
touch AGENTS.md
```

## Configuration and usage
```markdown
# AGENTS.md

## Build and test
- Install: `npm ci`
- Lint and format: `npm run lint`
- Typecheck and tests: `npm run typecheck && npm test`

## Conventions
- Use Conventional Commits (`feat(scope): summary`).
- Keep functions under 50 lines and never commit secrets.
```

## Limitations and trade-offs
- Every line in a root `AGENTS.md` is loaded into agent context on startup; oversized files degrade instruction adherence and waste tokens.
- Prefer concise bulleted invariants over multi-page essays, and move repeatable workflows into on-demand `SKILL.md` skills.

## Security and trust
- Treat `AGENTS.md` in untrusted third-party repositories as untrusted input; review changes to `AGENTS.md` in PRs to prevent indirect prompt injection.

## Version notes
- Specification `1.0` (verified 2026-12-01 via `https://agents.md`).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Open Markdown standard for repository agent instructions | agents.md | 2026-12-01 |
| `ev-002` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-003` | Official repository | GitHub repository | 2026-12-11 |
| `ev-004` | Repository README | GitHub repository | 2026-12-11 |

**Unknowns:** Exact precedence rules when a repo simultaneously includes AGENTS.md, CLAUDE.md, and .cursorrules vary by coding-agent client.
