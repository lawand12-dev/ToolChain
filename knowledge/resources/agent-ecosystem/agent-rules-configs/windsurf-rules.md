---
schema_version: "2.0.0"
id: resource:windsurf-rules
record_revision: 1
kind: engineering_resource
name: Windsurf Rules
aliases:
- .windsurf/rules
summary: Windsurf's project-rules convention for giving the Windsurf editor and Cascade agent persistent Markdown/-rule instructions scoped to a repository.
primary_category: agent-ecosystem
subcategory: agent-rules-configs
tags:
- documentation
- reference
- editor
- coding-agent
- markdown
maintainer:
  name: Windsurf (Cognition)
  type: company
  url: https://windsurf.com
external_ids: {}
links:
  official_site: https://docs.windsurf.com
  documentation: https://docs.windsurf.com/windsurf/cascade/memories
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
  summary: "Windsurf rules convention (.windsurf/rules Markdown files) is documented in the successor Devin Desktop docs, which import legacy .windsurf/rules files by default; the editor is priced separately."
  status: unknown
  evidence_ids: ["ev-003"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Convention documented publicly and legacy .windsurf/rules imported by default; editor priced separately.
platforms:
- cross-platform
languages:
- Markdown
software_status:
  state: active
  replaced_by: null
  note: Windsurf-specific rules convention (.windsurf/rules directory, legacy .windsurfrules); behavior evolves with Windsurf releases.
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
  - statement: Your team standardizes on Windsurf and wants persistent repo instructions for Cascade without repeating them per prompt.
    evidence_ids:
    - ev-002
  - statement: You need directory-scoped rule files under .windsurf/rules so relevant instructions load for a given context.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: Your team uses multiple agent tools and needs one vendor-neutral convention (consider AGENTS.md instead).
    evidence_ids:
    - ev-002
  - statement: You treat rules files as hard security enforcement rather than advisory agent context.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: 'Vendor-specific format: Windsurf rules do not transfer verbatim to Claude Code, Cursor, or other agents.'
    evidence_ids:
    - ev-002
relationships:
- target_id: resource:agents-md
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: AGENTS.md is vendor-neutral; Windsurf Rules are Windsurf/Cascade-specific.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: resource:cursor-rules
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: 'Both are editor-specific agent rule conventions: Windsurf Rules for Windsurf, Cursor Rules for Cursor.'
  status: conditional
  evidence_ids:
  - ev-002
security:
  execution_model: static_reference
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: Rules files are prompt context, not a security boundary; review .windsurf/ (and legacy .windsurfrules) diffs in PRs to prevent prompt injection, and never put secrets in them.
evidence:
- id: ev-001
  claim: Official Windsurf docs describe Memories/Rules that give Cascade persistent instructions from repository rule files.
  source_url: https://docs.windsurf.com/windsurf/cascade/memories
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Windsurf site describes the Windsurf agentic IDE whose Cascade agent consumes project rules/memories.
  source_url: https://windsurf.com
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: 'Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://docs.devin.ai/desktop/devin-local/customizations). docs.windsurf.com now redirects to Devin Desktop customizations docs stating legacy .windsurf/rules/…'
  source_url: https://docs.devin.ai/desktop/devin-local/customizations
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-14'
unknowns:
- Exact precedence among .windsurf/rules, legacy .windsurfrules, AGENTS.md, and Memories varies by Windsurf version/client; not pinned here.
- Exact latest Windsurf version behavior for rules was not pinned here.
spec:
  resource_subtype: open_standard
  format: Markdown rule files under .windsurf/rules/ (legacy single-file .windsurfrules)
  intended_audience: software engineers and teams configuring AI coding assistants in Windsurf
  included_stack_ids: []
  spec_version: null
  standard_body: Windsurf
  last_major_update: null
---

# Windsurf Rules

## Overview
Windsurf Rules are Windsurf's convention for persistent, repository-local instructions to its Cascade agent and editor AI features. Projects place Markdown rule files under `.windsurf/rules/` (older projects may use a single `.windsurfrules` file), complementing Windsurf Memories. This records the Windsurf-specific convention; it is not the vendor-neutral AGENTS.md standard.

## When to use
- Your team standardizes on Windsurf and wants persistent repo instructions for Cascade without repeating them per prompt.
- You need directory-scoped rule files under .windsurf/rules so relevant instructions load for a given context.

## When to avoid
- Your team uses multiple agent tools and needs one vendor-neutral convention (consider AGENTS.md instead).
- You treat rules files as hard security enforcement rather than advisory agent context.

## Installation and setup
Add rule files to your repository — no package to install:

```bash
mkdir -p .windsurf/rules
```

## Configuration and usage
Write concise Markdown instructions in .windsurf/rules/ (or use Windsurf's Memories UI to create rules); keep them short, link to canonical docs, and version them in git.

```text
- Run `npm run typecheck && npm test` after changes.
- Never edit files under src/generated/.
```

## Limitations and trade-offs
- Windsurf-specific: syntax/precedence may not transfer to other agents, and bloated rule files dilute adherence.

## Security and trust
- Rules files are prompt context, not a security boundary; review .windsurf/ (and legacy .windsurfrules) diffs in PRs to prevent prompt injection, and never put secrets in them.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Windsurf docs describe Memories/Rules that give Cascade persistent inst | Official primary source | 2026-12-11 |
| `ev-002` | Official Windsurf site describes the Windsurf agentic IDE whose Cascade agent co | Official docs/site | 2026-12-11 |

**Unknowns:** Exact precedence among .windsurf/rules, legacy .windsurfrules, AGENTS.md, and Memories varies by Windsurf version/client; not pinned here.
