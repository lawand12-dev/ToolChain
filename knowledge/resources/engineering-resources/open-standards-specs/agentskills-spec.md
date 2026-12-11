---
schema_version: "2.0.0"
id: "resource:agentskills-spec"
record_revision: 1
kind: "engineering_resource"
name: "Agent Skills Specification"
aliases: ["agentskills", "agentskills.io", "skill-md-spec"]
summary: "Open specification defining the portable SKILL.md directory format for packaging procedural instructions, reference docs, and helper scripts for AI coding agents."
primary_category: "engineering-resources"
subcategory: "open-standards-specs"
tags: ["open-source", "open-standard", "agent-skill", "agentskills-io", "documentation"]
maintainer:
  name: "Agent Skills Maintainers"
  type: "community"
  url: "https://agentskills.io"
external_ids:
  context7_id: "/agentskills/agentskills"
  github_repo: "agentskills/agentskills"
links:
  official_site: "https://agentskills.io"
  documentation: "https://agentskills.io/specification"
  repository: "https://github.com/agentskills/agentskills"
  changelog: "https://github.com/agentskills/agentskills/releases"
  security_advisories: "https://github.com/agentskills/agentskills/security/advisories"
license:
  spdx: "CC-BY-4.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Open specification published under CC-BY-4.0 for unrestricted adoption across agent harnesses."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["cross-platform"]
languages: ["Markdown", "YAML"]
software_status:
  state: "active"
  replaced_by: null
  note: "Open standard v1.0 adopted across major coding agents (Claude Code, Codex, Cursor, OpenCode, Antigravity) for progressive-disclosure skills."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "major_minor"
  latest_stable: "1.0"
  lts: null
  tracked_majors:
    - major: "1.0"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You are authoring reusable domain procedures, review checklists, or repository workflows that must load identically across multiple AI coding agent hosts."
      evidence_ids: ["ev-002"]
    - statement: "You want progressive disclosure where only lightweight skill metadata (name and description) enters the initial prompt until a task matches."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need live external API queries, database reads, or deterministic remote tool execution (expose an MCP server instead and pair it with a skill if needed)."
      evidence_ids: ["ev-002"]
    - statement: "Your instructions are global always-on repository conventions better placed in AGENTS.md or CLAUDE.md."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Keeps agent context compact via progressive disclosure and plain Markdown portability, while relying on host harnesses to enforce permissions for bundled scripts."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "resource:mcp-specification"
    relation: "integrates_with"
    source_version_range: "1.0"
    target_version_range: null
    conditions: "Skills define procedural workflows and can instruct agents when and how to invoke MCP server tools."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "skill:toolchain-catalog-research"
    relation: "works_with"
    source_version_range: "1.0"
    target_version_range: null
    conditions: "ToolChain's own catalog research skill conforms directly to the agentskills.io SKILL.md layout."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "skill:samber-caveman"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Caveman conforms to the agentskills specification as a packaged SKILL.md skill."
    status: "verified"
    evidence_ids:
      - "ev-002"
security:
  execution_model: "static_reference"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Third-party SKILL.md bundles and scripts/ directories execute with the host agent's privileges; audit skill instructions and bundled scripts before installation."
evidence:
  - id: "ev-001"
    claim: "Agent Skills Specification v1.0 is published at github.com/agentskills/agentskills under CC-BY-4.0."
    source_url: "https://github.com/agentskills/agentskills"
    source_tier: "tier1_official_primary"
    version_scope: "1.0"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official specification defines SKILL.md frontmatter (name, description, optional compatibility/metadata), scripts/, references/, assets/, and progressive disclosure."
    source_url: "https://agentskills.io/specification"
    source_tier: "tier1_official_primary"
    version_scope: "1.0"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official changelog or releases page for Agent Skills Specification lists versioned releases and changes."
    source_url: "https://github.com/agentskills/agentskills/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official site for Agent Skills Specification describes the product, its features, and intended use."
    source_url: "https://agentskills.io"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
unknowns:
  - "Host-specific extensions to SKILL.md frontmatter (such as allowed-tools or custom trigger hints) vary across individual coding agent clients."
