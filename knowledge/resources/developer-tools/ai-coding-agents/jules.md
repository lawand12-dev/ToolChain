---
schema_version: 2.0.0
id: tech:jules
record_revision: 2
kind: cloud_service
name: Jules (Google)
aliases:
- Jules
- Google Jules
summary: Google's hosted autonomous coding agent that runs async tasks in cloud VMs against GitHub repos, opening pull requests for human review.
primary_category: developer-tools
subcategory: ai-coding-agents
tags:
- coding-agent
- managed-saas
- free-tier
maintainer:
  name: Google
  type: company
  url: https://jules.google.com
external_ids: {}
links:
  official_site: https://jules.google.com
  documentation: https://jules.google/docs/
  repository: null
  changelog: https://jules.google/docs/changelog/
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids:
  - ev-001
pricing:
  model: freemium
  summary: Base Jules plan plus higher task limits via Google AI Pro/Ultra subscriptions; Google plan prices not pinned here (one.google.com/ai was login-walled during verification).
  status: verified
  evidence_ids:
  - ev-002
  tiers:
  - name: Jules (base)
    price_usd_month: null
    summary: 15 tasks/day rolling, 3 concurrent tasks (official plan comparison).
  - name: Jules in Pro (Google AI Pro)
    price_usd_month: null
    summary: 100 tasks/day rolling, 15 concurrent tasks; price is the Google AI Pro subscription price, not pinned here.
  - name: Jules in Ultra (Google AI Ultra)
    price_usd_month: null
    summary: 300 tasks/day rolling, 60 concurrent tasks; price is the Google AI Ultra subscription price, not pinned here.
platforms:
- cloud
- browser
languages: []
software_status:
  state: deprecated
  replaced_by: null
  note: Official changelog (Oct 29, 2026) announces Jules wind-down Dec 31, 2026; read-only after Nov 11, 2026.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
  - statement: You want to delegate scoped GitHub tasks (fixes, docs, test additions) to a hosted agent that prepares a plan and opens a PR for review.
    evidence_ids:
    - ev-001
  - statement: You want async agent capacity without running sandboxes or VMs yourself.
    evidence_ids:
    - ev-001
  avoid_when:
  - statement: You are adopting a new long-lived coding agent; Google's changelog announces Jules wind-down on Dec 31, 2026.
    evidence_ids:
    - ev-003
  - statement: Code cannot be cloned into a vendor-hosted VM or connected via a GitHub app grant.
    evidence_ids:
    - ev-001
  tradeoffs:
  - statement: Fully hosted asynchronous sessions remove local setup, traded against task limits, Google-account plan gating, and the announced shutdown.
    evidence_ids:
    - ev-002
    - ev-003
relationships:
- target_id: tech:devin
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both are hosted autonomous coding agents opening PRs; Jules is Google's (winding down Dec 2026), Devin is Cognition's ongoing service.
  status: conditional
  evidence_ids:
  - ev-001
- target_id: "tech:windsurf"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both are hosted AI coding agents; Jules is Google's cloud agent that opens pull requests, Windsurf is a proprietary AI-first IDE with local and cloud agents."
  status: "conditional"
  evidence_ids:
  - ev-001
- target_id: "tech:cody"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both are hosted coding agents with codebase context; Jules delegates tasks in cloud environments, Cody assists inside editors through Sourcegraph clients."
  status: "conditional"
  evidence_ids:
  - ev-001
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - google_account
  - github_app_grant
  - outbound_https
  trust_notes: Jules clones connected repos into a Google VM and can push branches/PRs; scope the GitHub grant to needed repos and review every PR before merging.
evidence:
- id: ev-001
  claim: Official Jules docs describe sign-in with a Google account, connecting GitHub repos, and running autonomous tasks in a VM that clones code and edits files.
  source_url: https://jules.google/docs/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-002
  claim: Official usage-limits docs list base/Pro/Ultra plans (15/100/300 tasks per day rolling, 3/15/60 concurrent) with paid limits via Google AI Pro and Ultra subscriptions.
  source_url: https://jules.google/docs/usage-limits/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-003
  claim: Official changelog entry dated Oct 29, 2026 announces Jules will wind down on Dec 31, 2026, turning read-only after Nov 11, 2026, with data export via Jules Tools.
  source_url: https://jules.google/docs/changelog/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- Google AI Pro/Ultra subscription prices were not fetched (one.google.com/ai returned a sign-in wall); tier prices left null.
- Whether the Dec 31, 2026 wind-down proceeds as announced was not re-confirmed beyond the official changelog entry.
spec:
  service_model: saas_api
  self_hostable: false
  api_styles:
  - rest_http
  auth_methods:
  - oauth2
  - api_key
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: 15 tasks/day rolling and 3 concurrent tasks on the base plan, per official plan comparison.
  data_portability: Official changelog describes exporting settings, env vars, scheduled tasks, memories, and session diffs via Jules Tools before shutdown.
---

# Jules (Google)

## Overview
Jules is Google's hosted asynchronous coding agent. You connect GitHub repositories, describe a task, review Jules's plan, and Jules works in a cloud VM (cloning code, installing dependencies, editing files, running tests) and opens a pull request. Google's official changelog announces Jules will wind down on December 31, 2026, so this record documents a retiring product, not a recommended new adoption.

## When to use
- Delegating scoped tasks (bug fixes, documentation, tests, dependency bumps) to a hosted agent that prepares a plan for approval first.
- Existing users finishing in-flight work and exporting Jules data before the announced shutdown.

## When to avoid
- New long-term adoption: the official changelog announces wind-down on Dec 31, 2026 with read-only mode after Nov 11, 2026.
- Repositories that cannot be connected to a vendor-hosted VM via a GitHub app grant.

## Installation and setup
No local install for the hosted service: sign in with a Google account at https://jules.google.com, accept the privacy notice, then connect selected GitHub repositories.

```bash
# Jules Tools CLI (for data export before shutdown, per official changelog)
npm install -g @google/jules
jules login
```

## Configuration and usage
Pick a connected repo and branch, write a specific prompt (optionally add environment setup scripts), choose "Give me a plan", approve the plan, and review the resulting diff/PR. Jules also reads a repo-root `AGENTS.md` for project conventions.

## Limitations and trade-offs
- Announced shutdown Dec 31, 2026; export configuration and session history with Jules Tools before read-only mode.
- Paid throughput is gated behind Google AI Pro/Ultra subscriptions for individual Google accounts; plan prices were not pinned here.
- Task limits (daily/concurrent) vary by plan and are enforced on a rolling 24-hour window.

## Security and trust
- Jules runs in a Google-hosted VM with the GitHub access you grant; scope repository access narrowly.
- Environment variables enabled for a task are visible to that task; keep the export folder (which contains env values) private and out of repositories.
- Review every plan and PR before merging; never merge unreviewed agent output.

## Version notes
Recorded as `unversioned` with no pinned `latest_stable`: Jules is a hosted service, and its changelog's latest entry announces the wind-down rather than a new release train.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Google sign-in, GitHub connection, autonomous VM tasks | jules.google/docs | 2026-12-12 |
| `ev-002` | Base/Pro/Ultra task limits via Google AI plans | jules.google/docs/usage-limits | 2026-12-12 |
| `ev-003` | Wind-down Dec 31, 2026; read-only after Nov 11, 2026 | jules.google/docs/changelog | 2026-12-12 |

**Unknowns:** Google AI Pro/Ultra prices not fetched (login wall); wind-down completion not re-confirmed beyond the changelog entry.
