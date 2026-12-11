---
schema_version: "2.0.0"
id: "resource:gemini-md"
record_revision: 1
kind: "engineering_resource"
name: "GEMINI.md Context Files"
aliases: ["GEMINI.md", "Gemini CLI context files"]
summary: "Hierarchical Markdown context-file convention for Gemini CLI: global, workspace, and per-directory GEMINI.md files are concatenated and sent with every prompt to steer the agent."
primary_category: "agent-ecosystem"
subcategory: "agent-rules-configs"
tags: ["open-standard", "open-source", "documentation", "evidence-first", "code-review", "typescript"]
maintainer:
  name: "Google (Gemini CLI contributors)"
  type: "company"
  url: "https://geminicli.com"
external_ids:
  github_repo: "google-gemini/gemini-cli"
  npm_package: "@google/gemini-cli"
  context7_id: "/google-gemini/gemini-cli"
links:
  official_site: "https://geminicli.com"
  documentation: "https://geminicli.com/docs/cli/gemini-md/"
  repository: "https://github.com/google-gemini/gemini-cli"
  changelog: "https://github.com/google-gemini/gemini-cli/releases"
  security_advisories: "https://github.com/google-gemini/gemini-cli/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source convention and reference implementation (Gemini CLI); Gemini model API usage is billed or quota-limited separately."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Markdown", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained with Gemini CLI; convention verified against gemini-cli v0.73.0 on 2026-12-11."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.73.0"
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "A repo uses Gemini CLI and needs per-project instructions loaded automatically into every conversation without copy-pasting context."
      evidence_ids: ["ev-002"]
    - statement: "A monorepo needs scoped guidance: a global ~/.gemini/GEMINI.md, workspace files, and directory-local files discovered on demand."
      evidence_ids: ["ev-002", "ev-003"]
  avoid_when:
    - statement: "Your agents are not Gemini CLI; prefer the vendor-neutral AGENTS.md convention so other tools load the same rules."
      evidence_ids: ["ev-002"]
    - statement: "You treat context files as a security boundary instead of enforcing rules with CI checks and permission prompts."
      evidence_ids: ["ev-003"]
  tradeoffs:
    - statement: "Every GEMINI.md in the hierarchy is concatenated into each prompt, so bloated files tax context on every turn; keep them terse and link out to docs."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "resource:agents-md"
    relation: "alternative_to"
    source_version_range: ">=0.73.0"
    target_version_range: null
    conditions: "Both steer coding agents from repo Markdown; GEMINI.md is Gemini-CLI-specific with a global-to-directory hierarchy, AGENTS.md is cross-tool."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:spec-kit"
    relation: "works_with"
    source_version_range: ">=0.73.0"
    target_version_range: null
    conditions: "GEMINI.md supplies always-on project context while Spec Kit drives spec-first feature workflows in the same Gemini CLI sessions."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "resource:agentskills-spec"
    relation: "works_with"
    source_version_range: ">=0.73.0"
    target_version_range: null
    conditions: "GEMINI.md provides persistent always-loaded context; agent skills load on-demand procedural workflows, so the two compose."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:skills-cli"
    relation: "works_with"
    source_version_range: ">=0.73.0"
    target_version_range: null
    conditions: "Skills installed per agent complement GEMINI.md project rules when working inside Gemini CLI."
    status: "verified"
    evidence_ids: ["ev-003"]
security:
  execution_model: "static_reference"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Review GEMINI.md diffs in pull requests like CI workflows; instructions in cloned repos are untrusted prompt input and can attempt injection."
evidence:
  - id: "ev-001"
    claim: "Gemini CLI v0.73.0 is published on GitHub by google-gemini under the Apache-2.0 license."
    source_url: "https://github.com/google-gemini/gemini-cli/releases/tag/v0.73.0"
    source_tier: "tier1_official_primary"
    version_scope: "0.73.0"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official docs define the GEMINI.md hierarchy: global ~/.gemini/GEMINI.md, workspace and parent-directory files, and per-directory discovery, concatenated into every prompt."
    source_url: "https://geminicli.com/docs/cli/gemini-md/"
    source_tier: "tier1_official_primary"
    version_scope: "0.73.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official memory-management guide explains defining project-wide rules with GEMINI.md and inspecting the active context."
    source_url: "https://geminicli.com/docs/cli/tutorials/memory-management/"
    source_tier: "tier1_official_primary"
    version_scope: "0.73.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "The gemini-cli repository docs/cli/gemini-md.md specifies context-file locations, scopes, and loading order in the reference implementation."
    source_url: "https://github.com/google-gemini/gemini-cli/blob/main/docs/cli/gemini-md.md"
    source_tier: "tier1_official_primary"
    version_scope: "0.73.x"
    observed_at: "2026-12-11"
