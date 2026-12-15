---
schema_version: "2.0.0"
id: "tech:ray"
record_revision: 2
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
  last_verified_at: '2026-12-15'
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
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:filelock
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:jsonschema
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:msgpack
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:protobuf
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:grpc
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:arrow
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:fsspec
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:py-spy
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:prometheus-client
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:smart-open
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:virtualenv
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:memray
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:jinja2
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:fastapi
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:uvicorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:mmh3
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:watchfiles
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["network_socket", "gpu_compute", "filesystem_read_write"]
  trust_notes: "Treat Ray cluster ports as trusted-network only; pin ray wheels and authenticate/securitize dashboard access in shared clusters."
evidence:
  - {"id": "ev-001", "claim": "The ray-project/ray repository is Apache-2.0 licensed and describes Ray as a unified framework for scaling AI and Python applications.", "source_url": "https://github.com/ray-project/ray", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Ray documentation covers core tasks/actors plus Data, Train, Tune, and Serve libraries.", "source_url": "https://docs.ray.io/en/latest/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official ray-project/ray release ray-2.61.0 confirms version 2.61.0.", source_url: "https://github.com/ray-project/ray/releases/tag/ray-2.61.0", source_tier: "tier1_official_primary", version_scope: "2.61.0", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official ray-project/ray releases page publishes the 2.x release history used for tracked majors.", source_url: "https://github.com/ray-project/ray/releases", source_tier: "tier1_official_primary", version_scope: "2.x", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official ray-project/ray python/setup.py at ray-2.61.0 declares click for ray@2.61.0."
    source_url: "https://github.com/ray-project/ray/blob/ray-2.61.0/python/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official ray-project/ray python/setup.py at ray-2.61.0 declares filelock for ray@2.61.0."
    source_url: "https://github.com/ray-project/ray/blob/ray-2.61.0/python/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official ray-project/ray python/setup.py at ray-2.61.0 declares jsonschema for ray@2.61.0."
    source_url: "https://github.com/ray-project/ray/blob/ray-2.61.0/python/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official ray-project/ray python/setup.py at ray-2.61.0 declares msgpack for ray@2.61.0."
    source_url: "https://github.com/ray-project/ray/blob/ray-2.61.0/python/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official ray-project/ray python/setup.py at ray-2.61.0 declares packaging for ray@2.61.0."
    source_url: "https://github.com/ray-project/ray/blob/ray-2.61.0/python/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official ray-project/ray python/setup.py at ray-2.61.0 declares protobuf for ray@2.61.0."
    source_url: "https://github.com/ray-project/ray/blob/ray-2.61.0/python/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official ray-project/ray python/setup.py at ray-2.61.0 declares pyyaml for ray@2.61.0."
    source_url: "https://github.com/ray-project/ray/blob/ray-2.61.0/python/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official ray-project/ray python/setup.py at ray-2.61.0 declares requests for ray@2.61.0."
    source_url: "https://github.com/ray-project/ray/blob/ray-2.61.0/python/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official ray-project/ray python/setup.py at ray-2.61.0 declares grpcio for ray@2.61.0."
    source_url: "https://github.com/ray-project/ray/blob/ray-2.61.0/python/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official ray-project/ray python/setup.py at ray-2.61.0 declares numpy for ray@2.61.0."
    source_url: "https://github.com/ray-project/ray/blob/ray-2.61.0/python/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official ray-project/ray python/setup.py at ray-2.61.0 declares pandas for ray@2.61.0."
    source_url: "https://github.com/ray-project/ray/blob/ray-2.61.0/python/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official ray-project/ray python/setup.py at ray-2.61.0 declares pyarrow for ray@2.61.0."
    source_url: "https://github.com/ray-project/ray/blob/ray-2.61.0/python/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official ray-project/ray python/setup.py at ray-2.61.0 declares fsspec for ray@2.61.0."
    source_url: "https://github.com/ray-project/ray/blob/ray-2.61.0/python/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official ray-project/ray python/setup.py at ray-2.61.0 declares aiohttp for ray@2.61.0."
    source_url: "https://github.com/ray-project/ray/blob/ray-2.61.0/python/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official ray-project/ray python/setup.py at ray-2.61.0 declares py-spy for ray@2.61.0."
    source_url: "https://github.com/ray-project/ray/blob/ray-2.61.0/python/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official ray-project/ray python/setup.py at ray-2.61.0 declares pydantic for ray@2.61.0."
    source_url: "https://github.com/ray-project/ray/blob/ray-2.61.0/python/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official ray-project/ray python/setup.py at ray-2.61.0 declares prometheus_client for ray@2.61.0."
    source_url: "https://github.com/ray-project/ray/blob/ray-2.61.0/python/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official ray-project/ray python/setup.py at ray-2.61.0 declares smart_open for ray@2.61.0."
    source_url: "https://github.com/ray-project/ray/blob/ray-2.61.0/python/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official ray-project/ray python/setup.py at ray-2.61.0 declares virtualenv for ray@2.61.0."
    source_url: "https://github.com/ray-project/ray/blob/ray-2.61.0/python/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-024"
    claim: "Official ray-project/ray python/setup.py at ray-2.61.0 declares memray for ray@2.61.0."
    source_url: "https://github.com/ray-project/ray/blob/ray-2.61.0/python/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-025"
    claim: "Official ray-project/ray python/setup.py at ray-2.61.0 declares jinja2 for ray@2.61.0."
    source_url: "https://github.com/ray-project/ray/blob/ray-2.61.0/python/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-026"
    claim: "Official ray-project/ray python/setup.py at ray-2.61.0 declares fastapi for ray@2.61.0."
    source_url: "https://github.com/ray-project/ray/blob/ray-2.61.0/python/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-027"
    claim: "Official ray-project/ray python/setup.py at ray-2.61.0 declares uvicorn[standard] for ray@2.61.0."
    source_url: "https://github.com/ray-project/ray/blob/ray-2.61.0/python/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-028"
    claim: "Official ray-project/ray python/setup.py at ray-2.61.0 declares mmh3 for ray@2.61.0."
    source_url: "https://github.com/ray-project/ray/blob/ray-2.61.0/python/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-029"
    claim: "Official ray-project/ray python/setup.py at ray-2.61.0 declares watchfiles for ray@2.61.0."
    source_url: "https://github.com/ray-project/ray/blob/ray-2.61.0/python/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
