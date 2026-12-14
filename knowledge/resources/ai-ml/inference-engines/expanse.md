---
schema_version: "2.0.0"
id: "tech:expanse"
record_revision: 1
kind: "cloud_service"
name: "Expanse"
aliases: ["Expanse Compute"]
summary: "On-prem compute-certainty platform that learns from your SLURM or Kubernetes jobs and predicts GPU, memory, CPU, and runtime needs before each job runs."
primary_category: "ai-ml"
subcategory: "inference-engines"
tags: ["gpu-inference", "kubernetes", "self-hosted", "managed-saas", "y-combinator"]
maintainer:
  name: "Expanse"
  type: "company"
  url: "https://expanse.sh"
links:
  official_site: "https://expanse.sh"
  documentation: "https://docs.expanse.sh"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "enterprise"
  summary: "On-prem HPC/AI scheduling platform sold via discovery call; no public plan prices are listed on the official site checked 2026-12-14."
  status: "unknown"
  evidence_ids: ["ev-001","ev-002","ev-009"]
  tiers:
    - name: Enterprise
      price_usd_month: null
      summary: Contact sales via discovery call; price genuinely not listed on official pages checked, so null.
platforms: ["linux", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Deployed inside the customer's network (on-prem or own cloud) alongside SLURM or Kubernetes; models train on local job history."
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
    - statement: "You run your own SLURM or Kubernetes GPU cluster and jobs are routinely over-requested or killed out of memory."
      evidence_ids: ["ev-001", "ev-002"]
    - statement: "You need evidence-backed memory, runtime, and failure-risk predictions before submission, with data staying on your hardware."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You run on a public cloud scheduler with no SLURM/Kubernetes cluster of your own to instrument."
      evidence_ids: ["ev-002"]
    - statement: "You need a public self-service price and signup; Expanse starts with a discovery call."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "Cluster-specific sizing models and less idle reserved capacity, traded against per-node collectors and a sales-led deployment."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: tech:ardent
    relation: works_with
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:boxes-dev
    relation: works_with
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:cactus-compute
    relation: works_with
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:dedalus-labs
    relation: works_with
    status: unknown
    evidence_ids: ["ev-007"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["scheduler_telemetry", "per_node_collector", "outbound_network"]
  trust_notes: "Models, workload data, and source stay on your hardware; only a short documented list of health/aggregate calls leaves, and air-gapped deployments send nothing."
evidence:
  - id: "ev-001"
    claim: "Official Expanse site describes predicting GPU, memory, and runtime needs for SLURM/Kubernetes clusters, with SOC 2 Type II and on-prem/air-gapped deployment."
    source_url: "https://expanse.sh"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official docs explain Expanse runs inside your network with a collector per node, learns resource needs from your own jobs, and integrates with your existing scheduler."
    source_url: "https://docs.expanse.sh"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "YC directory lists Expanse (expanse.sh) as a Spring 2026 company."
    source_url: "https://www.ycombinator.com/companies/expanse"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: relationship works_with tech:ardent for tech:expanse: co-members of collection yc-agent-runtime-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:boxes-dev for tech:expanse: co-members of collection yc-agent-runtime-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:cactus-compute for tech:expanse: co-members of collection yc-agent-runtime-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:dedalus-labs for tech:expanse: co-members of collection yc-agent-runtime-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: registry draft applied to tech:expanse: license.spdx (source: https://expanse.sh).'
    source_url: https://expanse.sh
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: pricing model set to enterprise from official pricing page (source: https://expanse.sh/). Expanse homepage offers on-prem deployment on your own SLURM/Kubernetes clusters with a Book a discovery call call-to-action, and https://expan…'
    source_url: https://expanse.sh/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Public pricing, exact auth methods, and supported scheduler versions beyond SLURM/Kubernetes/custom were not pinned here."
spec:
  service_model: "paas"
  self_hostable: true
  api_styles: ["CLI", "scheduler integration", "collector telemetry"]
  auth_methods: ["sso"]
  regions_summary: null
  compliance_certifications: ["SOC 2 Type II"]
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Trained models and job history stay on customer hardware; predictions are delivered into the existing scheduler workflow."
---

# Expanse

## Overview
Expanse gives teams that run their own clusters "compute certainty": it learns from your own SLURM or Kubernetes jobs, on your own hardware, and predicts what each job will actually need — GPU, CPU, memory, and time — before it runs. Researchers submit jobs the same way as today; either they ask Expanse first, or the scheduler applies its answers under platform-team rules.

## When to use
- Your cluster queue grows while requested-but-unused capacity sits idle, or jobs die out of memory after hours.
- You need a reason and evidence when a job fails, plus a prompt to hand to a coding agent.

## When to avoid
- You have no self-run SLURM/Kubernetes cluster; Expanse instruments the scheduler you already run.
- You need a self-service signup with published prices.

## Installation and setup
One command installs Expanse on your existing cluster with Expanse engineers onboarding alongside; collectors are passive per node:

```bash
# Book a discovery call at https://expanse.sh/contact, then follow deployment docs.
# https://docs.expanse.sh/deployment-docs.md
```

## Configuration and usage
Analyse a job before submission to get memory, runtime, and completion-probability distributions from similar past jobs:

```bash
# expanse analyse <job>  -- predicts GPU/memory/runtime before the queue (see docs.expanse.sh)
```

## Limitations and trade-offs
- Value depends on your own job history; a cold cluster has less to learn from.
- Sales-led deployment: shaping each deployment around your security rules takes a discovery process.

## Security and trust
- Runs inside your network, on-prem or in your cloud account; air-gapped deployments send nothing at all.
- SOC 2 Type II is claimed on the official site; verify scope via the trust centre before onboarding sensitive workloads.

## Version notes
- Recorded as `unversioned` with `latest_stable: null`: per-deployment models roll continuously on customer hardware.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Predicts GPU/memory/runtime per job; SOC 2, on-prem/air-gapped | expanse.sh | 2026-12-12 |
| `ev-002` | Collector per node, learns on your hardware, scheduler integration | docs.expanse.sh | 2026-12-12 |
| `ev-003` | YC Spring 2026 company page | ycombinator.com/companies/expanse | 2026-12-12 |

**Unknowns:** Public pricing and exact auth methods were not pinned here; book a discovery call for terms.