unknowns:
  - "Exact precedence when GEMINI.md, AGENTS.md, and CLAUDE.md coexist in one repo is Gemini CLI configuration dependent and should be checked with /memory show in the pinned CLI version."
spec:
  resource_subtype: "open_standard"
  format: "Markdown context files (GEMINI.md) loaded hierarchically by Gemini CLI"
  intended_audience: "software engineers, maintainers, Gemini CLI users"
  included_stack_ids: ["tech:gemini-api"]
  spec_version: "0.73.0"
  standard_body: "Google Gemini CLI project"
  last_major_update: null
---

# GEMINI.md Context Files

## Overview
`GEMINI.md` is the context-file convention of Gemini CLI, Google's Apache-2.0 terminal coding agent. Files are loaded hierarchically and concatenated into the model prompt for every conversation: a global `~/.gemini/GEMINI.md` for defaults across all projects, workspace `GEMINI.md` files found in configured directories and their parents, and directory-local files the CLI discovers when tools access subdirectories, up to a trusted root. This mirrors the `AGENTS.md`/`CLAUDE.md` pattern but is specific to the Gemini CLI ecosystem.

## When to use
- Repositories standardized on Gemini CLI that need build/test commands, style rules, and architecture constraints loaded automatically.
- Monorepos where package-local directories need narrower instructions than the repo root without bloating every session.

## When to avoid
- Multi-tool teams whose agents (Codex, Cursor, Copilot, Claude Code) will not read `GEMINI.md`; use `AGENTS.md` as the shared layer.
- Enforcement-critical rules: context files advise the model, they do not gate merges — back them with CI checks.

## Installation and setup
Install Gemini CLI at the verified version and create context files (no other setup is required):

```bash
npm install -g @google/gemini-cli@0.73.0
gemini --version
```

## Configuration and usage
Add a root `GEMINI.md` with terse, actionable instructions:

```markdown
# GEMINI.md

## Build and test
- Install: `npm ci`
- Typecheck and tests: `npm run typecheck && npm test`

## Conventions
- Never edit `src/generated/`; regenerate it.
- Keep preserved user changes intact; ask before large refactors.
```

Directory-local files apply only when the agent works in that subtree. Inspect what the CLI actually loaded with `/memory show` inside a session, and restart the session after editing global `~/.gemini/GEMINI.md`.

## Limitations and trade-offs
- Concatenated-into-every-prompt loading makes oversized files a standing context tax; link to detailed docs instead of inlining them.
- The convention only helps Gemini CLI users; other agents in the same repo need their own files or the shared `AGENTS.md`.
- Hierarchical discovery up to a trusted root means stray parent-directory files can silently steer sessions.

## Security and trust
- Treat `GEMINI.md` from untrusted clones as untrusted instructions; review changes in pull requests to prevent prompt injection.
- Never record secrets in context files — they are sent to the model provider on every prompt.

## Version notes
- Convention verified against Gemini CLI `v0.73.0` (2026-12-08 GitHub release, Apache-2.0; npm `@google/gemini-cli@0.73.0` matches).
- The file format itself is unversioned Markdown; behavior changes land with CLI releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v0.73.0` and `Apache-2.0` license | GitHub release | 2026-12-11 |
| `ev-002` | Hierarchy: global, workspace, per-directory; concatenated per prompt | geminicli.com/docs/cli/gemini-md | 2026-12-11 |
| `ev-003` | Project-wide rules and memory inspection | geminicli.com memory guide | 2026-12-11 |
| `ev-004` | Reference-implementation specification | GitHub docs/cli/gemini-md.md | 2026-12-11 |

**Unknowns:** Exact precedence when `GEMINI.md`, `AGENTS.md`, and `CLAUDE.md` coexist is configuration dependent; verify with `/memory show` in the pinned CLI version.
