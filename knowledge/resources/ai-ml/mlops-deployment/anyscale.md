---
schema_version: "2.0.0"
id: "tech:anyscale"
record_revision: 2
kind: "cloud_service"
name: "Anyscale"
aliases: ["Anyscale (managed Ray)"]
summary: "Managed cloud platform from Anyscale for running Ray workloads (training, inference, data processing) at distributed scale."
primary_category: "ai-ml"
subcategory: "mlops-deployment"
tags: ["managed-saas", "python", "distributed-systems", "gpu-inference", "workflows"]
maintainer:
  name: "Anyscale"
  type: "company"
  url: "https://www.anyscale.com"
links:
  official_site: "https://www.anyscale.com"
  documentation: "https://docs.anyscale.com"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "usage_based"
  summary: "Usage-based billing for managed Ray compute on Anyscale; exact rates were not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Pay as you go
      price_usd_month: null
      summary: Pay as you go for compute used on demand; no monthly fixed fees.
    - name: Committed contracts
      price_usd_month: null
      summary: Committed usage with volume discounts and other benefits that scale with usage; contact sales.
platforms: ["cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Managed Ray platform (jobs/tasks/actors, serving and training at scale on Anyscale cloud/compute configs)."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{major: "0", status: "current", released_at: null}]
fit:
  use_when:
    - {"statement": "You need managed Ray execution at scale without operating your own Ray/Kubernetes clusters.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want Anyscale compute configs/jobs for distributed training, batch inference, or pipelines.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You must self-host Ray under strict VPC/data-residency constraints Anyscale cannot meet.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "Your workload is a single small job; local Ray or a simple VM is cheaper/simpler.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Managed Ray scale trades against vendor cloud coupling, usage cost, and sending code/data to Anyscale.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:ray", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Anyscale is the managed cloud platform for Ray applications and clusters.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:kubeflow", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Managed Ray alternative to Kubernetes-native pipeline/training platforms.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Anyscale runs Ray applications written in Python through its managed jobs and clusters."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key", "cloud_credentials"]
  trust_notes: "Scope Anyscale credentials per workspace, review cloud-account permissions it requests, and control what code/data jobs can access."
evidence:
  - {"id": "ev-001", "claim": "Anyscale presents its managed Ray platform for distributed AI workloads on its official site.", "source_url": "https://www.anyscale.com", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Anyscale documentation covers compute configs, jobs, and running Ray workloads on its platform.", "source_url": "https://docs.anyscale.com", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official Anyscale site presents Anyscale as a commercial managed platform for running Ray workloads."
    source_url: "https://www.anyscale.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:anyscale: pricing.tiers (source: https://www.anyscale.com/pricing).'
    source_url: https://www.anyscale.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Compute catalogues, regions, pricing, and Ray versions change over time; verify cloud/VPC options at adoption."
  - "Latest stable version is not asserted here; hosted platform is unversioned, pin Ray/CLI/compute config at adoption time."
spec:
  service_model: "paas"
  self_hostable: false
  api_styles: ["REST", "CLI", "Python SDK"]
  auth_methods: ["api_key", "oauth"]
---

# Anyscale

## Overview
Anyscale is the managed cloud platform for Ray: teams define compute configs and submit distributed jobs, tasks/actors, training, or serving workloads to run on Anyscale-managed infrastructure instead of operating Ray clusters themselves. Code and data handling follow Anyscale cloud terms and the cloud accounts you connect.

## When to use
- You need managed Ray execution at scale without operating your own Ray/Kubernetes clusters.
- You want Anyscale compute configs/jobs for distributed training, batch inference, or pipelines.

## When to avoid
- You must self-host Ray under strict VPC/data-residency constraints Anyscale cannot meet.
- Your workload is a single small job; local Ray or a simple VM is cheaper/simpler.

## Installation and setup
Install the Anyscale CLI and authenticate with a scoped API key:
```bash
pip install anyscale
anyscale login  # or set your API key from a secret manager
```

## Configuration and usage
Bring up a pinned compute config and submit a Ray job (CLI flags per pinned release):
```bash
anyscale compute config up --config-name <pinned-config>
anyscale job submit --name <job-name> -- python train.py
# then tail job logs/status in Anyscale until completion
```

## Limitations and trade-offs
- Managed-cloud value couples you to Anyscale compute configs, pricing, and Ray version upgrades.
- You still own workload code, data preparation, and cost/observability discipline for large jobs.

## Security and trust
- Scope API/cloud credentials per workspace and least-privilege any connected cloud roles; never commit keys.
- Review what code, artefacts, and data jobs upload/access in Anyscale under your compliance terms.

## Version notes
- Hosted platform is unversioned; pin anyscale CLI, Ray version, and compute config you benchmarked.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Anyscale official site | https://www.anyscale.com | 2026-12-11 |
| `ev-002` | Anyscale documentation | https://docs.anyscale.com | 2026-12-11 |

**Unknowns:** Compute catalogues, regions, pricing, and Ray versions change over time; verify cloud/VPC options at adoption. Latest stable version is not asserted here; hosted platform is unversioned, pin Ray/CLI/compute config at adoption time.
