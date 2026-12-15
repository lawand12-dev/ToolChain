---
schema_version: "2.0.0"
id: "tech:coreweave"
record_revision: 2
kind: "cloud_service"
name: "CoreWeave"
aliases: ["CoreWeave Cloud"]
summary: "Specialized GPU cloud offering high-performance GPU instances and Kubernetes-native AI infrastructure at scale."
primary_category: "ai-ml"
subcategory: "model-providers"
tags: ["managed-saas", "gpu-inference", "api-first", "kubernetes", "python"]
maintainer:
  name: "CoreWeave"
  type: "company"
  url: "https://www.coreweave.com"
links:
  official_site: "https://www.coreweave.com"
  documentation: "https://docs.coreweave.com"
  repository: null
  changelog: null
  pricing: "https://www.coreweave.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "usage_based"
  summary: "Usage/commitment-based billing for GPU cloud capacity; exact rates were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Hot
      price_usd_month: null
      summary: CoreWeave AI Object Storage; usage-based at $0.06/GB/month.
    - name: Warm
      price_usd_month: null
      summary: CoreWeave AI Object Storage; usage-based at $0.03/GB/month.
    - name: Cold
      price_usd_month: null
      summary: CoreWeave AI Object Storage; usage-based at $0.015/GB/month.
platforms: ["cloud"]
languages: ["Python", "HTTP/JSON"]
software_status:
  state: "active"
  replaced_by: null
  note: "Kubernetes-based specialized GPU cloud for large training/inference clusters; hardware catalogue evolves."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {"statement": "You need large-scale GPU capacity for training or inference clusters, Kubernetes-native.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want specialized cloud networking/storage tuned for multi-GPU AI workloads.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You only need a single small GPU or a hosted model API; simpler providers fit better.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "Your compliance requires hyperscaler regions or services CoreWeave does not offer.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Large-scale specialized GPU cloud trades against vendor concentration and cluster-level cost.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:baseten", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Self-operated GPU clusters on CoreWeave instead of managed model-deployment platforms.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:fireworks", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Raw GPU infrastructure alternative to hosted inference provider APIs.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:lambda-labs", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "CoreWeave and Lambda Labs both provide GPU cloud infrastructure for AI training and inference workloads.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key", "ssh_key"]
  trust_notes: "Scope organisation/project credentials tightly, restrict cluster access, and review data-residency terms for training corpora."
evidence:
  - {"id": "ev-001", "claim": "CoreWeave documentation describes its Kubernetes-based GPU cloud platform and services.", "source_url": "https://docs.coreweave.com", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "CoreWeave presents its specialized GPU cloud for AI workloads on its official site.", "source_url": "https://www.coreweave.com", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official CoreWeave pricing page presents pricing for CoreWeave GPU cloud services."
    source_url: "https://www.coreweave.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:coreweave: pricing.tiers (source: https://www.coreweave.com/blog/slash-storage-costs-up-to-75-with-automated-usage-based-billing-levels).'
    source_url: https://www.coreweave.com/blog/slash-storage-costs-up-to-75-with-automated-usage-based-billing-levels
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "GPU types, regions, interconnect, quotas, and prices vary by contract and change over time; verify at adoption."
  - "Latest stable version is not asserted here; hosted cloud is unversioned, pin instance/cluster shape at adoption time."
spec:
  service_model: "iaas"
  self_hostable: false
  api_styles: ["REST", "Kubernetes API", "CLI"]
  auth_methods: ["api_key", "ssh_key", "oauth"]
---

# CoreWeave

## Overview
CoreWeave is a specialized cloud built for AI workloads, offering high-end GPU instances, high-speed networking, and Kubernetes-native clusters for training and inference at scale. Teams run their own distributed training or serving stacks on CoreWeave instead of general-purpose hyperscaler VMs.

## When to use
- You need large-scale GPU capacity for training or inference clusters, Kubernetes-native.
- You want specialized cloud networking/storage tuned for multi-GPU AI workloads.

## When to avoid
- You only need a single small GPU or a hosted model API; simpler providers fit better.
- Your compliance requires hyperscaler regions or services CoreWeave does not offer.

## Installation and setup
No local service to install; provision through the console/API, then reach workloads over SSH or Kubernetes.
```bash
kubectl get nodes -l nvidia.com/gpu.present=true
```

## Configuration and usage
Submit a GPU worker via your cluster tooling and confirm accelerators are visible:
```bash
kubectl describe node <gpu-node> | grep -A3 "Capacity:"
```

## Limitations and trade-offs
- Cluster-scale capacity is built for large jobs; small experiments may be simpler on on-demand GPU rentals.
- You still operate orchestration, images, and training code; CoreWeave supplies infrastructure, not models.

## Security and trust
- Scope API/Kubernetes credentials per project and rotate them; restrict SSH to named operators.
- Review data-residency and retention terms before uploading private corpora or checkpoints.

## Version notes
- Hosted cloud is unversioned; pin the exact GPU class, region, and Kubernetes/image set you benchmarked.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | CoreWeave documentation | https://docs.coreweave.com | 2026-12-11 |
| `ev-002` | CoreWeave official site | https://www.coreweave.com | 2026-12-11 |

**Unknowns:** GPU types, regions, interconnect, quotas, and prices vary by contract and change over time; verify at adoption. Latest stable version is not asserted here; hosted cloud is unversioned, pin instance/cluster shape at adoption time.
