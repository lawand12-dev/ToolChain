---
schema_version: "2.0.0"
id: "tech:runpod"
record_revision: 2
kind: "cloud_service"
name: "RunPod"
aliases: ["RunPod Cloud"]
summary: "On-demand GPU cloud renting consumer and datacenter GPUs by the hour for training, inference, and ephemeral pods."
primary_category: "ai-ml"
subcategory: "model-providers"
tags: ["managed-saas", "gpu-inference", "api-first", "containers", "python"]
maintainer:
  name: "RunPod"
  type: "company"
  url: "https://www.runpod.io"
links:
  official_site: "https://www.runpod.io"
  documentation: "https://docs.runpod.io"
  repository: null
  changelog: null
  pricing: "https://www.runpod.io/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "usage_based"
  summary: "Per-second/per-hour billing for on-demand GPU pods; exact rates were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: 'Pods billed per second by GPU/hour (on-demand, no commitment): e.g., B300 $9.29/hr on Secure Cloud; hourly pod rates range roughly $0.27-$9.29 by GPU.'
platforms: ["cloud"]
languages: ["Python", "HTTP/JSON"]
software_status:
  state: "active"
  replaced_by: null
  note: "Pod-based GPU rental (community/datacenter tiers) for ephemeral training and inference jobs; catalogue evolves."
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
    - {"statement": "You need an on-demand GPU pod for a bounded training, fine-tune, or inference job.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want container-based GPU rental with API/CLI provisioning instead of reserved capacity.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need guaranteed reserved datacenter capacity or compliance tiers; committed GPU clouds fit better.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need a hosted model API rather than a rented pod you operate yourself.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Cheap ephemeral GPU pods trade against variable hardware quality, availability, and your own ops.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:baseten", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Self-operated pods on rented GPUs instead of managed model-deployment platforms.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:together-ai", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Rent-a-GPU alternative to hosted inference APIs for open-weight models.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:modal", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Modal runs serverless GPU workloads in the cloud; RunPod instead rents pods you operate by the hour or second.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key", "ssh_key"]
  trust_notes: "Scope tokens per environment, do not bake secrets into pod images, and persist valuable data off ephemeral pods."
evidence:
  - {"id": "ev-001", "claim": "RunPod documentation describes creating GPU pods and connecting to them.", "source_url": "https://docs.runpod.io", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "RunPod presents its on-demand GPU cloud offerings on its official site.", "source_url": "https://www.runpod.io", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official RunPod pricing page lists per-hour GPU pod pricing by GPU type."
    source_url: "https://www.runpod.io/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "GPU types, host quality, regions, and prices vary by pod tier and availability; verify at adoption."
  - "Latest stable version is not asserted here; hosted cloud is unversioned, pin pod/image shape at adoption time."
spec:
  service_model: "iaas"
  self_hostable: false
  api_styles: ["REST", "CLI", "SSH"]
  auth_methods: ["api_key", "ssh_key"]
---

# RunPod

## Overview
RunPod is an on-demand GPU cloud that rents pods — containerised GPU instances spanning consumer to datacenter accelerators — by the hour or second. Developers launch a pod, connect over SSH/Jupyter, run training or inference, and stop it when done, trading reserved capacity for cheap ephemeral compute.

## When to use
- You need an on-demand GPU pod for a bounded training, fine-tune, or inference job.
- You want container-based GPU rental with API/CLI provisioning instead of reserved capacity.

## When to avoid
- You need guaranteed reserved datacenter capacity or compliance tiers; committed GPU clouds fit better.
- You need a hosted model API rather than a rented pod you operate yourself.

## Installation and setup
No local service to install; launch a pod from the console/API and connect to it:
```bash
ssh -p <pod-port> root@<pod-host>
nvidia-smi
```

## Configuration and usage
Inside the pod, run your job as a containerised workload (pin images and model revisions):
```bash
docker run --gpus all <pinned-image> python train.py --config <pinned-config>
```

## Limitations and trade-offs
- Ephemeral storage and variable host quality mean checkpoints/results must be copied out before pod stops.
- Community-tier hardware differs from datacenter tiers; benchmark the exact pod class you will rent.

## Security and trust
- Keep API tokens server-side and scoped; never bake long-lived secrets into pod images or notebooks.
- Treat pod contents as leaving your boundary; review what data you upload to rented pods.

## Version notes
- Hosted cloud is unversioned; pin the exact GPU/pod type, region tier, and container image at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | RunPod documentation (pods) | https://docs.runpod.io | 2026-12-11 |
| `ev-002` | RunPod official site | https://www.runpod.io | 2026-12-11 |

**Unknowns:** GPU types, host quality, regions, and prices vary by pod tier and availability; verify at adoption. Latest stable version is not asserted here; hosted cloud is unversioned, pin pod/image shape at adoption time.
