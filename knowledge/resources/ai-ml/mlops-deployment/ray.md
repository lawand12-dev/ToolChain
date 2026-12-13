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
  - {"id":"ev-003","claim":"PyPI registry confirms ray latest stable version 2.61.0 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/ray/json","source_tier":"tier2_registry_advisory","version_scope":"2.61.0","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (2) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/ray/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:click for tech:ray: PyPI requires_dist of ray@2.61.0: click>=7.0 (source: https://pypi.org/pypi/ray/json).'
    source_url: https://pypi.org/pypi/ray/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:filelock for tech:ray: PyPI requires_dist of ray@2.61.0: filelock (source: https://pypi.org/pypi/ray/json).'
    source_url: https://pypi.org/pypi/ray/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:jsonschema for tech:ray: PyPI requires_dist of ray@2.61.0: jsonschema (source: https://pypi.org/pypi/ray/json).'
    source_url: https://pypi.org/pypi/ray/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:msgpack for tech:ray: PyPI requires_dist of ray@2.61.0: msgpack<2.0.0,>=1.0.0 (source: https://pypi.org/pypi/ray/json).'
    source_url: https://pypi.org/pypi/ray/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:ray: PyPI requires_dist of ray@2.61.0: packaging>=24.2 (source: https://pypi.org/pypi/ray/json).'
    source_url: https://pypi.org/pypi/ray/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:protobuf for tech:ray: PyPI requires_dist of ray@2.61.0: protobuf>=3.20.3 (source: https://pypi.org/pypi/ray/json).'
    source_url: https://pypi.org/pypi/ray/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:ray: PyPI requires_dist of ray@2.61.0: pyyaml (source: https://pypi.org/pypi/ray/json).'
    source_url: https://pypi.org/pypi/ray/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:ray: PyPI requires_dist of ray@2.61.0: requests (source: https://pypi.org/pypi/ray/json).'
    source_url: https://pypi.org/pypi/ray/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:grpc for tech:ray: PyPI requires_dist of ray@2.61.0: grpcio!=1.56.0; sys_platform == "darwin" and extra == "client" (source: https://pypi.org/pypi/ray/json).'
    source_url: https://pypi.org/pypi/ray/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:ray: PyPI requires_dist of ray@2.61.0: numpy>=1.20; extra == "data" (source: https://pypi.org/pypi/ray/json).'
    source_url: https://pypi.org/pypi/ray/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:ray: PyPI requires_dist of ray@2.61.0: pandas>=2.2.3; extra == "data" (source: https://pypi.org/pypi/ray/json).'
    source_url: https://pypi.org/pypi/ray/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:arrow for tech:ray: PyPI requires_dist of ray@2.61.0: pyarrow>=23.0.0; extra == "data" (source: https://pypi.org/pypi/ray/json).'
    source_url: https://pypi.org/pypi/ray/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:fsspec for tech:ray: PyPI requires_dist of ray@2.61.0: fsspec; extra == "data" (source: https://pypi.org/pypi/ray/json).'
    source_url: https://pypi.org/pypi/ray/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:aiohttp for tech:ray: PyPI requires_dist of ray@2.61.0: aiohttp>=3.14.4; extra == "default" (source: https://pypi.org/pypi/ray/json).'
    source_url: https://pypi.org/pypi/ray/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:py-spy for tech:ray: PyPI requires_dist of ray@2.61.0: py-spy>=0.2.0; python_version < "3.12" and extra == "default" (source: https://pypi.org/pypi/ray/json).'
    source_url: https://pypi.org/pypi/ray/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:ray: PyPI requires_dist of ray@2.61.0: pydantic<3,>=2.5.0; python_version < "3.14" and extra == "default" (source: https://pypi.org/pypi/ray/json).'
    source_url: https://pypi.org/pypi/ray/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:prometheus-client for tech:ray: PyPI requires_dist of ray@2.61.0: prometheus_client>=0.7.1; extra == "default" (source: https://pypi.org/pypi/ray/json).'
    source_url: https://pypi.org/pypi/ray/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:smart-open for tech:ray: PyPI requires_dist of ray@2.61.0: smart_open; extra == "default" (source: https://pypi.org/pypi/ray/json).'
    source_url: https://pypi.org/pypi/ray/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:virtualenv for tech:ray: PyPI requires_dist of ray@2.61.0: virtualenv!=20.21.1,>=20.0.24; extra == "default" (source: https://pypi.org/pypi/ray/json).'
    source_url: https://pypi.org/pypi/ray/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:memray for tech:ray: PyPI requires_dist of ray@2.61.0: memray; sys_platform != "win32" and extra == "observability" (source: https://pypi.org/pypi/ray/json).'
    source_url: https://pypi.org/pypi/ray/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:jinja2 for tech:ray: PyPI requires_dist of ray@2.61.0: jinja2; extra == "serve" (source: https://pypi.org/pypi/ray/json).'
    source_url: https://pypi.org/pypi/ray/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: 'Staging draft evidence: relationship requires tech:fastapi for tech:ray: PyPI requires_dist of ray@2.61.0: fastapi>=0.133.0; extra == "serve" (source: https://pypi.org/pypi/ray/json).'
    source_url: https://pypi.org/pypi/ray/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: 'Staging draft evidence: relationship requires tech:uvicorn for tech:ray: PyPI requires_dist of ray@2.61.0: uvicorn[standard]>=0.26.0; extra == "serve" (source: https://pypi.org/pypi/ray/json).'
    source_url: https://pypi.org/pypi/ray/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-028
    claim: 'Staging draft evidence: relationship requires tech:mmh3 for tech:ray: PyPI requires_dist of ray@2.61.0: mmh3; extra == "serve" (source: https://pypi.org/pypi/ray/json).'
    source_url: https://pypi.org/pypi/ray/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-029
    claim: 'Staging draft evidence: relationship requires tech:watchfiles for tech:ray: PyPI requires_dist of ray@2.61.0: watchfiles; extra == "serve" (source: https://pypi.org/pypi/ray/json).'
    source_url: https://pypi.org/pypi/ray/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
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
