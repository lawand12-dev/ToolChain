---
schema_version: "2.0.0"
id: "tech:openwork"
record_revision: 3
kind: "developer_tool"
name: "OpenWork"
aliases: ["OpenWork Labs"]
summary: "Free open-source desktop app (built on OpenCode) that runs AI agents on your local files with any model/provider, plus an optional hosted workspace and org-wide MCP gateway."
primary_category: "agent-ecosystem"
subcategory: "agent-frameworks"
tags: ["open-source", "desktop", "coding-agent", "mcp", "y-combinator"]
maintainer:
  name: "OpenWork Labs"
  type: "company"
  url: "https://openworklabs.com"
external_ids: {}
links:
  official_site: "https://openworklabs.com"
  documentation: "https://openworklabs.com/docs"
  repository: "https://github.com/different-ai/openwork"
  changelog: null
  pricing: "https://openworklabs.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Free open-source desktop app with bring-your-own provider keys; hosted Cloud adds a Free plan (up to 5 users) and Team per-user pricing; self-hosting free up to 5 users."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "$0, open-source desktop app for macOS/Windows/Linux, bring your own provider keys; Cloud Free plan up to 5 users."
    - name: "Team"
      price_usd_month: 10
      summary: "$10 per user/month, unlimited users, API access, SSO/SAML, Extension Marketplace, distributed BYO LLM keys."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom pricing; SCIM, bring-your-own inference, desktop policies/version controls, managed self-hosted or hosted deployment."
platforms: ["linux", "macos", "windows"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: "Desktop app runs locally on your files; cloud workers and the MCP gateway are optional hosted pieces. Exact license identifier was not pinned here."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "You want a local desktop agent workspace over your own files with any of 50+ model providers and no forced model lock-in."
      evidence_ids: ["ev-001"]
    - statement: "A team needs one MCP gateway URL for org-wide skills, servers, roles, and policies across compatible clients."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "You need a purely hosted agent with no local file access or desktop install."
      evidence_ids: ["ev-001"]
    - statement: "This is not `npx openwork` (a different project, per the homepage) — use the official download/Homebrew cask."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "Local-file privacy and provider freedom, traded against BYO-key cost management and optional paid Cloud/Enterprise controls."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:opencode"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "OpenWork is a free open-source desktop app built on OpenCode that runs AI agents on local files with any model or provider."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:cursor"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are desktop AI coding agent apps; OpenWork is open source and built on OpenCode with local-file agents."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:mcp"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "OpenWork includes an org-wide MCP gateway alongside its local agent desktop app."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["local_filesystem", "model_provider_api_keys", "outbound_https"]
  trust_notes: "Desktop mode keeps files on your computer and prompts go directly to your chosen LLM provider per the homepage; still scope provider keys, review skills/MCP servers before enabling, and do not enable optional cloud workers for sensitive files."
evidence:
  - id: "ev-001"
    claim: "Official OpenWork site describes a free open-source desktop app for macOS, Windows, and Linux, built on OpenCode, with any-model support, skills, scheduled tasks, browser automation, and an MCP gateway; install via download or brew cask."
    source_url: "https://openworklabs.com"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing lists Free at $0, Team at $10 per user/month, and Enterprise custom; self-hosting free up to 5 users."
    source_url: "https://openworklabs.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official YC page lists OpenWork in the Spring 2026 batch (per triage verification, 2026-12-12)."
    source_url: "https://www.ycombinator.com/companies/openwork"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Official OpenWork GitHub repository describes the open-source OpenWork desktop app powered by OpenCode."
    source_url: "https://github.com/different-ai/openwork"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact open-source license identifier and repository location were not pinned here; verify before redistribution."
  - "OpenWork Web is described as alpha and Dispatch/live artifacts as coming soon on the homepage; treat as unshipped."
spec:
  interface: "gui"
  install_methods: ["installer", "homebrew"]
  primary_workflows: ["chat_on_local_files", "agentic_coding", "browser_automation", "scheduled_tasks", "skills_and_mcp_gateway"]
  config_files: []
  ci_integration: null
  offline_capable: null
  lsp_or_ide_support: null
---

# OpenWork

## Overview
OpenWork is a free open-source desktop app for macOS, Windows, and Linux (built on OpenCode) for doing work with AI agents on your own files: chat on files, use skills and Anthropic-compatible plugins, schedule tasks, and automate a browser, across Claude, GPT, Gemini, Mistral, and 50+ providers with bring-your-own keys. OpenWork Connect adds one MCP gateway URL for org-wide skills, servers, roles, and policies; OpenWork Cloud/Web and central management are optional team pieces. Desktop mode keeps files on your computer, with prompts going directly to your chosen provider.

## When to use
- You want a local desktop agent workspace over your own files with any of 50+ model providers and no forced model lock-in.
- A team needs one MCP gateway URL for org-wide skills, servers, roles, and policies across compatible clients.

## When to avoid
- You need a purely hosted agent with no local file access or desktop install.
- This is not `npx openwork` (a different project, per the homepage) — use the official download/Homebrew cask.

## Installation and setup
Download the desktop app from the official site, or install the Homebrew cask on macOS:

```bash
brew install --cask openwork
```

## Configuration and usage
Open the app on your files, add your model provider key inside the app, and chat/assign tasks to the agent; plugins, skills, and MCP servers extend what it can do. For teams, route clients through the OpenWork Connect MCP gateway (one URL) and enforce desktop policies on Enterprise instead of per-machine setup.

## Limitations and trade-offs
- Bring-your-own-keys means model spend is yours to route; the homepage positions cost control as a user responsibility.
- Web/alpha and coming-soon items (Dispatch, live artifacts) should not be planned as shipped features.

## Security and trust
- Desktop mode keeps files on your computer and prompts go directly to your chosen LLM provider per the homepage; still scope provider keys, review skills/MCP servers before enabling, and do not enable optional cloud workers for sensitive files.
- Enterprise adds SCIM, desktop policies/version controls, and managed deployment per pricing.

## Version notes
- Recorded as `unversioned`: no pinned stable desktop version was verified during this pass; check the official download/changelog before fleet rollout.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Open-source desktop app on OpenCode; any model; MCP gateway; brew cask | openworklabs.com | 2026-12-12 |
| `ev-002` | Free $0, Team $10/user/month, Enterprise custom; self-host free ≤5 users | openworklabs.com/pricing | 2026-12-12 |
| `ev-003` | YC Spring 2026 listing | ycombinator.com/companies/openwork | 2026-12-12 |

**Unknowns:** Exact open-source license identifier and repository location were not pinned here. OpenWork Web is described as alpha and Dispatch/live artifacts as coming soon; treat as unshipped.
