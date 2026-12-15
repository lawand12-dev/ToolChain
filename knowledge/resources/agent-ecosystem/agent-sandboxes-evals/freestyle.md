---
schema_version: "2.0.0"
id: tech:freestyle
record_revision: 2
kind: cloud_service
name: Freestyle
aliases: [Freestyle Computer, freestyle.sh]
summary: "Cloud computer service that runs full Linux VMs for AI agents with instant startup, live cloning, pause and resume, and network controls."
primary_category: agent-ecosystem
subcategory: agent-sandboxes-evals
tags: [managed-saas, sandbox, coding-agent, api-first, containers]
maintainer:
  name: Freestyle
  type: company
  url: https://freestyle.sh
external_ids: {}
links:
  official_site: https://freestyle.sh
  documentation: https://freestyle.sh/docs
  repository: null
  changelog: null
  pricing: https://freestyle.sh/pricing
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Free, Hobby and Pro VM plans share monthly compute allowances (Free has 10 concurrent VMs and 50 GB/mo transfer; paid plans include 500 GB), with overages billed and Freestyle Metal $20k/year, per official pricing page."
  status: verified
  tiers:
    - name: Free
      price_usd_month: 0
      summary: $0 forever; up to 10 concurrent VMs and 10 saved VMs; allowances are hard stops on Free (no paid overage); 50 GB data transfer included
    - name: Hobby
      price_usd_month: 50
      summary: $50/month + usage over $50/month; up to 40 concurrent VMs and 200 saved VMs; for growing projects that need more power
    - name: Pro
      price_usd_month: 500
      summary: $500/month + usage over $500/month; up to 400 concurrent VMs and 4,000 saved VMs; for teams and production applications
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing, contact sales; all Pro features plus critical security, performance, and platform SLAs
    - name: Freestyle Metal
      price_usd_month: null
      summary: Separate Metal product banner-advertised on the pricing page at $20k/year for up to 100k concurrent sandboxes; not a standard plan tier and no monthly price published
platforms: [cloud, linux]
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Hosted Freestyle VM service at freestyle.sh; exact pricing, regional availability, and limits were not pinned here."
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
  - statement: Your agents need a persistent full Linux VM instead of an ephemeral snippet sandbox, for tasks running hours to weeks.
    evidence_ids: ["ev-002"]
  - statement: You want to clone, pause, and resume a running VM with its state intact, or run Docker inside the agent sandbox.
    evidence_ids: ["ev-001"]
  avoid_when:
  - statement: You only execute short untrusted snippets, where a lightweight microVM sandbox service fits better.
    evidence_ids: ["ev-002"]
  - statement: Workloads must run on infrastructure you operate; Freestyle VMs are vendor-hosted.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Full VMs with cloning and pause give agents a real persistent computer, at the cost of vendor-hosted compute pricing and limits not pinned here.
    evidence_ids: ["ev-001"]
relationships:
- target_id: tech:e2b
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both run agent code in the cloud; Freestyle gives persistent full Linux VMs for long tasks, E2B gives microVM sandboxes for code execution.
  status: conditional
  evidence_ids: ["ev-001"]
- target_id: tech:namespace
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both give agents cloud machines; Freestyle centres clonable/pausable Linux VMs for agents, Namespace centres full-VM Devboxes for builds and coding agents.
  status: conditional
  evidence_ids: ["ev-001"]
- target_id: "tech:daytona"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both provide managed cloud computers and sandboxes for AI agents, Freestyle with full Linux VMs and Daytona with agent development environments."
  status: "verified"
  evidence_ids: ["ev-001"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [freestyle_account, outbound_https]
  trust_notes: "Agents execute code inside vendor VMs; use per-VM network rules (default-deny where offered), keep secrets scoped per VM, and export work before teardown."
evidence:
- id: ev-001
  claim: Official Freestyle site describes full Linux VMs for AI agents with instant startup, live cloning, pause and resume, and long-running tasks.
  source_url: https://freestyle.sh
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Freestyle documentation describes VMs, network controls, live previews, and running tools such as Docker and coding agents inside a sandbox VM.
  source_url: https://freestyle.sh/docs
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Free, Hobby and Pro VM plans share monthly compute allowances (Free has 10 concurrent VMs and 50 GB/mo transfer; paid plans include 500 GB), with overages billed and Freestyle Metal $20k/year, per official pricing page.…"
  source_url: https://freestyle.sh/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- Exact latest stable version was not pinned during this verification; check the official package or repository releases.
- Additional plan, pricing, and limit details were not pinned here.
spec:
  service_model: iaas
  self_hostable: false
  api_styles: [rest_http, sdk, cli]
  auth_methods: [api_key, oauth2]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: null
---

# Freestyle

## Overview
Freestyle is a cloud computer service that runs full Linux virtual machines for AI agents. Freestyle states VMs start almost instantly, can be cloned live with memory included, paused and resumed with state intact, and are built for complex tasks that run for hours, days, or weeks. Network controls, live previews, and running Docker or coding agents inside the VM are documented features.

This record pins the hosted Freestyle service at freestyle.sh, confirmed on the official site during this verification. Ephemeral microVM code-execution sandboxes such as E2B are a different shape: short snippets versus a persistent computer.

## When to use
- Your agents need a persistent full Linux VM instead of an ephemeral snippet sandbox, for tasks running hours to weeks.
- You want to clone, pause, and resume a running VM with its state intact, or run Docker inside the agent sandbox.

## When to avoid
- You only execute short untrusted snippets, where a lightweight microVM sandbox service fits better.
- Workloads must run on infrastructure you operate; Freestyle VMs are vendor-hosted.

## Installation and setup
Start from the official quickstart: create an account, then provision a VM through the dashboard, CLI, or SDK per the docs:

```bash
# follow the Freestyle quickstart at https://freestyle.sh/docs/quickstart to provision a VM
```

## Configuration and usage
Provision a VM sized for the task, apply network rules before the agent connects anywhere, and pause or clone the VM as the workflow requires:

```text
# provision VM, apply network controls, then run the agent inside the VM per official docs
```

## Limitations and trade-offs
- Vendor-hosted compute: pricing, limits, and regions were not pinned here, and self-hosting is not claimed.
- Full persistent VMs cost more than ephemeral snippet sandboxes sized for single executions.

## Security and trust
- Agents execute code inside vendor VMs; use per-VM network rules (default-deny where offered), keep secrets scoped per VM, and export work before teardown.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Freestyle site describes full Linux VMs for AI agents with i | Official primary source | 2026-12-11 |
| `ev-002` | Official Freestyle documentation describes VMs, network controls, l | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
