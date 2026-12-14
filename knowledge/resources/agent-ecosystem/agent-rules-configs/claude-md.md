---
schema_version: "2.0.0"
id: resource:claude-md
record_revision: 1
kind: engineering_resource
name: CLAUDE.md convention
aliases:
- CLAUDE.md
summary: 'Anthropic''s CLAUDE.md convention: Markdown files Claude Code loads as persistent project memory and instructions for repositories and subdirectories.'
primary_category: agent-ecosystem
subcategory: agent-rules-configs
tags:
- documentation
- reference
- markdown
- coding-agent
maintainer:
  name: Anthropic
  type: company
  url: https://www.anthropic.com
external_ids: {}
links:
  official_site: https://code.claude.com
  documentation: https://code.claude.com/docs/en/memory
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: null
  status: unknown
  evidence_ids:
  - ev-001
pricing:
  model: "open_source_free"
  summary: "CLAUDE.md convention is documented in Anthropic's public Claude Code docs at no charge for the convention itself; Claude Code subscriptions/API usage are priced separately."
  status: unknown
  evidence_ids: ["ev-003"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Convention documented publicly in Claude Code docs; the Claude Code product is priced separately.
platforms:
- cross-platform
languages:
- Markdown
software_status:
  state: active
  replaced_by: null
  note: Claude Code project-memory convention (CLAUDE.md files at project/user/enterprise scopes with nested overrides); evolves with Claude Code releases.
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
  - statement: Your team uses Claude Code and wants durable repo instructions Claude loads automatically in every session.
    evidence_ids:
    - ev-002
  - statement: You need nested CLAUDE.md files so monorepo subdirectories carry their own instructions.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need one vendor-neutral rules file across multiple agent tools (consider AGENTS.md as the shared convention).
    evidence_ids:
    - ev-002
  - statement: You treat CLAUDE.md as hard security enforcement rather than advisory agent context.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: 'Claude-specific convention: precedence/import behavior is Claude Code-specific and may not transfer verbatim to other agents.'
    evidence_ids:
    - ev-002
relationships:
- target_id: resource:agents-md
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: AGENTS.md is the vendor-neutral convention; CLAUDE.md is Claude Code-specific project memory (teams often keep both in sync).
  status: conditional
  evidence_ids:
  - ev-002
- target_id: resource:cursor-rules
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: 'Both are vendor-specific agent instruction conventions: CLAUDE.md for Claude Code, Cursor Rules for Cursor.'
  status: conditional
  evidence_ids:
  - ev-002
- target_id: tech:claude-code
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: CLAUDE.md files are the project-memory mechanism consumed by Claude Code.
  status: conditional
  evidence_ids:
  - ev-002
security:
  execution_model: static_reference
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: 'CLAUDE.md files are prompt context, not a security boundary: review them in PRs like code to prevent prompt injection, and never put secrets in them.'
evidence:
- id: ev-001
  claim: Official Claude Code memory docs describe CLAUDE.md files that Claude Code loads as persistent instructions/memory for a project.
  source_url: https://code.claude.com/docs/en/memory
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Claude Code documentation presents Claude Code as an agentic coding tool that consumes CLAUDE.md project memory.
  source_url: https://code.claude.com/docs/en/overview
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: 'Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://code.claude.com/docs/en/memory). Anthropic''s public Claude Code memory docs describe CLAUDE.md files as instructions users write to give Claude persist…'
  source_url: https://code.claude.com/docs/en/memory
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-14'
unknowns:
- Exact precedence among enterprise/user/project/nested CLAUDE.md and AGENTS.md varies by Claude Code version/client; not pinned here.
- Exact latest Claude Code memory behavior was not pinned here.
spec:
  resource_subtype: open_standard
  format: Markdown files named CLAUDE.md (project root and nested directories; user/enterprise scopes)
  intended_audience: software engineers and teams configuring Claude Code in repositories
  included_stack_ids: []
  spec_version: null
  standard_body: Anthropic
  last_major_update: null
---

# CLAUDE.md convention

## Overview
CLAUDE.md is Anthropic's convention for persistent project memory in Claude Code. Markdown CLAUDE.md files (at enterprise, user, and project scopes, including nested files in monorepo subdirectories) are loaded as instructions that persist across Claude Code sessions, alongside auto-memory features in current Claude Code.

## When to use
- Your team uses Claude Code and wants durable repo instructions Claude loads automatically in every session.
- You need nested CLAUDE.md files so monorepo subdirectories carry their own instructions.

## When to avoid
- You need one vendor-neutral rules file across multiple agent tools (consider AGENTS.md as the shared convention).
- You treat CLAUDE.md as hard security enforcement rather than advisory agent context.

## Installation and setup
No package to install: add CLAUDE.md files to your repository (Claude Code also offers `/init` and `#` memory shortcuts per official docs).

```bash
touch CLAUDE.md
```

## Configuration and usage
Write concise Markdown instructions — build/test commands, conventions, architecture notes, things never to do. Keep it short and link to canonical docs; use nested CLAUDE.md files for subdirectory-specific rules.

```text
# Build & test
- npm run typecheck && npm test

# Never commit files under .env or secrets/
```

## Limitations and trade-offs
- Claude Code-specific: imports/precedence behavior varies by client version, and bloated files dilute adherence like any oversized instructions file.

## Security and trust
- CLAUDE.md files are prompt context, not a security boundary: review them in PRs like code to prevent prompt injection, and never put secrets in them.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Claude Code memory docs describe CLAUDE.md files that Claude Code loads | Official primary source | 2026-12-11 |
| `ev-002` | Official Claude Code documentation presents Claude Code as an agentic coding too | Official docs/site | 2026-12-11 |

**Unknowns:** Exact precedence among enterprise/user/project/nested CLAUDE.md and AGENTS.md varies by Claude Code version/client; not pinned here.
