---
schema_version: 2.0.0
id: tech:github-copilot
record_revision: 3
kind: developer_tool
name: GitHub Copilot
aliases:
- copilot
- Muse
- github-copilot
summary: GitHub's commercial AI assistant providing autocomplete, chat, coding agents, and code review across major IDEs, GitHub.com, and the CLI, sold in metered plans.
primary_category: developer-tools
subcategory: ai-coding-agents
tags:
- coding-agent
- editor
- managed-saas
maintainer:
  name: GitHub
  type: company
  url: https://github.com
external_ids: {}
links:
  official_site: https://github.com/features/copilot
  documentation: https://docs.github.com/en/copilot/get-started/plans
  repository: null
  changelog: null
  pricing: https://github.com/features/copilot/plans
  security_advisories: null
license:
  spdx: Proprietary
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: freemium
  summary: Commercial plans from Copilot Free through Pro/Business/Enterprise; premium-model usage is metered in GitHub AI Credits beyond plan allowances.
  status: verified
  evidence_ids:
  - ev-001
  - ev-002
  - ev-004
  tiers:
    - name: Free
      price_usd_month: 0
      summary: $0 per user/month with 2,000 completions per month.
    - name: Pro
      price_usd_month: 10
      summary: $10 per user/month with unlimited code completion and $15 monthly credits.
    - name: Pro+
      price_usd_month: 39
      summary: $39 per user/month with premium models and $70 monthly credits.
    - name: Max
      price_usd_month: 100
      summary: $100 per user/month with priority access and $200 monthly credits.
platforms:
- linux
- macos
- windows
- browser
languages: []
software_status:
  state: active
  replaced_by: null
  note: Hosted multi-surface service (IDE extensions, chat/agents on GitHub.com, CLI); no single downloadable version train.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
  - statement: Your teams already live in GitHub/VS Code/JetBrains and want first-party autocomplete, chat, agents, and PR review under one subscription.
    evidence_ids:
    - ev-001
  - statement: You need org-managed Copilot policies, content exclusions, and pooled AI-credit billing.
    evidence_ids:
    - ev-001
    - ev-002
  avoid_when:
  - statement: You need a self-hosted/offline assistant with local models only.
    evidence_ids:
    - ev-001
  - statement: Budget cannot absorb per-seat plus metered premium-model usage.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Deep GitHub/IDE integration and managed controls, traded against proprietary SaaS terms and usage-based billing complexity.
    evidence_ids:
    - ev-001
    - ev-002
relationships:
- target_id: tech:vscode
  relation: integrates_with
  source_version_range: null
  target_version_range: null
  conditions: Copilot ships as the first-party AI extension experience inside VS Code and other IDEs.
  status: verified
  evidence_ids:
  - ev-001
- target_id: mcp:github-mcp-server
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: GitHub MCP Server exposes repositories/PRs to agents; Copilot is GitHub's in-product agent surface over the same platform.
  status: verified
  evidence_ids:
  - ev-001
  - ev-003
- target_id: plugin:continue
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both add AI assistance to editors; Copilot is GitHub's metered SaaS, Continue is open-source BYO-model.
  status: verified
  evidence_ids:
  - ev-001
security:
  execution_model: mixed
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - ide_extension_runtime
  - outbound_https_github_api
  - workspace_context_sharing
  trust_notes: Prompt/code context leaves the IDE to GitHub's service; configure content exclusions and org policies, and treat issue/PR text as untrusted input.
evidence:
- id: ev-001
  claim: Official GitHub Docs Copilot plans page lists Free, Pro/Pro+/Max, Business, and Enterprise plans with agents and model access per tier.
  source_url: https://docs.github.com/en/copilot/get-started/plans
  source_tier: tier1_official_primary
  version_scope: rolling
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official billing docs explain per-token model pricing converted to GitHub AI Credits (1 credit = $0.01 USD) beyond included allowances.
  source_url: https://docs.github.com/en/copilot/reference/copilot-billing/models-and-pricing
  source_tier: tier1_official_primary
  version_scope: rolling
  observed_at: '2026-12-11'
- id: ev-003
  claim: Official GitHub Copilot plans page (github.com/features/copilot/plans) describes Copilot surfaces across editors and GitHub.com.
  source_url: https://github.com/features/copilot/plans
  source_tier: tier1_official_primary
  version_scope: rolling
  observed_at: '2026-12-11'
- id: ev-004
  claim: Official GitHub Copilot plans page lists Free at $0, Pro at $10 per user/month, Pro+ at $39 per user/month, and Max at $100 per user/month for individuals.
  source_url: https://github.com/features/copilot/plans
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-005
  claim: 'Staging draft evidence: versions.scheme set to unversioned; no product version numbering found (source: https://github.blog/changelog/label/copilot/). GitHub Copilot changelog entries are dated features only: ''December 2026'', ''DEC.12 Release — Decision models…'
  source_url: https://github.blog/changelog/label/copilot/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-14'
unknowns:
- 'Rolling hosted service: IDE extension and CLI builds version separately and are not recorded as one product version here.'
- Plan prices and credit allowances change; verify current terms in GitHub Docs before budgeting.
spec:
  interface: gui
  install_methods:
  - ide-extension
  - cli
  - github-web
  primary_workflows:
  - autocomplete
  - chat
  - agentic_coding
  - code_review
  config_files:
  - .github/muse-instructions.md
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: true
---

# GitHub Copilot

## Overview
GitHub Copilot is GitHub's commercial AI assistant: inline autocomplete, chat, coding agents, and code-review assistance inside VS Code, JetBrains IDEs, Visual Studio, GitHub.com, and the CLI. It is sold as metered subscription plans (Free through Enterprise) where premium-model usage draws on GitHub AI Credits.

## When to use
- Teams standardised on GitHub wanting org-managed AI assistance in their existing IDEs.
- Organisations needing pooled credit billing, content exclusions, and policy controls.

## When to avoid
- Offline/local-model-only requirements.
- Cost-sensitive solo use where free tiers of rival agents suffice.

## Installation and setup
```bash
# Install the Copilot extension from your IDE marketplace and sign in with GitHub
# VS Code: extension "GitHub.copilot"; CLI/web surfaces use the same subscription
```

## Configuration and usage
Sign in, pick an allowed model, and optionally add `.github/muse-instructions.md` for repository conventions. Admins manage seats, policies, and content exclusions in GitHub organisation settings.

## Limitations and trade-offs
- No single version train: IDE extensions, web agents, and CLI update independently as a rolling service.
- Metered premium usage can surprise budgets; allowances differ by plan.

## Security and trust
- Code context is processed by GitHub's hosted service; configure exclusions for sensitive paths.
- Agent suggestions and PR/issue text are untrusted until reviewed; never auto-merge unreviewed agent PRs.

## Version notes
Recorded as `rolling` with no pinned `latest_stable`: Copilot is a hosted multi-surface service whose components version separately, so no single product version is honestly pinnable.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Copilot plans incl. Free to Enterprise | docs.github.com/en/copilot/get-started/plans | 2026-12-11 |
| `ev-002` | AI Credits metered billing model | docs.github.com copilot billing | 2026-12-11 |
| `ev-003` | Copilot surfaces and plans | github.com/features/copilot/plans | 2026-12-11 |
| `ev-004` | Copilot Free, Pro, Pro+ and Max individual plan prices | GitHub Copilot plans | 2026-12-11 |

**Unknowns:** Component versions and prices change; verify current plan terms.
