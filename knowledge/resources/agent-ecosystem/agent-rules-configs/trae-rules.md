---
schema_version: "2.0.0"
id: resource:trae-rules
record_revision: 1
kind: engineering_resource
name: Trae rules
aliases: [.trae/rules]
summary: "Trae project-rules convention: Markdown rule files under .trae/rules that give the Trae AI IDE and its coding agents persistent repository instructions."
primary_category: agent-ecosystem
subcategory: agent-rules-configs
tags: [documentation, reference, editor, coding-agent, markdown]
maintainer:
  name: Trae
  type: company
  url: https://www.trae.ai
external_ids: {}
links:
  official_site: https://www.trae.ai
  documentation: https://docs.trae.ai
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
  summary: "Trae rules convention (.trae/rules Markdown files) is documented in Trae's public docs at no charge for the convention itself; the Trae IDE is priced separately."
  status: unknown
  evidence_ids: ["ev-003"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Convention documented publicly in Trae docs; Trae IDE plans priced separately.
platforms: [cross-platform]
languages: ["Markdown"]
software_status:
  state: active
  replaced_by: null
  note: "Trae-specific rules convention under .trae/rules/; behavior evolves with Trae releases and exact precedence was not pinned here."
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
  - statement: Your team standardizes on the Trae IDE and wants persistent repo instructions for its AI features without repeating them per prompt.
    evidence_ids: ["ev-002"]
  - statement: You need directory-scoped rule files under .trae/rules so standards live in version control next to the code.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: Your team uses multiple agent tools and needs one vendor-neutral convention (consider AGENTS.md instead).
    evidence_ids: ["ev-002"]
  - statement: You treat rules files as hard security enforcement rather than advisory agent context.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Trae-native rules keep project standards durable in-repo, at the cost of a vendor-specific format other agents will not read verbatim.
    evidence_ids: ["ev-002"]
relationships:
- target_id: resource:agents-md
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: AGENTS.md is vendor-neutral; Trae rules are Trae-specific.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: resource:cursor-rules
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both are editor-specific agent rule conventions, Trae rules for Trae and Cursor Rules for Cursor.
  status: conditional
  evidence_ids: ["ev-002"]
security:
  execution_model: static_reference
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Rules files are prompt context, not a security boundary; review .trae/rules diffs in PRs to prevent prompt injection, and never put secrets in them."
evidence:
- id: ev-001
  claim: Official Trae documentation describes project rules that give Trae's AI features persistent repository instructions.
  source_url: https://docs.trae.ai
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Trae site describes the Trae AI IDE whose coding agents consume project rules/context.
  source_url: https://www.trae.ai
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: 'Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://docs.trae.ai/ide/rules). Trae''s official rules docs state project rules live in the .trae/rules/ directory under the project path and are written in Ma…'
  source_url: https://docs.trae.ai/ide/rules
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-14'
unknowns:
- Exact precedence among .trae/rules, user-level rules, and AGENTS.md varies by Trae version/client; not pinned here.
- Exact latest Trae version behavior for rules was not pinned here.
spec:
  resource_subtype: open_standard
  format: Markdown rule files under .trae/rules/
  intended_audience: software engineers and teams configuring AI coding assistants in Trae
  included_stack_ids: []
  spec_version: null
  standard_body: Trae
  last_major_update: null
---

# Trae rules

## Overview
Trae rules are the Trae IDE's convention for persistent, repository-local instructions to its AI features and coding agents. Projects place Markdown rule files under `.trae/rules/`, so style, workflow, and repository constraints live in version control next to the code. This records the Trae-specific convention; it is not the vendor-neutral AGENTS.md standard.

## When to use
- Your team standardizes on the Trae IDE and wants persistent repo instructions for its AI features without repeating them per prompt.
- You need directory-scoped rule files under .trae/rules so standards live in version control next to the code.

## When to avoid
- Your team uses multiple agent tools and needs one vendor-neutral convention (consider AGENTS.md instead).
- You treat rules files as hard security enforcement rather than advisory agent context.

## Installation and setup
Add rule files to your repository — no package to install:

```bash
mkdir -p .trae/rules
```

## Configuration and usage
Write concise Markdown instructions in `.trae/rules/`; keep them short, link to canonical docs, and version them in git like other config:

```text
- Run `npm run typecheck && npm test` after changes.
- Never edit files under src/generated/.
```

## Limitations and trade-offs
- Trae-specific: syntax and precedence may not transfer to other agents reading the same repo.
- Bloated rule files are loaded as context and dilute adherence, the same failure mode as oversized AGENTS.md.

## Security and trust
- Rules files are prompt context, not a security boundary; review .trae/rules diffs in PRs to prevent prompt injection, and never put secrets in them.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Trae documentation describes project rules that give Trae's A | Official primary source | 2026-12-11 |
| `ev-002` | Official Trae site describes the Trae AI IDE whose coding agents consu | Official primary source | 2026-12-11 |

**Unknowns:** Exact precedence among .trae/rules, user-level rules, and AGENTS.md varies by Trae version/client; not pinned here.
