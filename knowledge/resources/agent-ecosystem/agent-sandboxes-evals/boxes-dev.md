---
schema_version: "2.0.0"
id: "tech:boxes-dev"
record_revision: 1
kind: "cloud_service"
name: "Boxes.dev"
aliases: []
summary: "Cloud devboxes for coding agents: each agent gets its own full Linux computer snapshotted from your dev environment, running your Codex/Claude Code subscription while you steer from desktop, mobile, terminal, Slack, Linear, schedules, or API."
primary_category: "agent-ecosystem"
subcategory: "agent-sandboxes-evals"
tags: ["managed-saas", "sandbox", "coding-agent", "y-combinator"]
maintainer:
  name: "Boxes.dev"
  type: "company"
  url: "https://boxes.dev"
links:
  official_site: "https://boxes.dev"
  documentation: "https://boxes.dev/help"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Trial $0 (20 box-hours), Starter $19/user/mo (50 box-hours), Pro $99/user/mo (300), Max $249/user/mo (750), Teams custom; extra usage $0.40/box-hour, sleeping boxes free, billed by the second. Standard box 4 vCPU/8 GiB/100 GB."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Trial"
      price_usd_month: 0
      summary: "$0: 20 box-hours included, template box + 3 awake devboxes, unlimited sleeping devboxes, up to 2 projects."
    - name: "Starter"
      price_usd_month: 19
      summary: "$19/user/month: 50 box-hours included, template + 5 awake devboxes, up to 5 projects, extra $0.40/box-hour."
    - name: "Pro"
      price_usd_month: 99
      summary: "$99/user/month: 300 box-hours included, template + 12 awake devboxes, up to 10 projects, extra $0.40/box-hour."
    - name: "Max"
      price_usd_month: 249
      summary: "$249/user/month: 750 box-hours included, template + 25 awake devboxes, extra $0.40/box-hour."
    - name: "Teams"
      price_usd_month: null
      summary: "Custom volume: seat/hour pools, SSO/SCIM/RBAC, audit logs, spend controls, dedicated resources, BYO cloud/VPC."
platforms: ["cloud", "linux", "macos", "windows"]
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
    - statement: "Multiple coding agents need parallel, isolated full computers (not worktrees) with your dev environment preinstalled, reachable after you close your laptop."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "A local worktree/terminal suffices, or you cannot move dev secrets/environment setup into a cloud template box."
      evidence_ids: ["ev-001", "ev-002"]
  tradeoffs:
    - statement: "Browser/mobile/CLI-steerable cloud computers per agent traded against box-hour metering (by size; larger boxes burn more box-hours/hour) and migrating your setup into a template snapshot."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: tech:ardent
    relation: works_with
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:cactus-compute
    relation: works_with
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:dedalus-labs
    relation: works_with
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:e2e
    relation: works_with
    status: unknown
    evidence_ids: ["ev-007"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_https"]
  trust_notes: null
evidence:
  - id: "ev-001"
    claim: "Official homepage: every agent gets its own cloud computer (devbox) with BYO Codex/Claude subscription, steered from desktop/phone/terminal and triggered from Slack/Linear/schedules/API; sleeping boxes free."
    source_url: "https://boxes.dev"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official homepage pricing: Trial $0/20 box-hours, Starter $19, Pro $99, Max $249 per user/month, Teams custom; extra usage $0.40/box-hour billed by the second."
    source_url: "https://boxes.dev"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official Y Combinator directory page (slug boxesdev) lists Boxes.dev in the Fall 2026 batch."
    source_url: "https://www.ycombinator.com/companies/boxesdev"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: relationship works_with tech:ardent for tech:boxes-dev: co-members of collection yc-agent-runtime-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:cactus-compute for tech:boxes-dev: co-members of collection yc-agent-runtime-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:dedalus-labs for tech:boxes-dev: co-members of collection yc-agent-runtime-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:e2e for tech:boxes-dev: co-members of collection yc-agent-runtime-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: registry draft applied to tech:boxes-dev: license.spdx (source: https://boxes.dev).'
    source_url: https://boxes.dev
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Proprietary service license terms were not pinned here."
  - "Documentation URL uses the official /help getting-started path linked from the homepage footer."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST API", "CLI", "desktop/mobile apps"]
  auth_methods: ["oauth2"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "Trial: 20 box-hours, template + 3 awake devboxes"
  data_portability: "Devbox is a snapshot of your setup; sleeping devboxes persist and wake with apps running"
---

# Boxes.dev

## Overview
Cloud devboxes for coding agents: each agent gets its own full Linux computer snapshotted from your dev environment, running your Codex/Claude Code subscription while you steer from desktop, mobile, terminal, Slack, Linear, schedules, or API.

## When to use
- Multiple coding agents need parallel, isolated full computers (not worktrees) with your dev environment preinstalled, reachable after you close your laptop.

## When to avoid
- A local worktree/terminal suffices, or you cannot move dev secrets/environment setup into a cloud template box.

## Installation and setup
```bash
# Start free (Google sign-in) at https://boxes.dev, or use the CLI: npm package @boxes-dev/cli
# API: POST https://api.boxes.dev/v1/threads
```

## Configuration and usage
Hand setup to your coding agent to draft/port your dev environment into a template box snapshot; then start agents from desktop/mobile/terminal, Slack (@boxes.dev), Linear assignment, schedules, or one API call. BYO Codex + Claude Code subscription/API — tokens not sold.

## Limitations and trade-offs
- Box-hours scale with machine size (e.g. 8 vCPU/16 GiB = 2 box-hours/hr); included hours are for the standard 4 vCPU/8 GiB box.
- Independent product, not affiliated with Anthropic or OpenAI.
- Browser/mobile/CLI-steerable cloud computers per agent traded against box-hour metering (by size; larger boxes burn more box-hours/hour) and migrating your setup into a template snapshot.

## Security and trust
- Personal secrets stay scoped per person in the shared team environment per official site; Teams adds SSO/SCIM/RBAC, audit logs, spend/concurrency limits, network allowlists.
- Review the setup plan of files that will be uploaded to the cloud box before approving migration.

## Version notes
- Hosted/local releases roll continuously; this entry is `unversioned` with no pinned stable version unless fetched above.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---:|:---|:---|:---:|
| `ev-001` | Official homepage: every agent gets its own cloud computer (devbox) with BYO Codex/Clau... | boxes.dev | 2026-12-12 |
| `ev-002` | Official homepage pricing: Trial $0/20 box-hours, Starter $19, Pro $99, Max $249 per us... | boxes.dev | 2026-12-12 |
| `ev-003` | Official Y Combinator directory page (slug boxesdev) lists Boxes.dev in the Fall 2026 b... | www.ycombinator.com | 2026-12-12 |

**Unknowns:** Proprietary service license terms were not pinned here. Documentation URL uses the official /help getting-started path linked from the homepage footer.
