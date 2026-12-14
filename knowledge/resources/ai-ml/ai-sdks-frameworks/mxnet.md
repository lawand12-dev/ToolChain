---
schema_version: "2.0.0"
id: "tech:mxnet"
record_revision: 1
kind: "library"
name: "Apache MXNet"
aliases: ["MXNet"]
summary: "Apache-2.0 archived deep-learning framework for training/deploying neural networks; legacy projects only, not new work."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source", "python", "gpu-inference", "self-hosted"]
maintainer:
  name: "Apache Software Foundation"
  type: "foundation"
  url: "https://www.apache.org"
external_ids:
  github_repo: "apache/incubator-mxnet"
  pypi_package: "mxnet"
  purl: "pkg:pypi/mxnet"
links:
  official_site: "https://mxnet.apache.org"
  documentation: "https://mxnet.apache.org/versions/master/api/python"
  repository: "https://github.com/apache/incubator-mxnet"
  changelog: "https://github.com/apache/incubator-mxnet/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source framework free to run; archived upstream, so maintenance value is limited."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud", "ios", "android"]
languages: ["Python", "C++"]
software_status:
  state: "archived"
  replaced_by: null
  note: "Upstream project is archived/retired (incubator); recorded honestly for legacy MXNet codebases, not new projects."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.9.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2017-05-02'
    - major: '1'
      status: current
      released_at: '2017-12-04'
fit:
  use_when:
    - {"statement": "You must run, audit, or migrate an existing MXNet/Gluon codebase or .params artefact.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need to reproduce a legacy MXNet result in a pinned historical environment.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You are starting new model work; PyTorch/TensorFlow/JAX are actively maintained frameworks.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need current Python/CUDA wheels and security fixes from upstream; MXNet is archived.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Legacy compatibility trades against archived status, ageing wheels, and no upstream maintenance path.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:pytorch", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Actively maintained DL framework to migrate MXNet/Gluon code toward.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:tensorflow", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Maintained large-framework alternative for new training/serving work.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read", "network_outbound"]
  trust_notes: "Run legacy MXNet only in pinned, network-restricted environments; treat old wheels/checkpoints as unmaintained code."
evidence:
  - {"id": "ev-001", "claim": "The apache/incubator-mxnet repository is Apache-2.0 licensed and reflects the archived MXNet project.", "source_url": "https://github.com/apache/incubator-mxnet", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The Apache MXNet site presents MXNet as a deep-learning framework project.", "source_url": "https://mxnet.apache.org", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms mxnet latest stable version 1.9.1 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/mxnet/json","source_tier":"tier2_registry_advisory","version_scope":"1.9.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:mxnet: versions.tracked_majors (source: https://pypi.org/pypi/mxnet/json).'
    source_url: https://pypi.org/pypi/mxnet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:mxnet: PyPI requires_dist of mxnet@1.9.1: numpy (<2.0.0,>1.16.0) (source: https://pypi.org/pypi/mxnet/json).'
    source_url: https://pypi.org/pypi/mxnet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:mxnet: PyPI requires_dist of mxnet@1.9.1: requests (<3,>=2.20.0) (source: https://pypi.org/pypi/mxnet/json).'
    source_url: https://pypi.org/pypi/mxnet/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://github.com/apache/mxnet). GitHub repo archived (archived_at absent)'
    source_url: https://github.com/apache/mxnet
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Java/Scala and mobile bindings, wheel availability, and Python/CUDA compatibility are frozen at archival; verify before any reuse."
  - "Latest stable version is not asserted here; pin the final archived release/wheel from the official releases page if you must run it."
spec:
  package_ecosystem: "PyPI"
  package_name: "mxnet"
  install_command: "pip install mxnet"
  module_formats: ["python", "wheel", "native"]
  runtime_requirements: "Legacy Python (3.8-3.10-era wheels) with matching CUDA build; verify wheel availability before pinning"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Apache MXNet

## Overview
Apache MXNet is an Apache-2.0 deep-learning framework (Gluon API, hybrid imperative/symbolic execution, multi-language bindings) formerly used for training and deploying neural networks at scale. The upstream incubator project is now archived, so this record exists honestly for maintaining or migrating legacy MXNet/Gluon code rather than starting new work.

## When to use
- You must run, audit, or migrate an existing MXNet/Gluon codebase or .params artefact.
- You need to reproduce a legacy MXNet result in a pinned historical environment.

## When to avoid
- You are starting new model work; PyTorch/TensorFlow/JAX are actively maintained frameworks.
- You need current Python/CUDA wheels and security fixes from upstream; MXNet is archived.

## Installation and setup
Only for legacy environments — pin an old Python and the archived wheel explicitly:
```bash
pip install mxnet
```

## Configuration and usage
Run a minimal Gluon dense block in a legacy environment:
```python
import mxnet as mx
from mxnet.gluon import nn

net = nn.Sequential()
net.add(nn.Dense(10))
net.initialize(ctx=mx.cpu())
print(net(mx.nd.ones((2, 4))).shape)
```

## Limitations and trade-offs
- Archived upstream: no new features, security fixes, or modern Python/CUDA wheels should be expected.
- Ecosystem (tutorials, pretrained model zoos, community answers) is frozen and increasingly stale.

## Security and trust
- Isolate legacy MXNet environments from untrusted networks/models; old wheels carry unpatched risk.
- Prefer migration to PyTorch for any internet-facing or long-lived deployment.

## Version notes
- Do not track latest MXNet for new work; if forced, pin the final archived release and document the migration plan.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Apache MXNet repository (archived) | https://github.com/apache/incubator-mxnet | 2026-12-11 |
| `ev-002` | Apache MXNet official site | https://mxnet.apache.org | 2026-12-11 |

**Unknowns:** Java/Scala and mobile bindings, wheel availability, and Python/CUDA compatibility are frozen at archival; verify before any reuse. Latest stable version is not asserted here; pin the final archived release/wheel from the official releases page if you must run it.
