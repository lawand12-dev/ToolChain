---
schema_version: "2.0.0"
id: resource:continue-rules
record_revision: 1
kind: engineering_resource
name: Continue rules (.continue/rules)
aliases: [.continue/rules]
summary: "Continue project-rules convention: Markdown rule files under .continue/rules that give the Continue coding assistant persistent repository instructions."
primary_category: agent-ecosystem
subcategory: agent-rules-configs
tags: [documentation, reference, editor, coding-agent, markdown, vscode]
maintainer:
  name: Continue Dev, Inc.
  type: company
  url: https://continue.dev
external_ids: {}
links:
  official_site: https://continue.dev
  documentation: https://docs.continue.dev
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
  summary: "Continue is Apache-2.0 open-source; its .continue/rules convention is documented in the official Continue docs."
  status: unknown
  evidence_ids: ["ev-003"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Apache-2.0 licensed Continue with publicly documented project-rules convention.
platforms: [cross-platform]
languages: ["Markdown"]
software_status:
  state: active
  replaced_by: null
  note: "Continue-specific rules convention under .continue/rules/; behavior evolves with Continue releases and exact precedence was not pinned here."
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
  - statement: Your team standardizes on the Continue assistant and wants persistent repo instructions without repeating them per prompt.
    evidence_ids: ["ev-002"]
  - statement: You need rule files under .continue/rules so standards live in version control next to the code Continue edits.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: Your team uses multiple agent tools and needs one vendor-neutral convention (consider AGENTS.md instead).
    evidence_ids: ["ev-002"]
  - statement: You treat rules files as hard security enforcement rather than advisory agent context.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Continue-native rules keep project standards durable in-repo, at the cost of a vendor-specific format other agents will not read verbatim.
    evidence_ids: ["ev-002"]
relationships:
- target_id: resource:agents-md
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: AGENTS.md is vendor-neutral; Continue rules are Continue-specific.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: resource:trae-rules
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both are editor-specific agent rule conventions, Continue rules for Continue and Trae rules for Trae.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: resource:cursor-rules
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both are editor-specific agent rule conventions, Continue rules for Continue and Cursor Rules for Cursor.
  status: conditional
  evidence_ids: ["ev-002"]
security:
  execution_model: static_reference
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Rules files are prompt context, not a security boundary; review .continue/rules diffs in PRs to prevent prompt injection, and never put secrets in them."
evidence:
- id: ev-001
  claim: Official Continue documentation describes rules that give the Continue assistant persistent repository instructions.
  source_url: https://docs.continue.dev
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Continue site describes the Continue coding assistant for VS Code and JetBrains whose behaviour is configured by project rules and config.
  source_url: https://continue.dev
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: 'Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://docs.continue.dev/customize/deep-dives/rules). Continue docs instruct creating a .continue/rules folder at workspace top level and adding Markdown rule…'
  source_url: https://docs.continue.dev/customize/deep-dives/rules
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-14'
unknowns:
- Exact precedence among .continue/rules, hub/team rules blocks, and AGENTS.md varies by Continue version/client; not pinned here.
- Exact latest Continue version behavior for rules was not pinned here.
spec:
  resource_subtype: open_standard
  format: Markdown rule files under .continue/rules/
  intended_audience: software engineers and teams configuring the Continue coding assistant
  included_stack_ids: []
  spec_version: null
  standard_body: Continue Dev, Inc.
  last_major_update: null
---

# Continue rules (.continue/rules)

## Overview
Continue rules are Continue's convention for persistent, repository-local instructions to its coding assistant. Projects place Markdown rule files under `.continue/rules/`, so style, workflow, and repository constraints live in version control next to the code the assistant edits. This records the Continue-specific convention; it is not the vendor-neutral AGENTS.md standard.

## When to use
- Your team standardizes on the Continue assistant and wants persistent repo instructions without repeating them per prompt.
- You need rule files under .continue/rules so standards live in version control next to the code Continue edits.

## When to avoid
- Your team uses multiple agent tools and needs one vendor-neutral convention (consider AGENTS.md instead).
- You treat rules files as hard security enforcement rather than advisory agent context.

## Installation and setup
Add rule files to your repository — no package to install:

```bash
mkdir -p .continue/rules
```

## Configuration and usage
Write concise Markdown instructions in `.continue/rules/`; keep them short, link to canonical docs, and version them in git like other config:

```text
- Run `npm run typecheck && npm test` after changes.
- Never edit files under src/generated/.
```

## Limitations and trade-offs
- Continue-specific: syntax and precedence may not transfer to other agents reading the same repo.
- Bloated rule files are loaded as context and dilute adherence, the same failure mode as oversized AGENTS.md.

## Security and trust
- Rules files are prompt context, not a security boundary; review .continue/rules diffs in PRs to prevent prompt injection, and never put secrets in them.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Continue documentation describes rules that give the Contin | Official primary source | 2026-12-11 |
| `ev-002` | Official Continue site describes the Continue coding assistant for VS | Official primary source | 2026-12-11 |

**Unknowns:** Exact precedence among .continue/rules, hub/team rules blocks, and AGENTS.md varies by Continue version/client; not pinned here.
