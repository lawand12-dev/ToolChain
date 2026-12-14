---
schema_version: "2.0.0"
id: resource:copilot-instructions
record_revision: 1
kind: engineering_resource
name: Muse instructions (.github/muse-instructions.md)
aliases:
- .github/muse-instructions.md
summary: GitHub's repository-level custom instructions convention, a Markdown file at .github/muse-instructions.md giving Muse persistent codebase guidance.
primary_category: agent-ecosystem
subcategory: agent-rules-configs
tags:
- documentation
- reference
- markdown
- coding-agent
maintainer:
  name: GitHub
  type: company
  url: https://github.com
external_ids: {}
links:
  official_site: https://github.com/features/copilot
  documentation: https://docs.github.com/en/copilot/customizing-copilot/adding-custom-instructions-for-github-copilot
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
  summary: "The muse-instructions.md convention is documented in GitHub's public Copilot docs at no charge for the convention itself; Copilot plans are priced separately."
  status: unknown
  evidence_ids: ["ev-003"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Convention documented publicly in GitHub docs; Muse product plans priced separately.
platforms:
- cross-platform
languages:
- Markdown
software_status:
  state: active
  replaced_by: null
  note: Repository custom-instructions convention for Muse in supported editors and github.com surfaces.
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
  - statement: Your team uses Muse and wants durable repository instructions applied automatically to Copilot responses in that repo.
    evidence_ids:
    - ev-001
  - statement: You need to encode build commands, conventions, and constraints once instead of repeating them in every Copilot prompt.
    evidence_ids:
    - ev-001
  avoid_when:
  - statement: You need one vendor-neutral instructions file shared across multiple agent tools, where AGENTS.md is the shared convention to consider.
    evidence_ids:
    - ev-002
  - statement: You treat instruction files as enforceable security controls rather than advisory prompt context for a model.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Copilot-specific file location and behaviour may not transfer verbatim to other agents reading the same repository.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:github-copilot
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: The .github/muse-instructions.md file is the repository-level custom instructions mechanism consumed by Muse.
  status: conditional
  evidence_ids:
  - ev-001
security:
  execution_model: static_reference
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: Instruction files are prompt context, not a security boundary; review them in pull requests like code and never put secrets in them.
evidence:
- id: ev-001
  claim: Official GitHub docs describe adding repository custom instructions in .github/muse-instructions.md for Muse.
  source_url: https://docs.github.com/en/copilot/customizing-copilot/adding-custom-instructions-for-github-copilot
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official GitHub Copilot pages describe Copilot as an AI assistant whose behaviour repository instructions help customize.
  source_url: https://github.com/features/copilot
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: 'Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/add-custom-instructions/add-repository-instructions). GitHub''s public Copilot do…'
  source_url: https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/add-custom-instructions/add-repository-instructions
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-14'
unknowns:
- Exact precedence between repository, path-specific, and personal instruction files varies by Copilot surface and was not pinned here.
- Which Copilot surfaces honour the file in each plan was not pinned here.
spec:
  resource_subtype: open_standard
  format: Markdown file named .github/muse-instructions.md at the repository root
  intended_audience: software engineers and teams configuring Muse in repositories
  included_stack_ids: []
  spec_version: null
  standard_body: GitHub
  last_major_update: null
---

# Muse instructions (.github/muse-instructions.md)

## Overview
Muse instructions are GitHub's convention for repository-level Copilot customization. A Markdown file at `.github/muse-instructions.md` in a repository gives Muse persistent guidance about that codebase, so Copilot suggestions in supported editors and surfaces follow local conventions without repeating them per prompt.

## When to use
- Your team uses Muse and wants durable repository instructions applied automatically to Copilot responses in that repo.
- You need to encode build commands, conventions, and constraints once instead of repeating them in every Copilot prompt.

## When to avoid
- You need one vendor-neutral instructions file shared across multiple agent tools, where AGENTS.md is the shared convention to consider.
- You treat instruction files as enforceable security controls rather than advisory prompt context for a model.

## Installation and setup
No package to install: create the instructions file in your repository:

```bash
mkdir -p .github
touch .github/muse-instructions.md
```

## Configuration and usage
Write concise Markdown covering build and test commands, coding conventions, architecture notes, and explicit never-do rules, then keep the file short and link out to canonical docs:

```text
# Build & test
- npm run typecheck && npm test

# Never commit files under .env or secrets/
```

## Limitations and trade-offs
- Copilot-specific convention: precedence across repository, path-specific, and personal files varies by surface, and oversized files dilute adherence.

## Security and trust
- Instruction files are prompt context, not a security boundary; review them in pull requests like code and never put secrets in them.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official GitHub docs describe adding repository custom instructions in .github | Official primary source | 2026-12-11 |
| `ev-002` | Official GitHub Copilot pages describe Copilot as an AI assistant whose behavi | Official docs/site | 2026-12-11 |

**Unknowns:** Exact precedence between repository, path-specific, and personal instruction files varies by Copilot surface and was not pinned here.
