---
schema_version: "2.0.0"
id: resource:roo-rules
record_revision: 1
kind: engineering_resource
name: Roo Code rules (.roo/rules)
aliases: [.roo/rules, .roorules]
summary: "Roo Code project-rules convention: Markdown rule files under .roo/rules that give the Roo Code VS Code agent persistent repository instructions."
primary_category: agent-ecosystem
subcategory: agent-rules-configs
tags: [documentation, reference, editor, coding-agent, markdown, vscode]
maintainer:
  name: Roo Code
  type: community
  url: https://roocode.com
external_ids: {}
links:
  official_site: https://roocode.com
  documentation: https://docs.roocode.com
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
  summary: "Roo Code is Apache-2.0 open-source; its .roo/rules convention is documented in the official in-repo docs."
  status: unknown
  evidence_ids: ["ev-003"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Apache-2.0 licensed Roo Code with publicly documented rules convention.
platforms: [cross-platform]
languages: ["Markdown"]
software_status:
  state: active
  replaced_by: null
  note: "Roo Code-specific rules convention under .roo/rules/ (legacy .roorules file); behavior evolves with Roo Code releases."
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
  - statement: Your team uses the Roo Code VS Code extension and wants persistent repo instructions for its agent without repeating them per prompt.
    evidence_ids: ["ev-002"]
  - statement: You need workspace-scoped rule files under .roo/rules so standards live in version control next to the code.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: Your team uses multiple agent tools and needs one vendor-neutral convention (consider AGENTS.md instead).
    evidence_ids: ["ev-002"]
  - statement: You treat rules files as hard security enforcement rather than advisory agent context.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Roo-native rules keep project standards durable in-repo, at the cost of a vendor-specific format other agents will not read verbatim.
    evidence_ids: ["ev-002"]
relationships:
- target_id: resource:agents-md
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: AGENTS.md is vendor-neutral; Roo Code rules are Roo Code/VS Code-specific.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: tech:vscode
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: Roo Code rules are consumed by the Roo Code extension running inside Visual Studio Code workspaces.
  status: conditional
  evidence_ids: ["ev-002"]
security:
  execution_model: static_reference
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Rules files are prompt context, not a security boundary; review .roo/rules diffs in PRs to prevent prompt injection, and never put secrets in them."
evidence:
- id: ev-001
  claim: Official Roo Code documentation describes project rules under .roo/rules that give the Roo Code agent persistent workspace instructions.
  source_url: https://docs.roocode.com
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Roo Code site describes the Roo Code AI coding agent for VS Code that consumes workspace rules/context.
  source_url: https://roocode.com
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: 'Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://github.com/RooCodeInc/Roo-Code). RooCodeInc/Roo-Code LICENSE is Apache-2.0 and its in-repo custom-instructions docs list global ~/.roo/rules/ and works…'
  source_url: https://github.com/RooCodeInc/Roo-Code
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-14'
unknowns:
- Exact precedence among .roo/rules, legacy .roorules, global rules, and AGENTS.md varies by Roo Code version/client; not pinned here.
- Exact latest Roo Code version behavior for rules was not pinned here.
spec:
  resource_subtype: open_standard
  format: Markdown rule files under .roo/rules/ (legacy single-file .roorules)
  intended_audience: software engineers and teams configuring the Roo Code agent in VS Code workspaces
  included_stack_ids: []
  spec_version: null
  standard_body: Roo Code
  last_major_update: null
---

# Roo Code rules (.roo/rules)

## Overview
Roo Code rules are the Roo Code extension's convention for persistent, workspace-local instructions to its coding agent inside Visual Studio Code. Projects place Markdown rule files under `.roo/rules/` (older projects may use a single `.roorules` file), so style, workflow, and repository constraints live in version control next to the code. This records the Roo-specific convention; it is not the vendor-neutral AGENTS.md standard.

## When to use
- Your team uses the Roo Code VS Code extension and wants persistent repo instructions for its agent without repeating them per prompt.
- You need workspace-scoped rule files under .roo/rules so standards live in version control next to the code.

## When to avoid
- Your team uses multiple agent tools and needs one vendor-neutral convention (consider AGENTS.md instead).
- You treat rules files as hard security enforcement rather than advisory agent context.

## Installation and setup
Add rule files to your repository — no package to install:

```bash
mkdir -p .roo/rules
# legacy alternative: touch .roorules
```

## Configuration and usage
Write concise Markdown instructions in `.roo/rules/`; keep them short, link to canonical docs, and version them in git like other config:

```text
- Run `npm run typecheck && npm test` after changes.
- Never edit files under src/generated/.
```

## Limitations and trade-offs
- Roo-specific: syntax and precedence may not transfer to other agents reading the same repo.
- Bloated rule files are loaded as context and dilute adherence, the same failure mode as oversized AGENTS.md.

## Security and trust
- Rules files are prompt context, not a security boundary; review .roo/rules diffs in PRs to prevent prompt injection, and never put secrets in them.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Roo Code documentation describes project rules under .roo/rul | Official primary source | 2026-12-11 |
| `ev-002` | Official Roo Code site describes the Roo Code AI coding agent for VS C | Official primary source | 2026-12-11 |

**Unknowns:** Exact precedence among .roo/rules, legacy .roorules, global rules, and AGENTS.md varies by Roo Code version/client; not pinned here.
