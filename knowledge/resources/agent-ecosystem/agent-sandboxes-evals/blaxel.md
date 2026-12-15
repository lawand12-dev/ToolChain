---
schema_version: "2.0.0"
id: tech:blaxel
record_revision: 2
kind: cloud_service
name: Blaxel
aliases: []
summary: Cloud infrastructure for autonomous agents providing isolated microVM sandboxes with fast resume, persistent storage, and programmable networking.
primary_category: agent-ecosystem
subcategory: agent-sandboxes-evals
tags:
- sandbox
- managed-saas
- api-first
- python
- typescript
maintainer:
  name: Blaxel
  type: company
  url: https://blaxel.ai
external_ids: {}
links:
  official_site: https://blaxel.ai
  documentation: https://blaxel.ai/platform/sandboxes
  repository: https://github.com/blaxel-ai/sdk-typescript
  changelog: null
  pricing: https://blaxel.ai/pricing
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids:
  - ev-001
pricing:
  model: "usage_based"
  summary: "Pay-as-you-go pricing for active compute ($0 on standby); page states up to $200 in free credits and tier minimum top-ups including Tier 1 $20/month and Tier 2 $50/month."
  status: verified
  tiers:
    - name: Pay as-you-go
      price_usd_month: null
      summary: Usage-based pricing; $0.00+ usage. Up to $200 in free credits, access to all Blaxel products, tier-based limits up to 100,000+ sandboxes, full observability, and community support on Discord.
    - name: Custom
      price_usd_month: null
      summary: Custom/contact-sales pricing for dedicated and custom deployments; includes all Pay-as-you-go features, up to 256 GB RAM per sandbox or job, private network connectivity, bring your own compute, custom SLAs, and custom hardware options.
    - name: Tier 0
      price_usd_month: null
      summary: Free minimum top-up required; sandbox limit of 10.
    - name: Tier 1
      price_usd_month: null
      summary: $20/month minimum top-up required; sandbox limit of 50.
    - name: Tier 2
      price_usd_month: null
      summary: $50/month minimum top-up required; sandbox limit of 200.
    - name: Tier 9
      price_usd_month: null
      summary: Contact us for minimum top-up; sandbox limit of 100,000+.
platforms:
- cloud
languages:
- Python
- TypeScript
software_status:
  state: active
  replaced_by: null
  note: Hosted agent infrastructure with microVM sandboxes; exact pricing tiers and limits were not pinned here.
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
  - statement: Your agents need isolated persistent microVMs that suspend when idle and resume quickly with state intact.
    evidence_ids:
    - ev-002
  - statement: You need sandbox storage, batch jobs, or hosted MCP workloads under one agent-infrastructure platform.
    evidence_ids:
    - ev-001
  avoid_when:
  - statement: Sandboxes must run only on infrastructure you operate; Blaxel sandboxes are a hosted cloud service.
    evidence_ids:
    - ev-001
  - statement: Your workload is a short stateless code snippet run where microVM persistence and resume features add no value.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Pricing, quotas, and region availability are vendor-controlled and were not pinned here.
    evidence_ids:
    - ev-001
relationships:
- target_id: tech:e2b
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both provide cloud sandboxes for agent code; Blaxel emphasizes persistent resumable microVMs, E2B emphasizes code-interpreter sandboxes.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: "tech:daytona"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both provide cloud sandboxes for agent code; Blaxel emphasises resumable microVM sandboxes, Daytona focuses on full development environments."
  status: "conditional"
  evidence_ids:
  - ev-002
- target_id: "tech:namespace"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both run agent workloads in cloud machines; Blaxel gives sandbox microVMs, Namespace gives full-VM Devboxes for builds and coding agents."
  status: "conditional"
  evidence_ids:
  - ev-002
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - blaxel_api_key
  - outbound_https
  trust_notes: Never place long-lived production secrets in agent sandboxes; scope API keys, control egress rules, and wipe stateful environments on teardown.
evidence:
- id: ev-001
  claim: Official Blaxel site describes infrastructure for autonomous agents with microVM sandboxes, shared memory, and programmable networking.
  source_url: https://blaxel.ai
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Blaxel sandbox pages describe one microVM per agent or job that boots quickly and resumes with memory state intact.
  source_url: https://blaxel.ai/platform/sandboxes
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Pay-as-you-go pricing for active compute ($0 on standby); page states up to $200 in free credits and tier minimum top-ups including Tier 1 $20/month and Tier 2 $50/month. (accessed 2026-12-12)."
  source_url: https://blaxel.ai/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- Exact pricing, free credits, sandbox quotas, and region list were not pinned here.
- Corporate changes announced on the Blaxel site and their product impact were not pinned here.
spec:
  service_model: paas
  self_hostable: false
  api_styles:
  - rest_http
  - sdk
  auth_methods:
  - api_key
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: null
---

# Blaxel

## Overview
Blaxel is cloud infrastructure for autonomous agents built around isolated microVM sandboxes. Each agent, app, or job gets its own microVM that boots quickly, auto-suspends when idle, and resumes with state intact, alongside persistent storage, batch jobs, and programmable networking.

## When to use
- Your agents need isolated persistent microVMs that suspend when idle and resume quickly with state intact.
- You need sandbox storage, batch jobs, or hosted MCP workloads under one agent-infrastructure platform.

## When to avoid
- Sandboxes must run only on infrastructure you operate; Blaxel sandboxes are a hosted cloud service.
- Your workload is a short stateless code snippet run where microVM persistence and resume features add no value.

## Installation and setup
No local server to run: create a Blaxel account, install an official SDK or CLI per the docs, and authenticate with an API key from environment config.

```bash
curl -fsSL https://blaxel.ai/install.sh | sh
```

## Configuration and usage
Create a sandbox workload through the SDK or API, run your agent code inside the microVM, and choose suspend, resume, or destroy semantics explicitly:

```text
BLAXEL_API_KEY is set in the environment; sandbox state persists until you destroy it
```

## Limitations and trade-offs
- Vendor-hosted platform: pricing, quotas, and regions were not pinned here, and self-hosting the microVM platform is not claimed.

## Security and trust
- Never place long-lived production secrets in agent sandboxes; scope API keys, control egress rules, and wipe stateful environments on teardown.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Blaxel site describes infrastructure for autonomous agents with micro | Official primary source | 2026-12-11 |
| `ev-002` | Official Blaxel sandbox pages describe one microVM per agent or job that boots | Official docs/site | 2026-12-11 |

**Unknowns:** Exact pricing, free credits, sandbox quotas, and region list were not pinned here.
