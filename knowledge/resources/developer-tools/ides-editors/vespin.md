---
schema_version: "2.0.0"
id: "tech:vespin"
record_revision: 1
kind: "developer_tool"
name: "Vespin"
aliases: ["ReviewStage/vespin"]
summary: "Unified Mac/web workspace where a Chief of Staff and area Managers delegate coding tasks to Claude Code, Codex, Cursor, and Gemini agents that open pull requests."
primary_category: "developer-tools"
subcategory: "ides-editors"
tags: ["desktop", "coding-agent", "multi-agent", "cli-first", "open-source", "y-combinator"]
maintainer:
  name: "Stage Inc."
  type: "company"
  url: "https://vespin.dev"
links:
  official_site: "https://vespin.dev"
  documentation: "https://vespin.dev/docs"
  repository: "https://github.com/ReviewStage/vespin"
  changelog: "https://vespin.dev/changelog"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Vespin app is Apache-2.0 open-source in ReviewStage/vespin and downloadable for Mac from vespin.dev; hosted-cloud pricing is not listed on the official pages checked."
  status: "unknown"
  evidence_ids: ["ev-002","ev-010"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Apache-2.0 licensed app with Mac download; no hosted price published on pages checked.
platforms: ["macos", "browser", "linux"]
languages: ["TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Apache-2.0 app (macOS 14+) with web app, CLI, Slack, and MCP surfaces; agents run in cloud sandboxes or on your own machines."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-12"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: 0.62.0
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "You want one workspace/Inbox where coding agents work in parallel on cloud sandboxes and open pull requests for your review."
      evidence_ids: ["ev-001", "ev-002"]
    - statement: "You run agents on your own subscriptions/keys, from the Mac app, web, Slack, CLI, or MCP, including on your own machines."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a traditional editor/IDE for hand-written code rather than agent task delegation and review."
      evidence_ids: ["ev-001"]
    - statement: "You require Windows desktop support; the Mac app requires macOS 14+ (web works on phone browsers)."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "Managed agent delegation with memory per area, traded against a proprietary-feeling workspace model even though the app is Apache-2.0."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: tech:greptile
    relation: works_with
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:caution
    relation: works_with
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:cubic
    relation: works_with
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:ellipsis
    relation: works_with
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:gitcafe
    relation: works_with
    status: unknown
    evidence_ids: ["ev-008"]
security:
  execution_model: "mixed"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["github_access", "agent_provider_keys", "workspace_filesystem"]
  trust_notes: "Agents open PRs as you and can use your machines: review Inbox/PR output before merging, scope GitHub access, and keep provider keys in Vespin's agent settings."
evidence:
  - id: "ev-001"
    claim: "Official Vespin site describes a unified workspace for teams and agents with Chief of Staff, Managers, Inbox, tasks, automations, memory, and an Apache-2.0 Mac app."
    source_url: "https://vespin.dev"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official docs explain agents (Claude Code, Codex, Cursor, Gemini) work on branches in cloud sandboxes or your machines and open PRs, on your plans/keys without Vespin billing model usage."
    source_url: "https://vespin.dev/docs"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "YC directory lists Vespin (vespin.dev) as a Spring 2026 company."
    source_url: "https://www.ycombinator.com/companies/vespin"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: relationship works_with tech:greptile for tech:vespin: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:caution for tech:vespin: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:cubic for tech:vespin: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:ellipsis for tech:vespin: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:gitcafe for tech:vespin: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: registry draft applied to tech:vespin: versions.latest_stable (source: https://github.com/ReviewStage/vespin/releases/tag/v0.62.0).'
    source_url: https://github.com/ReviewStage/vespin/releases/tag/v0.62.0
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-010
    claim: 'Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://github.com/ReviewStage/vespin). ReviewStage/vespin LICENSE fetched via GitHub MCP is Apache-2.0 (repo found by GitHub search as the inbox-for-coding-ag…'
    source_url: https://github.com/ReviewStage/vespin
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Hosted/workspace plan pricing beyond bring-your-own model plans was not pinned here."
spec:
  interface: "gui"
  install_methods: ["macOS app download", "web app", "CLI"]
  primary_workflows: ["delegate tasks to coding agents", "inbox review of agent questions and PRs", "automations from Slack/terminal/webhooks", "agent memory per area"]
  config_files: []
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# Vespin

## Overview
Vespin is one workspace for your team and its coding agents. Your Chief of Staff turns requests into tasks and routes them to Managers (Backend, Frontend, Mobile, DevOps, QA, Security) that remember their area; Claude Code, Codex, Cursor, and Gemini agents each work on their own branch in a cloud sandbox or on your machines and open pull requests. Agents post to a single Inbox only when they need a decision, a to-do, or your review.

## When to use
- You delegate ongoing feature/bug work to several agents and want them supervised from one Inbox across Mac, web, Slack, or terminal.
- You already pay for Claude/Codex/Google plans or API keys and want agents running on those, in cloud or brought-your-own-host mode.

## When to avoid
- You want a code editor for writing code yourself; Vespin orchestrates agents that open PRs.
- You need offline/local-only operation; agents and automations assume connected surfaces.

## Installation and setup
Download the Mac app (macOS 14+, Apple Silicon/Intel builds on GitHub releases) or continue on the web, then connect an agent and GitHub:

```bash
# Download Vespin.dmg from https://vespin.dev (or open https://vespin.dev/app)
# Connect Claude/Codex/Cursor/Gemini via your plan or API key, then GitHub.
vespin task create "Invite link" -F bug.md --start
```

## Configuration and usage
Ask your Chief of Staff in chat, mention @Vespin in Slack, or start tasks from the CLI/MCP; automations can trigger agents on schedules, GitHub/Sentry events, or webhooks:

```bash
vespin task create "Fix flaky billing export test" --start
# Answer agent questions in the Inbox; review and merge the resulting PRs.
```

## Limitations and trade-offs
- Model usage is on your provider bills; Vespin's own workspace pricing was not published on checked pages.
- Manager/Chief-of-Staff/Inbox semantics are Vespin-specific even though the app is Apache-2.0.

## Security and trust
- Agents act with your GitHub identity and provider keys: review PRs before merge and scope machine access.
- Computer-use agents can see allowed Mac apps; allow only what tasks require.

## Version notes
- Recorded as `unversioned` with `latest_stable: null`: hosted workspace rolls continuously; the desktop app is Apache-2.0 on GitHub.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Unified team/agent workspace, Apache-2.0 Mac app | vespin.dev | 2026-12-12 |
| `ev-002` | Agents on branches opening PRs, on your plans/keys | vespin.dev/docs | 2026-12-12 |
| `ev-003` | YC Spring 2026 company page | ycombinator.com/companies/vespin | 2026-12-12 |

**Unknowns:** Workspace plan pricing beyond model-plan passthrough was not pinned here.
