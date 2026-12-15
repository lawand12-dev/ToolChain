---
schema_version: "2.0.0"
id: "tech:lambda-labs"
record_revision: 2
kind: "cloud_service"
name: "Lambda Labs"
aliases: ["Lambda", "Lambda Cloud"]
summary: "GPU cloud provider offering on-demand and reserved cloud GPUs and workstations for AI training and inference workloads."
primary_category: "ai-ml"
subcategory: "model-providers"
tags: ["managed-saas", "gpu-inference", "api-first", "python"]
maintainer:
  name: "Lambda Labs"
  type: "company"
  url: "https://lambda.ai"
links:
  official_site: "https://lambda.ai"
  documentation: "https://docs.lambda.ai"
  repository: null
  changelog: null
  pricing: "https://lambda.ai/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "usage_based"
  summary: "Usage-based billing for rented cloud GPUs and reserved capacity; exact rates were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: NVIDIA HGX B200
      price_usd_month: null
      summary: '1-Click Cluster; priced per GPU per hour. 2 weeks–1 year: 16 GPUs at $9.86, 64 at $9.36, or 256+ at $8.87; 1 year+ available for 16+ GPUs with no listed price.'
    - name: NVIDIA H100
      price_usd_month: null
      summary: '1-Click Cluster; priced per GPU per hour. 2 weeks–1 year: 16 GPUs at $6.16, 64 at $5.85, or 256 at $5.54; 1 year+ available for 16+ GPUs with no listed price.'
    - name: NVIDIA HGX H100
      price_usd_month: null
      summary: Instance, priced per GPU per hour at $4.59; 8 GPUs, 80 GB VRAM/GPU, 208 vCPUs, 1800 GiB RAM, 22 TiB SSD.
    - name: NVIDIA HGX A100
      price_usd_month: null
      summary: 'Instance, priced per GPU per hour: 80 GB VRAM/GPU at $3.19 (8 GPUs, 240 vCPUs, 1800 GiB RAM, 19.5 TiB SSD) or 40 GB at $1.99 (8 GPUs, 124 vCPUs, 1800 GiB RAM, 5.8 TiB SSD).'
    - name: NVIDIA Tesla V100
      price_usd_month: null
      summary: Instance, priced per GPU per hour at $0.79; 8 GPUs, 16 GB VRAM/GPU, 88 vCPUs, 448 GiB RAM, 5.8 TiB SSD.
platforms: ["cloud"]
languages: ["Python", "HTTP/JSON"]
software_status:
  state: "active"
  replaced_by: null
  note: "GPU cloud (on-demand/reserved instances and workstations) for training and inference; hardware catalogue evolves."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - {"statement": "You need rentable cloud GPUs for training or inference without buying hardware.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want on-demand or reserved GPU capacity managed through an API/web console.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need hosted model APIs rather than raw GPU instances; a model-provider API is a narrower fit.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You must keep workloads on your own hardware; self-host the serving/training stack instead.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Rented GPU capacity trades against usage-based cost, availability, and remote data/hardware control.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:baseten", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Raw GPU cloud alternative to managed hosted model-deployment platforms.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:replicate", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Rent-your-own-GPU alternative to hosted per-model prediction APIs.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:coreweave", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both offer on-demand cloud GPUs for AI training and inference workloads.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key", "ssh_key"]
  trust_notes: "Scope API tokens per environment, restrict SSH keys to named operators, and treat uploaded datasets/code as leaving your boundary."
evidence:
  - {"id": "ev-001", "claim": "Lambda documentation describes provisioning and connecting to cloud GPU instances.", "source_url": "https://docs.lambda.ai", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Lambda presents its cloud GPUs and AI infrastructure offerings on its official site.", "source_url": "https://lambda.ai/cloud", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official Lambda pricing page describes usage-based pricing for cloud GPU instances."
    source_url: "https://lambda.ai/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:lambda-labs: pricing.tiers (source: https://lambda.com/pricing).'
    source_url: https://lambda.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "GPU types, regions, quotas, and per-hour rates vary by instance class and change over time; verify at adoption."
  - "Latest stable version is not asserted here; hosted cloud is unversioned, pin instance type and image at adoption time."
spec:
  service_model: "iaas"
  self_hostable: false
  api_styles: ["REST", "CLI", "SSH"]
  auth_methods: ["api_key", "ssh_key"]
---

# Lambda Labs

## Overview
Lambda Labs (Lambda) is a GPU cloud provider renting on-demand and reserved cloud GPUs, plus GPU workstations, for AI training and inference. Teams provision instances through the web console, API, or CLI, then connect over SSH to run their own training/serving stacks rather than buying hardware.

## When to use
- You need rentable cloud GPUs for training or inference without buying hardware.
- You want on-demand or reserved GPU capacity managed through an API/web console.

## When to avoid
- You need hosted model APIs rather than raw GPU instances; a model-provider API is a narrower fit.
- You must keep workloads on your own hardware; self-host the serving/training stack instead.

## Installation and setup
No local service to install; create an account, add an SSH key, and hold an API token if you automate provisioning.
```bash
ssh -i ~/.ssh/id_ed25519 ubuntu@<instance-ip>
nvidia-smi
```

## Configuration and usage
Connect to a provisioned GPU instance and confirm the visible accelerator:
```bash
ssh lambda-instance "nvidia-smi --query-gpu=name,memory.total --format=csv"
```

## Limitations and trade-offs
- You operate the software stack on rented instances; images, drivers, and orchestration are yours to maintain.
- On-demand GPU pricing and availability vary; reserved capacity trades flexibility for commitment.

## Security and trust
- Restrict SSH keys and API tokens per environment/operator, and rotate them on staff changes.
- Review what datasets and code you upload to rented instances before sending them to Lambda.

## Version notes
- Hosted cloud is unversioned; pin the exact instance class, region, and machine image you benchmarked.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Lambda documentation (cloud GPU instances) | https://docs.lambda.ai | 2026-12-11 |
| `ev-002` | Lambda cloud offering | https://lambda.ai/cloud | 2026-12-11 |

**Unknowns:** GPU types, regions, quotas, and per-hour rates vary by instance class and change over time; verify at adoption. Latest stable version is not asserted here; hosted cloud is unversioned, pin instance type and image at adoption time.