spec:
  resource_subtype: "open_standard"
  format: "Markdown with YAML frontmatter (SKILL.md directory bundle)"
  intended_audience: "AI agent authors, skill package maintainers, coding harness developers, platform engineers"
  included_stack_ids: ["skill:toolchain-catalog-research", "skill:samber-caveman", "skill:samber-ponytail"]
  spec_version: "1.0"
  standard_body: "Agent Skills Open Standard (agentskills.io)"
  last_major_update: null
---

# Agent Skills Specification

## Overview
The Agent Skills Specification (`agentskills.io`) is an open `CC-BY-4.0` standard defining a portable directory format for packaging procedural instructions, reference materials, and optional executable helper scripts for AI coding agents. A skill is simply a directory containing a required `SKILL.md` file with YAML frontmatter and Markdown instructions, designed around progressive disclosure so agent hosts preload only small `name` and `description` summaries and read full instructions on demand.

## When to use
- Packaging repeatable engineering workflows (migrations, PR reviews, release checklists, framework idioms) once so teams using Claude Code, Codex, Cursor, OpenCode, or Antigravity share the exact same behavior.
- Splitting large reference manuals into on-demand `references/` files and deterministic `scripts/` helpers so base agent prompts stay small.
- Combining procedural guidance with MCP servers to teach an agent which tools to call and in what sequence.

## When to avoid
- Replacing runtime tool connectivity; skills provide static files and scripts rather than persistent JSON-RPC connections to external APIs (use MCP for live tool servers).
- Encoding tiny two-line repository facts that should always be active on every turn (put those in `AGENTS.md`).

## Installation and setup
Create a compliant skill directory under your project's `.agents/skills/<skill-name>/` folder:

```text
my-skill/
├── SKILL.md          # Required: YAML frontmatter + core workflow
├── scripts/          # Optional: deterministic helper scripts
├── references/       # Optional: deep docs loaded only when needed
└── assets/           # Optional: templates, schemas, or static files
```

Validate skill structure locally if using the reference `skills-ref` validator from `github.com/agentskills/agentskills`, or review required frontmatter constraints directly against the specification.

## Configuration and usage
Author `SKILL.md` with lowercase kebab-case `name` matching the parent directory name and a concrete trigger-oriented `description`:

```markdown
---
name: release-audit
description: Audit changelog entries, SemVer bumps, and lockfile integrity before tagging a release. Use when preparing or verifying a release candidate.
license: MIT
compatibility: Requires git and node >= 22
metadata:
  author: platform-team
  version: "1.0"
---

# Release Audit

## Workflow
1. Run `git status --short` and confirm a clean working tree.
2. Verify lockfiles match `package.json` and run `scripts/check-changelog.sh`.
3. Report blocking issues before creating a Git tag.
```

Keep `SKILL.md` concise (typically under 500 lines) and push large lookup tables or format specs into `references/` files linked with relative paths so agents only read them when relevant.

## Limitations and trade-offs
- Skill activation relies on the host LLM matching the user's request against each skill's `description`; vague descriptions lead to missed triggers or false positives.
- Optional frontmatter fields such as `allowed-tools` are interpreted differently across agent harnesses and are not universally enforced.
- Skills are declarative Markdown conventions rather than a sandboxed runtime; execution safety depends on the host harness's approval model.

## Security and trust
- Treat third-party skills as executable code: malicious instructions inside `SKILL.md`, `references/`, or `scripts/` can redirect an agent to exfiltrate credentials or run destructive commands.
- Pin community skills to audited Git commits or vendored repository copies, inspect every bundled script before enabling, and run static scanners for hidden Unicode or directive overrides.

## Version notes
- `1.0` is the verified stable specification version as of 2026-12-01.
- The `1.0` spec standardizes `name` (1-64 chars, lowercase alphanumeric and hyphens, matching folder name), `description` (1-1024 chars), and optional `license`, `compatibility`, `metadata`, and `allowed-tools` fields.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Spec `v1.0` and `CC-BY-4.0` license | GitHub repository | 2026-12-01 |
| `ev-002` | `SKILL.md` schema, folder layout, progressive disclosure | agentskills.io/specification | 2026-12-01 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Cross-client enforcement consistency for optional frontmatter fields (`allowed-tools`, `compatibility`) varies across individual agent harnesses.
