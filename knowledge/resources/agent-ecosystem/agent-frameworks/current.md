---
schema_version: 2.0.0
id: tech:current
record_revision: 2
kind: developer_tool
name: Current
aliases:
  - joincurrent
  - Current by Undefined Software
summary: Desktop and iPhone app for running many coding agents in parallel on your own subscriptions, locally or on fresh cloud machines, with sessions, routines, and in-session apps.
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags:
  - desktop
  - coding-agent
  - multi-agent
  - free-tier
  - managed-saas
  - y-combinator
maintainer:
  name: Undefined Software
  type: company
  url: https://undefinedinc.io
links:
  official_site: https://joincurrent.io
  documentation: null
  repository: null
  changelog: https://joincurrent.io/changelog
  pricing: https://joincurrent.io/pricing
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids:
    - ev-001
pricing:
  model: freemium
  summary: Free desktop app including teams; optional Cloud machines from $20/month credit, then $0.40/machine-hour and models at list price.
  status: verified
  evidence_ids:
    - ev-002
  tiers:
    - name: Free
      price_usd_month: 0
      summary: $0 for everyone including teams; free bots on your own machine, desktop and iPhone apps, unlimited sessions and agents.
    - name: Cloud Lite
      price_usd_month: 20
      summary: $20/month returned as usage credit; past credit $0.40 per cloud machine hour, models at list price.
    - name: Cloud Pro
      price_usd_month: 100
      summary: $100/month returned as usage credit for cloud machines and models.
    - name: Cloud Max
      price_usd_month: 200
      summary: $200/month returned as usage credit for cloud machines and models.
platforms:
  - macos
  - windows
  - linux
  - ios
languages:
  - TypeScript
software_status:
  state: active
  replaced_by: null
  note: Desktop app plus hosted cloud workspaces; no pinned service version is recorded here.
verification:
  status: partially_verified
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: You run Claude Code, Codex, Cursor, or similar agents in parallel sessions and need one control surface for them.
      evidence_ids:
        - ev-001
        - ev-002
    - statement: You want agents on your own subscriptions locally, with optional fresh cloud machines billed as usage credit.
      evidence_ids:
        - ev-002
  avoid_when:
    - statement: You need a headless API or library to embed agent orchestration in your own product.
      evidence_ids:
        - ev-001
    - statement: You need fully offline agent runs with no Current relay or cloud workspace component.
      evidence_ids:
        - ev-002
  tradeoffs:
    - statement: Many parallel agent sessions with phone approval, traded against a proprietary desktop app and cloud-machine usage billing.
      evidence_ids:
        - ev-001
        - ev-002
relationships:
  - target_id: tech:agent-relay
    relation: works_with
    status: unknown
    evidence_ids:
      - ev-004
  - target_id: tech:agentmail
    relation: works_with
    status: unknown
    evidence_ids:
      - ev-005
  - target_id: tech:agentweb
    relation: works_with
    status: unknown
    evidence_ids:
      - ev-006
  - target_id: tech:antinuous
    relation: works_with
    status: unknown
    evidence_ids:
      - ev-007
security:
  execution_model: mixed
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
    - agent_subscriptions
    - github_oauth
    - outbound_network
  trust_notes: 'Agents run with your subscriptions and machine access: scope sessions, review proof/review output before merging, and cap monthly Cloud spending with the owner limit.'
evidence:
  - id: ev-001
    claim: Official Current site describes AI teammates for running hundreds of agents, with desktop downloads for macOS, Windows, and Linux.
    source_url: https://joincurrent.io
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-002
    claim: Official pricing lists Free at $0, Cloud Lite $20, Pro $100, and Max $200 per month returned as usage credit, then $0.40 per cloud machine hour.
    source_url: https://joincurrent.io/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-003
    claim: YC directory lists Current (joincurrent.io) as a Spring 2026 company.
    source_url: https://www.ycombinator.com/companies/current
    source_tier: tier4_community_unverified
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: relationship works_with tech:agent-relay for tech:current: co-members of collection yc-agent-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-startups).'
    source_url: https://toolchain.run/collections#yc-agent-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-13'
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:agentmail for tech:current: co-members of collection yc-agent-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-startups).'
    source_url: https://toolchain.run/collections#yc-agent-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-13'
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:agentweb for tech:current: co-members of collection yc-agent-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-startups).'
    source_url: https://toolchain.run/collections#yc-agent-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-13'
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:antinuous for tech:current: co-members of collection yc-agent-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-startups).'
    source_url: https://toolchain.run/collections#yc-agent-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-13'
  - id: ev-008
    claim: 'Staging draft evidence: registry draft applied to tech:current: license.spdx (source: https://joincurrent.io/pricing).'
    source_url: https://joincurrent.io/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - Desktop app licence terms, Linux/Windows download details, and per-model list prices past Cloud credit were not pinned here.
spec:
  interface: gui
  install_methods:
    - desktop app download
    - iPhone app
  primary_workflows:
    - parallel agent sessions
    - routines and check-ins
    - cloud agent machines
    - phone approval of agent work
  config_files: []
  ci_integration: false
  offline_capable: false
  lsp_or_ide_support: false
---

# Current

## Overview
Current by Undefined Software is a desktop and iPhone app for running many coding agents at once. Agents such as Claude Code, Codex, and Cursor run in sessions on your own subscriptions and machines, or on fresh Current cloud machines, and ask each other in-session. Sessions support routines, check-ins, saved views, in-session apps, and proof-and-review before work lands.

## When to use
- You run several coding agents in parallel and need one place to start sessions, review proof, and approve from your phone.
- You want free local bots and team workspaces, paying only when you add cloud machines.

## When to avoid
- You need an embeddable agent library or headless API rather than a desktop control app.
- You require fully offline operation with no relay or hosted workspace.

## Installation and setup
Download the desktop app for macOS, Windows, or Linux from joincurrent.io, sign in with Google or GitHub, and connect your agent subscriptions:

```bash
# Download Current for your platform from https://joincurrent.io/download
# macOS Apple Silicon build is linked from the homepage.
```

## Configuration and usage
Create a session, pick an agent and model, and let it work in its own workspace; routines and check-ins can run without you, and cloud machines stop at your monthly spending cap:

```bash
# In Current: create a session -> choose agent/model -> review proof -> merge
# Cloud usage is capped by the workspace owner's monthly spending limit.
```

## Limitations and trade-offs
- Cloud machine time past credit is $0.40/hour plus models at list price, so long-running cloud sessions add up.
- The app is proprietary; session, routine, and workspace semantics are Current-specific.

## Security and trust
- Agents run with your subscriptions and repo access: treat session output as untrusted until reviewed.
- Use the owner spending limit to cap Cloud charges; the iPhone relay is described as end-to-end encrypted by Current.

## Version notes
- Recorded as `unversioned` with `latest_stable: null`: the desktop app and hosted workspaces roll continuously.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Desktop app for running many agents, macOS/Windows/Linux downloads | joincurrent.io | 2026-12-12 |
| `ev-002` | Free $0; Cloud $20/$100/$200 credit, then $0.40/machine-hour | joincurrent.io/pricing | 2026-12-12 |
| `ev-003` | YC Spring 2026 company page | ycombinator.com/companies/current | 2026-12-12 |

**Unknowns:** Desktop licence terms and per-model list prices past Cloud credit were not pinned here; check joincurrent.io/pricing before budgeting.
