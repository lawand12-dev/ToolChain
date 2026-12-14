---
schema_version: "2.0.0"
id: resource:kiro-steering
record_revision: 1
kind: engineering_resource
name: Kiro steering files
aliases:
- .kiro/steering
summary: "Kiro's steering convention: Markdown files in .kiro/steering/ that give the Kiro agent persistent project knowledge, standards, and structure."
primary_category: agent-ecosystem
subcategory: agent-rules-configs
tags:
- documentation
- reference
- markdown
- coding-agent
maintainer:
  name: Kiro (AWS)
  type: company
  url: https://kiro.dev
external_ids: {}
links:
  official_site: https://kiro.dev
  documentation: https://kiro.dev/docs/steering/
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
  summary: "Kiro steering convention (.kiro/steering Markdown files) is documented in Kiro's public docs at no charge for the convention itself; Kiro product pricing is separate."
  status: unknown
  evidence_ids: ["ev-003"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Convention documented publicly in Kiro docs; Kiro product priced separately.
platforms:
- cross-platform
languages:
- Markdown
software_status:
  state: active
  replaced_by: null
  note: Steering-file convention for Kiro IDE, CLI, and other Kiro surfaces; surface support varies per official docs.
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
  - statement: Your team uses Kiro and wants project conventions applied persistently instead of repeated in every chat.
    evidence_ids:
    - ev-002
  - statement: You need scoped guidance with always, fileMatch, manual, or auto inclusion modes in steering front matter.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need one vendor-neutral instructions file shared across agents, where AGENTS.md is the shared convention to consider.
    evidence_ids:
    - ev-002
  - statement: You treat steering files as enforceable security controls rather than advisory prompt context for a model.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Kiro-specific locations and inclusion modes may not transfer verbatim to other agents, and workspace steering overrides global steering on conflicts.
    evidence_ids:
    - ev-002
relationships:
- target_id: resource:copilot-instructions
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both are repository instruction conventions; Kiro steering uses .kiro/steering files with inclusion modes, Copilot uses .github/muse-instructions.md.
  status: conditional
  evidence_ids:
  - ev-002
security:
  execution_model: static_reference
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: Steering files are prompt context, not a security boundary; review them in pull requests like code and never put secrets in them.
evidence:
- id: ev-001
  claim: Official Kiro docs describe steering Markdown files in .kiro/steering/ that give Kiro persistent project knowledge.
  source_url: https://kiro.dev/docs/steering/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Kiro docs describe workspace and global steering scopes plus always, fileMatch, manual, and auto inclusion modes.
  source_url: https://kiro.dev/docs/steering/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: 'Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://kiro.dev/docs/steering/). Kiro''s official steering docs state workspace steering files reside under .kiro/steering/ and are loaded automatically in cha…'
  source_url: https://kiro.dev/docs/steering/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-14'
unknowns:
- Exact inclusion behaviour differences across Kiro surfaces and CLI generations were not pinned beyond the docs table.
- Which Kiro plans include steering sync to cloud sessions was not pinned here.
spec:
  resource_subtype: open_standard
  format: Markdown files under .kiro/steering/ (workspace) or ~/.kiro/steering/ (global), with optional YAML inclusion front matter
  intended_audience: Software engineers and teams configuring Kiro in repositories
  included_stack_ids: []
  spec_version: null
  standard_body: Kiro (AWS)
  last_major_update: null
---

# Kiro steering files

## Overview
Kiro steering files are Markdown files that give Kiro persistent knowledge about a project. Workspace steering lives in `.kiro/steering/` at the project root and global steering in `~/.kiro/steering/`; foundation files such as product, tech, and structure describe purpose, stack, and layout, and custom files can scope guidance by inclusion mode.

Kiro also discovers AGENTS.md files as steering context, but steering files additionally support inclusion modes such as fileMatch and manual loading.

## When to use
- Your team uses Kiro and wants project conventions applied persistently instead of repeated in every chat.
- You need scoped guidance with always, fileMatch, manual, or auto inclusion modes in steering front matter.

## When to avoid
- You need one vendor-neutral instructions file shared across agents, where AGENTS.md is the shared convention to consider.
- You treat steering files as enforceable security controls rather than advisory prompt context for a model.

## Installation and setup
No package to install: create the workspace steering directory in your repository, or generate foundation files from the Kiro UI:

```bash
mkdir -p .kiro/steering
```

## Configuration and usage
Write one focused Markdown file per domain, using YAML front matter at the very top when you need conditional or manual inclusion:

```yaml
---
inclusion: fileMatch
fileMatchPattern: "components/**/*.tsx"
---
# Component standards
Follow the existing form and validation patterns.
```

## Limitations and trade-offs
- Kiro-specific convention: file locations and inclusion modes do not transfer automatically to other agents reading the same repo.
- Always-included files consume context in every interaction, so keep core steering short and scope specialized guidance.

## Security and trust
- Steering files are prompt context, not a security boundary; review them in pull requests like code and never put secrets in them.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Kiro docs describe steering Markdown files in .kiro/steering/ t | Official primary source | 2026-12-11 |
| `ev-002` | Official Kiro docs describe workspace and global steering scopes plus al | Official docs/site | 2026-12-11 |

**Unknowns:** Exact inclusion behaviour differences across Kiro surfaces and CLI generations were not pinned beyond the docs table.
