---
schema_version: "2.0.0"
id: "tech:simulithic"
record_revision: 1
kind: "cloud_service"
name: "Simulithic"
aliases: []
summary: "End-to-end testing that maps every user flow of your app with one command and verifies each PR/production journey with AI users across browsers, devices, and network conditions \u2014 no hand-written tests."
primary_category: "agent-ecosystem"
subcategory: "agent-sandboxes-evals"
tags: ["managed-saas", "e2e-testing", "testing", "y-combinator"]
maintainer:
  name: "Simulithic"
  type: "company"
  url: "https://www.simulithic.com"
links:
  official_site: "https://www.simulithic.com"
  documentation: "https://www.simulithic.com/docs"
  repository: null
  changelog: null
  pricing: "https://www.simulithic.com/pricing"
  security_advisories: null
license:
  spdx: null
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "unknown"
  summary: "Starter/Team/Enterprise plans are sold via 'Talk to us' with session/PR-check allowances (e.g. Team 8,000 sessions/month); no dollar prices were published on fetched pages."
  status: "unknown"
  evidence_ids: ["ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: null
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
    - statement: "You ship web/phone flows fast and want every PR verified on real browsers/devices/networks without writing or maintaining Playwright scripts."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You need deterministic scripted tests with exact assertions in-repo, or cannot let an exploring agent run against your app/environments."
      evidence_ids: ["ev-001", "ev-002"]
  tradeoffs:
    - statement: "Self-writing, self-maintaining flow coverage traded against AI-agent exploration behaviour and custom (unpublished) plan pricing."
      evidence_ids: ["ev-001", "ev-002"]
relationships: []
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_https"]
  trust_notes: null
evidence:
  - id: "ev-001"
    claim: "Official site: `simulithic map` explores and maps every user flow; flows verified on macOS/Windows/iPhone/Android in isolated VMs, locally, in CI, and in production."
    source_url: "https://www.simulithic.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing page lists Starter/Team/Enterprise allowances (PR checks, monitored journeys, sessions/month, replay retention) via 'Talk to us', with no published dollar prices."
    source_url: "https://www.simulithic.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official Y Combinator directory page lists Simulithic in the Fall 2026 batch."
    source_url: "https://www.ycombinator.com/companies/simulithic"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
unknowns:
  - "Dollar prices for Starter/Team/Enterprise were not published on fetched pages."
  - "Proprietary service license terms were not pinned here."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["CLI", "REST API"]
  auth_methods: ["api_key"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Flows are re-mapped automatically; replays kept 7-90 days by plan"
---

# Simulithic

## Overview
End-to-end testing that maps every user flow of your app with one command and verifies each PR/production journey with AI users across browsers, devices, and network conditions — no hand-written tests.

## When to use
- You ship web/phone flows fast and want every PR verified on real browsers/devices/networks without writing or maintaining Playwright scripts.

## When to avoid
- You need deterministic scripted tests with exact assertions in-repo, or cannot let an exploring agent run against your app/environments.

## Installation and setup
```bash
simulithic map https://your-app.example
simulithic qa
```

## Configuration and usage
Run `simulithic qa` locally or from Claude Code/Codex before a PR, as the E2E step in CI/CD (comments on the PR), or continuously in production with Slack alerts. Each flow runs in an isolated VM per browser/device/network.

## Limitations and trade-offs
- Phone sessions count 3x against session allowances.
- Plan allowances (PR checks, monitored journeys, replay retention) vary by tier; prices are quote-based.
- Self-writing, self-maintaining flow coverage traded against AI-agent exploration behaviour and custom (unpublished) plan pricing.

## Security and trust
- The service explores your app as AI users in isolated VMs; review what credentials/test accounts it may use before pointing it at production-like environments.

## Version notes
- Hosted/local releases roll continuously; this entry is `unversioned` with no pinned stable version unless fetched above.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---:|:---|:---|:---:|
| `ev-001` | Official site: `simulithic map` explores and maps every user flow; flows verified on ma... | www.simulithic.com | 2026-12-12 |
| `ev-002` | Official pricing page lists Starter/Team/Enterprise allowances (PR checks, monitored jo... | www.simulithic.com | 2026-12-12 |
| `ev-003` | Official Y Combinator directory page lists Simulithic in the Fall 2026 batch. | www.ycombinator.com | 2026-12-12 |

**Unknowns:** Dollar prices for Starter/Team/Enterprise were not published on fetched pages. Proprietary service license terms were not pinned here.
