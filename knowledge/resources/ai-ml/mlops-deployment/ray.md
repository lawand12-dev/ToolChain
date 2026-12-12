---
schema_version: "2.0.0"
id: "tech:ray"
record_revision: 1
kind: "library"
name: "Ray"
aliases: ["ray-project", "Ray Core"]
summary: "Apache-2.0 distributed-computing framework for scaling Python workloads and ML training/inference across clusters with actors, tasks, and Train/Serve."
primary_category: "ai-ml"
subcategory: "mlops-deployment"
tags: ["open-source", "python", "distributed-systems", "workflows", "self-hosted"]
maintainer:
  name: "Anyscale"
  type: "company"
  url: "https://www.ray.io"
external_ids:
  context7_id: "/ray-project/ray"
  github_repo: "ray-project/ray"
  pypi_package: "ray"
  purl: "pkg:pypi/ray"
links:
  official_site: "https://www.ray.io"
  documentation: "https://docs.ray.io/en/latest/"
  repository: "https://github.com/ray-project/ray"
  changelog: "https://github.com/ray-project/ray/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source framework; Anyscale managed Ray and cluster infrastructure are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "cloud"]
languages: ["Python", "C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "Unified task/actor runtime with Data, Train, Tune, and Serve libraries for distributed ML."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.61.0"
  lts: null
  tracked_majors: [{"major": "2", "status": "current", "released_at": "2022-08-23"}]
fit:
  use_when:
    - {"statement": "You need to scale Python data/ML workloads across a cluster without hand-rolling schedulers.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You are training or serving models with Ray Train/Serve on Kubernetes or cloud VMs.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "Your workload is a single-machine script; Ray's runtime overhead buys nothing there.", "evidence_ids": ["ev-001"]}
    - {"statement": "You only need workflow orchestration semantics; lighter workflow engines may fit better.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "One distributed runtime for data, training, and serving trades against cluster operations and serialisation discipline.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:kubernetes", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "Ray runs on Kubernetes via KubeRay or community operators at scale.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:pytorch", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Ray Train distributes PyTorch training; Ray Data feeds tensor pipelines.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:kubeflow", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Embeddable distributed runtime instead of a full Kubernetes ML platform.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["network_socket", "gpu_compute", "filesystem_read_write"]
  trust_notes: "Treat Ray cluster ports as trusted-network only; pin ray wheels and authenticate/securitize dashboard access in shared clusters."
evidence:
  - {"id": "ev-001", "claim": "The ray-project/ray repository is Apache-2.0 licensed and describes Ray as a unified framework for scaling AI and Python applications.", "source_url": "https://github.com/ray-project/ray", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Ray documentation covers core tasks/actors plus Data, Train, Tune, and Serve libraries.", "source_url": "https://docs.ray.io/en/latest/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms ray latest stable version 2.61.0 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/ray/json","source_tier":"tier2_registry_advisory","version_scope":"2.61.0","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (2) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/ray/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
unknowns:
  - "Library APIs (Train/Serve/Data) and the ray[default] extras evolve per release; pin ray extras with your ML stack."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "ray"
  install_command: "pip install ray"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python >=3.9 per current releases; cluster deployments pin ray workers and extras together"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Ray

## Overview
Ray is a distributed execution framework for Python: tasks and stateful actors scheduled across a cluster, with libraries for data processing (Ray Data), distributed training (Ray Train), tuning (Ray Tune), and model serving (Ray Serve). It is the embeddable runtime teams use when single-machine Python ML outgrows one box.

## When to use
- You need to scale Python data/ML workloads across a cluster without hand-rolling schedulers.
- You are training or serving models with Ray Train/Serve on Kubernetes or cloud VMs.

## When to avoid
- Your workload is a single-machine script; Ray's runtime overhead buys nothing there.
- You only need workflow orchestration semantics; lighter workflow engines may fit better.

## Installation and setup
Install core Ray locally, or the extras your libraries need (train/serve/data):
```bash
pip install ray
```

## Configuration and usage
Run a simple remote task locally or on a cluster:
```python
import ray

ray.init()

@ray.remote
def square(x: int) -> int:
    return x * x

print(ray.get([square.remote(i) for i in range(5)]))
```

## Limitations and trade-offs
- Data must be serialisable to workers; large closures/globals need explicit object-store handling.
- Cluster networking, GPU scheduling, and version skew across workers become your operations problem.

## Security and trust
- Keep Ray dashboard/GCS ports on trusted networks; shipped code executes on workers by design.
- Pin identical ray wheels on driver and workers; audit custom remote functions as production code.

## Version notes
- Releases are versioned on GitHub/PyPI; pin ray (and train/serve extras) identically across driver and workers.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The ray-project/ray repository is Apache-2.0 licensed and | https://github.com/ray-project/ray | 2026-12-11 |
| `ev-002` | Ray documentation | https://docs.ray.io/en/latest/ | 2026-12-11 |

**Unknowns:** Library APIs (Train/Serve/Data) and the ray[default] extras evolve per release; pin ray extras with your ML stack. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
