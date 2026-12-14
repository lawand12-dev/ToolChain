---
schema_version: "2.0.0"
id: "tech:dedalus-labs"
record_revision: 1
kind: "cloud_service"
name: "Dedalus Labs"
aliases: ["Dedalus Machines", "dedaluslabs.ai"]
summary: "Persistent cloud computers for AI agents: isolated Linux VMs with fast boot, persistent storage, and scale-to-zero sleep for long-running agent work."
primary_category: "agent-ecosystem"
subcategory: "agent-sandboxes-evals"
tags: ["managed-saas", "api-first", "sandbox", "mcp", "y-combinator"]
maintainer:
  name: "Dedalus Labs"
  type: "company"
  url: "https://www.dedaluslabs.ai"
links:
  official_site: "https://www.dedaluslabs.ai"
  documentation: https://docs.dedaluslabs.ai/
  repository: null
  changelog: null
  pricing: "https://www.dedaluslabs.ai/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Usage-based per-second billing for awake CPU/memory with free sleep is described officially; current rates are not pinned in this entry."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Hobby
      price_usd_month: 0
      summary: $0/month; try Machines on a one-time $20 credit. CPU and memory are billed per second while active; up to 4 vCPU, 16 GiB RAM, 10 GiB storage, and 5 machines.
    - name: Pro
      price_usd_month: 20
      summary: $20/month, including $20 of compute credits each month. CPU and memory are billed per second while active; up to 8 vCPU, 32 GiB RAM, 20 GiB storage, and 20 machines.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; fleet-level infrastructure for teams. CPU, RAM, and storage limits are custom, with unlimited machines.
platforms: ["cloud", "linux", "browser"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted persistent-computer platform rolls continuously; no pinned service version is recorded here."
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
    - statement: "Agents need an isolated persistent computer where they can run software, keep files/state, and resume work across sessions."
      evidence_ids: ["ev-001", "ev-003"]
    - statement: "You want VM-level isolation with scale-to-zero/sleep instead of ephemeral containers that lose state between runs."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "Short-lived stateless code execution is enough and a cheaper ephemeral sandbox or container platform fits better."
      evidence_ids: ["ev-001"]
    - statement: "You must inspect current per-second rates, limits, and regions before committing budget and they are not verified here."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Persistent machines simplify long-running agents, traded against usage-based awake-time billing and a young hosted platform."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:e2b"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both give agents isolated execution; Dedalus emphasizes persistent computers with retained state, E2B emphasizes ephemeral code-interpreter sandboxes."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["dedalus_api_key", "outbound_https"]
  trust_notes: "Treat machine contents as agent-accessible: scope API keys, avoid long-lived production secrets inside machines, and export important state before deprovisioning."
evidence:
  - id: "ev-001"
    claim: "Official Dedalus Labs site describes Dedalus Machines as VMs with full Linux, persistent storage, VM-level isolation, scale to zero, free sleep, and instant wake for AI agents."
    source_url: "https://www.dedaluslabs.ai"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official Dedalus pricing page exists for Dedalus Machines; specific current per-second rates and tier prices are not pinned in this entry."
    source_url: "https://www.dedaluslabs.ai/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official YC page lists Dedalus Labs in Summer 2025 (S25) as persistent computers for AI agents with isolated machines, files, and state across sessions."
    source_url: "https://www.ycombinator.com/companies/dedalus-labs"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:dedalus-labs: links.documentation (source: https://docs.dedaluslabs.ai/).'
    source_url: https://docs.dedaluslabs.ai/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:dedalus-labs: license.spdx (source: https://www.dedaluslabs.ai/pricing).'
    source_url: https://www.dedaluslabs.ai/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Current per-second CPU/memory rates, plan tiers, machine limits, regions, and SDK package details were not pinned here; verify on dedaluslabs.ai/pricing."
spec:
  service_model: "iaas"
  self_hostable: false
  api_styles: ["REST API", "developer SDKs", "MCP-connected tooling"]
  auth_methods: ["api_key"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Machine files/state are cloud-managed; export data through official APIs/tools before deprovisioning a machine."
---

# Dedalus Labs

## Overview
Dedalus Labs builds Dedalus Machines: isolated, persistent cloud computers for AI agents. Machines run full Linux with persistent storage and VM-level isolation, boot very fast, scale to zero, and sleep for free with instant wake, so an agent can keep a working environment and state across sessions.

## When to use
- Agents must run real software over time, keep files and state, and resume work later on the same machine.
- You want stronger VM-level isolation than shared containers for agent workloads.
- Work arrives in bursts and scale-to-zero sleeping avoids paying for idle machines.

## When to avoid
- Ephemeral, stateless, short-lived code execution is sufficient.
- You cannot budget usage-based awake-time billing until current rates and limits are verified on the official pricing page.

## Installation and setup
Install the Dedalus SDK for Python and follow the official docs (`docs.dedaluslabs.ai` was linked at launch):

```bash
pip install dedalus-labs
```

## Configuration and usage
Provision a persistent machine through the API/SDK, install and run your agent software inside it, and let it sleep when idle instead of tearing down its filesystem and state:

```bash
# SDK/API: create a persistent machine -> run agent work inside it -> sleep/wake as needed
# Keep credentials scoped per machine; export state you must retain outside the platform
```

## Limitations and trade-offs
- Pricing is usage-based for awake CPU/memory; this entry does not pin rates or tiers, so costs must be checked before production use.
- Persistence is the differentiator versus ephemeral sandboxes, but machine state still lives in the provider until exported.

## Security and trust
- Assume anything stored on a machine is reachable by the agent workload running there; do not place long-lived production secrets on it.
- Scope API keys per project/machine and review network egress from machines running untrusted code or prompts.
- No compliance certifications are pinned in this entry; verify current trust terms with the vendor.

## Version notes
- Recorded as `unversioned` with `latest_stable: null`: the hosted machine platform rolls continuously and no service version is pinned here.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Persistent Linux VMs, isolation, scale-to-zero, free sleep | dedaluslabs.ai | 2026-12-12 |
| `ev-002` | Official pricing page; rates not pinned in this entry | dedaluslabs.ai/pricing | 2026-12-12 |
| `ev-003` | YC Summer 2025 persistent-computers page | ycombinator.com/companies/dedalus-labs | 2026-12-12 |

**Unknowns:** Per-second rates, plan tiers, limits, regions, and SDK details were not pinned here; verify them on the official pricing/docs pages before committing budget.
