---
schema_version: "2.0.0"
id: tech:devin
record_revision: 3
kind: cloud_service
name: Devin (Cognition)
aliases: [Devin]
summary: "Cognition's hosted autonomous AI software engineer that takes coding tasks and works in cloud sessions to plan, edit, test, and report on code changes."
primary_category: developer-tools
subcategory: ai-coding-agents
tags: [managed-saas, coding-agent, api-first, llm]
maintainer:
  name: Cognition
  type: company
  url: https://cognition.com
external_ids: {}
links:
  official_site: https://devin.ai
  documentation: https://docs.devin.ai
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Free, Pro, Max, Teams and Enterprise plans available; Teams is flat $80/month for up to 100 members and Max is $200/month in comparison table, per official Devin pricing page."
  status: verified
  tiers:
    - name: Teams
      price_usd_month: 80
      summary: Flat $80/month for up to 100 members, with no per-seat price; subscription goes to shared on-demand credits.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; contact sales. Unlimited seats and built to scale across your organization.
    - name: Free
      price_usd_month: 0
      summary: $0/month; light usage quota, limited model availability, unlimited inline edits and Tab completions.
    - name: Pro
      price_usd_month: 20
      summary: $20/month; increased usage quotas and 2 concurrent sessions in Free mode.
    - name: Max
      price_usd_month: 200
      summary: $200/month; significantly higher quotas and 4 concurrent sessions in Free mode.
platforms: [cloud]
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Hosted Devin service from Cognition; exact pricing, session limits, and plan terms were not pinned here."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
  - statement: You want to delegate a defined coding task to a hosted autonomous agent that works in its own cloud sessions and reports back.
    evidence_ids: ["ev-002"]
  - statement: You need coding-agent capacity without operating agent runtime, sandbox, or machine infrastructure yourself.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: Code or credentials cannot leave your infrastructure for a vendor-hosted autonomous agent.
    evidence_ids: ["ev-002"]
  - statement: You need a local terminal coding agent you run and inspect step by step on your own machine.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Delegated hosted sessions remove agent operations, at the cost of vendor control over execution environment, pricing, and limits not pinned here.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:codex
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both are coding agents; Devin centres hosted autonomous cloud sessions, Muse centres a local terminal agent you run yourself.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: tech:opencode
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both are coding agents; Devin is a hosted autonomous service, OpenCode is a self-run open-source coding agent harness.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "tech:claude-code"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both are AI coding agents that edit and test code autonomously, Devin in hosted cloud sessions and Claude Code locally in the terminal."
  status: "conditional"
  evidence_ids: ["ev-002"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [devin_account_or_api_key, git_repository_access, outbound_https]
  trust_notes: "The hosted agent acts with the repository access you grant it; scope connections narrowly, review changes before merging, and never rely on unreviewed autonomous commits."
evidence:
- id: ev-001
  claim: Official Devin site presents Devin as an autonomous AI software engineer from Cognition for coding tasks.
  source_url: https://devin.ai
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Devin documentation describes delegating tasks to Devin sessions and integrating Devin through its hosted interfaces.
  source_url: https://docs.devin.ai
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Free, Pro, Max, Teams and Enterprise plans available; Teams is flat $80/month for up to 100 members and Max is $200/month in comparison table, per official Devin pricing page. (accessed 2026-12-12)."
  source_url: https://devin.ai/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- Exact latest stable version was not pinned during this verification; check the official package or repository releases.
- Additional plan, pricing, session limit, and data-retention details were not pinned here.
spec:
  service_model: saas_api
  self_hostable: false
  api_styles: [rest_http]
  auth_methods: [api_key, oauth2]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: null
---

# Devin (Cognition)

## Overview
Devin is Cognition's hosted autonomous AI software engineer. You give Devin a coding task and repository access, and Devin works in cloud sessions to plan, explore the codebase, edit code, run checks, and report back on the result for human review.

This record pins the hosted Devin service in the agent-frameworks subcategory because buyers compare it with coding-agent frameworks and harnesses. It is a managed service, not a self-hosted framework you embed in your own application.

## When to use
- You want to delegate a defined coding task to a hosted autonomous agent that works in its own cloud sessions and reports back.
- You need coding-agent capacity without operating agent runtime, sandbox, or machine infrastructure yourself.

## When to avoid
- Code or credentials cannot leave your infrastructure for a vendor-hosted autonomous agent.
- You need a local terminal coding agent you run and inspect step by step on your own machine.

## Installation and setup
No local server to run for the hosted service: connect Devin to the repositories it may work on from your Devin account, using scoped credentials held outside the repository:

```bash
Connect the target repository to Devin from the Devin account (https://devin.ai)
```

## Configuration and usage
Describe the task, grant only the repository access the task needs, and review the agent's changes and test evidence before merging anything it produces:

```text
assign a scoped task to Devin  # review its reported changes before merging
```

## Limitations and trade-offs
- Vendor-hosted execution: pricing, session limits, and data-retention terms were not pinned here, and this record does not claim a self-hosted Devin.
- Autonomous sessions trade local control for delegation; task scoping, review, and test evidence remain your responsibility.

## Security and trust
- The hosted agent acts with the repository access you grant it; scope connections narrowly, review changes before merging, and never rely on unreviewed autonomous commits.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Devin site presents Devin as an autonomous AI software engine | Official primary source | 2026-12-11 |
| `ev-002` | Official Devin documentation describes delegating tasks to Devin sessi | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
