---
schema_version: "2.0.0"
id: "tech:promptless"
record_revision: 2
kind: "cloud_service"
name: "Promptless"
aliases: ["promptless.ai"]
summary: "AI docs automation that watches product changes and drafts customer-facing documentation updates and governed agent-instruction improvements for review."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["managed-saas", "api-first", "documentation", "y-combinator"]
maintainer:
  name: "Promptless"
  type: "company"
  url: "https://promptless.ai"
links:
  official_site: "https://promptless.ai"
  documentation: "https://promptless.ai/docs/for-docs/start-here/welcome.md"
  repository: null
  changelog: null
  pricing: "https://promptless.ai/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "paid"
  summary: "Paid plans scale with normalized docs pages: Startup $500/mo up to 200 pages, Growth bundles $500-$4,000/mo by page band, Enterprise/agent-instruction plans custom."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Startup"
      price_usd_month: 500
      summary: "$500/month for up to 200 normalized pages, 14-day free trial, Slack and GitHub integrations, unlimited contributors/triggers/updates."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom pricing for unlimited pages: custom integrations, audit logs and governance, data retention controls, dedicated onboarding."
platforms: ["browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted AI docs/instruction service rolls continuously; no pinned service version is recorded here. Every plan includes a 14-day free trial."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-12"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "Product ships faster than docs are updated and you want PR/Slack/ticket-triggered doc drafts with inline citations for human review."
      evidence_ids: ["ev-001"]
    - statement: "Docs live across GitHub/GitLab, Mintlify/GitBook/ReadMe/Docusaurus, Notion, or Confluence and updates should be drafted in place as PRs."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "You need fully unattended publishing with no human review of AI-drafted customer-facing docs."
      evidence_ids: ["ev-001"]
    - statement: "A tiny static docs site can be maintained manually cheaper than a per-page subscription starting at $500/month."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Proactive drafting, screenshots, and citations reduce writer busywork, traded against per-page-band pricing and review workload."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:mintlify"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Promptless watches product changes and drafts documentation updates for review, while Mintlify hosts documentation from Git with AI assistant and writing agents."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["github/gitlab_access", "slack_and_tracker_integrations", "docs_platform_access"]
  trust_notes: "Keep humans in the publish loop, scope repo/tracker tokens to docs surfaces, and note agent-instruction trace analysis is marketed as on-your-infrastructure by default."
evidence:
  - id: "ev-001"
    claim: "Official Promptless site describes an AI teammate that watches PRs, Slack threads, and doc tickets, researches connected context, and drafts cited doc updates and screenshots for review."
    source_url: "https://promptless.ai"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing lists Startup at $500/month up to 200 pages, Growth bundles from $500-$1,000 up to $2,000-$4,000/month by band, and Enterprise custom."
    source_url: "https://promptless.ai/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official YC page lists Promptless in Winter 2025 (W25) as an AI teammate that automatically updates customer-facing docs from releases, tickets, and Slack."
    source_url: "https://www.ycombinator.com/companies/promptless"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:promptless: license.spdx (source: https://promptless.ai/pricing).'
    source_url: https://promptless.ai/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact page-normalization audits, agent-instruction plan prices (listed as contact us), and data-retention/security certifications were not pinned here."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["hosted integrations (GitHub/GitLab PRs)", "Slack/Linear/Jira triggers", "docs platform connectors"]
  auth_methods: ["account_login", "oauth_integrations"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Drafts land as PRs/edits in your docs repo/platform; agent-instruction governance artifacts are registry/version managed by Promptless."
---

# Promptless

## Overview
Promptless is a hosted AI service that keeps customer-facing docs in sync with what you ship. It listens for PRs, Slack doc threads, and doc tickets, researches your connected code and internal context, and drafts updates with inline citations and regenerated screenshots for a human to review, edit, and publish as PRs or direct deploys.

## When to use
- Docs drift after every release and your writers spend time chasing changes across code, Slack, and trackers.
- Your docs platform is GitHub/GitLab, Mintlify, GitBook, ReadMe, Docusaurus, Notion, or Confluence and you want drafts in place.
- You also want agent-instruction governance: skills, subagents, hooks, and `AGENTS.md` improved from session traces with eval gates.

## When to avoid
- Publishing must be fully unattended with no review step for customer-facing content.
- Your docs site is small and static enough that manual upkeep costs less than the entry plan.

## Installation and setup
Book a demo or start the 14-day trial, then connect your docs locations and trigger sources (GitHub/GitLab, Slack, Linear/Jira, and your docs platform):

```bash
# No package install is documented on the homepage; onboarding is via promptless.ai demo/trial
# Connect: docs repo/site + PR/Slack/ticket triggers + style guide (and Vale rules if used)
```

## Configuration and usage
Point Promptless at your style guide and content strategy, let it wake on PRs/Slack threads/tickets, then review the cited suggestion inline, edit if needed, and publish the PR or deploy to your docs provider:

```bash
# flow: Listen (PR/Slack/ticket) -> Draft with citations -> Review/edit -> Publish PR or deploy
# Screenshots auto-regenerate when UI changes (Promptless Capture on Growth and up)
```

## Limitations and trade-offs
- Pricing scales by normalized page count and agent-instruction count; Growth is sold in page bands, so page-count audits matter.
- Draft quality depends on connected context and feedback; teams still own review, accuracy, and publishing decisions.

## Security and trust
- Scope GitHub/GitLab, Slack, tracker, and docs-platform integrations to the surfaces Promptless must read or draft into.
- For agent instructions, Promptless markets trace analysis on your infrastructure (your worker stores/analyzes traces); verify data flow before connecting session traces.
- Audit logs, governance, and retention controls are Enterprise features; confirm current terms before sending internal context.

## Version notes
- Recorded as `unversioned` with `latest_stable: null`: the hosted service rolls continuously and no service version is pinned here.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | AI drafts triggered by PRs/Slack/tickets, with citations and screenshots | promptless.ai | 2026-12-12 |
| `ev-002` | Startup $500/mo to 200 pages; Growth bands to $2,000-$4,000/mo; Enterprise custom | promptless.ai/pricing | 2026-12-12 |
| `ev-003` | YC Winter 2025 company page | ycombinator.com/companies/promptless | 2026-12-12 |

**Unknowns:** Page-normalization audits, contact-us agent-instruction prices, and security certifications were not pinned here; check official pricing/docs before budgeting.
