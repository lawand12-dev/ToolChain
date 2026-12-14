---
schema_version: 2.0.0
id: resource:cursor-rules
record_revision: 1
kind: engineering_resource
name: Cursor Rules (.cursorrules)
aliases:
- .cursorrules
- .cursor/rules
summary: Cursor's project-rules convention for giving the Cursor editor persistent Markdown/MDC instructions on style, workflows, and repository constraints.
primary_category: agent-ecosystem
subcategory: agent-rules-configs
tags:
- documentation
- reference
- editor
- coding-agent
- markdown
maintainer:
  name: Cursor
  type: company
  url: https://cursor.com
external_ids: {}
links:
  official_site: https://docs.cursor.com
  documentation: https://docs.cursor.com/context/rules
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: null
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Cursor Rules convention (.cursor/rules .mdc files) is documented in Cursor's public docs at no charge for the convention itself; the Cursor editor is priced separately."
  status: unknown
  evidence_ids: ["ev-003"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Convention documented publicly; Cursor editor subscription priced separately.
platforms:
- cross-platform
languages:
- Markdown
software_status:
  state: active
  replaced_by: null
  note: 'Cursor-specific rules convention: modern .cursor/rules/*.mdc files plus legacy single-file .cursorrules; behavior evolves with Cursor releases.'
verification:
  status: partially_verified
  last_verified_at: '2026-12-11'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
  - statement: Your team standardizes on Cursor and wants persistent repo instructions for its agents/chat without repeating them per prompt.
    evidence_ids: ["ev-002"]
  - statement: You need scoped rules (glob-targeted MDC files) so only relevant instructions load for a given file.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: Your team uses multiple agent tools and needs one vendor-neutral convention (consider AGENTS.md instead).
    evidence_ids: ["ev-002"]
  - statement: You treat rules files as hard security enforcement rather than advisory agent context.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: 'Vendor-specific format: rules optimized for Cursor do not transfer verbatim to other agents, and precedence vs AGENTS.md/legacy files varies by client.'
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:cursor
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: 'Cursor rules docs (cursor.com/docs/rules): "/create-rule in chat... Agent generates the rule file with proper frontmatter and saves it to .cursor/rules" - Cursor agent rules format.'
  status: verified
  evidence_ids:
    - ev-004
security:
  execution_model: static_reference
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: Rules files are prompt context, not a security boundary; review .cursor/rules and .cursorrules diffs in PRs like AGENTS.md to prevent prompt injection.
evidence:
- id: ev-001
  claim: Cursor's official Rules documentation describes project rules that give Cursor persistent context and instructions for the repository.
  source_url: https://docs.cursor.com/context/rules
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Cursor official site describes the Cursor code editor with AI features that consume project rules/context.
  source_url: https://cursor.com
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: 'Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://docs.grok.com/build/agents-window/rules). cursor.com/docs/rules now redirects to Cursor''s rules docs stating project rules live in .cursor/rules as .md…'
  source_url: https://docs.grok.com/build/agents-window/rules
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-14'
- id: ev-004
  claim: 'Staging draft evidence: relationship draft applied to resource:cursor-rules: works_with -> tech:cursor (source: https://cursor.com/docs/rules). Cursor rules docs (cursor.com/docs/rules): "/create-rule in chat... Agent generates the rule file with proper front…'
  source_url: https://cursor.com/docs/rules
  source_tier: tier2_registry_advisory
  version_scope: null
  observed_at: '2026-12-14'
unknowns:
- Cursor Rules are a Cursor-specific convention, not an open standard; exact precedence among .cursor/rules, legacy .cursorrules, and AGENTS.md varies by Cursor version/client.
- Exact latest Cursor version behavior for rules was not pinned here.
spec:
  resource_subtype: open_standard
  format: Markdown/MDC rule files (.cursor/rules/*.mdc; legacy .cursorrules)
  intended_audience: software engineers and teams configuring AI coding assistants in Cursor
  standard_body: Cursor
---

# Cursor Rules (.cursorrules)

## Overview
Cursor Rules are Cursor's convention for persistent, repository-local instructions to its AI features. Modern projects use MDC rule files under `.cursor/rules/` (optionally glob-scoped with frontmatter such as description/globs/alwaysApply), while older projects use a single `.cursorrules` file at the repo root. This records the Cursor-specific convention; it is not the vendor-neutral AGENTS.md standard.

## When to use
- Cursor-standardized teams that want durable style/workflow instructions in-repo.
- Monorepos needing file-glob-scoped rules that load only when relevant.

## When to avoid
- Multi-tool teams needing one neutral rules file across agents (prefer AGENTS.md).
- Security enforcement: rules are advisory context, not a sandbox or policy engine.

## Installation and setup
Add rule files to your repository — no package to install:

```bash
mkdir -p .cursor/rules
# legacy alternative: touch .cursorrules
```

## Configuration and usage
Write concise Markdown instructions; use MDC frontmatter to scope a rule by glob or mark it always-apply. Keep rules short, link to canonical docs, and version them in git like other config.

```text
---
description: TypeScript project conventions
globs: src/**/*.ts
alwaysApply: false
---
- Run `npm run typecheck && npm test` after changes.
- Never edit files under src/generated/.
```

## Limitations and trade-offs
- Cursor-specific: syntax/precedence may not transfer to Claude Code, Codex, Copilot, or other agents.
- Bloated rule files are loaded as context and dilute adherence, the same failure mode as oversized AGENTS.md.

## Security and trust
- Treat rules in untrusted repos as untrusted input; review .cursor/ diffs in PRs to prevent indirect prompt injection.
- Never put secrets in rules files; they are committed, shared context.

## Version notes
Recorded as `unversioned` with no `latest_stable`: Cursor Rules are a product convention that evolves with Cursor releases, and no exact version was pinned here.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Cursor Rules documentation for project rules/context | docs.cursor.com/context/rules | 2026-12-11 |
| `ev-002` | Cursor editor product site | cursor.com | 2026-12-11 |

**Unknowns:** Precedence among .cursor/rules, legacy .cursorrules, and AGENTS.md varies by Cursor version; not pinned here.
