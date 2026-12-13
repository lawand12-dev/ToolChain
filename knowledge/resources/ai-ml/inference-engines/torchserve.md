---
schema_version: "2.0.0"
id: "tech:torchserve"
record_revision: 1
kind: "library"
name: "PyTorch Serve"
aliases: ["TorchServe"]
summary: "PyTorch Foundation model-serving framework that packages PyTorch models behind REST/gRPC inference endpoints with multi-model and scaling support."
primary_category: "ai-ml"
subcategory: "inference-engines"
tags: ["open-source", "self-hosted", "python", "gpu-inference", "api-first"]
maintainer:
  name: "PyTorch Foundation"
  type: "foundation"
  url: "https://pytorch.org"
external_ids:
  github_repo: "pytorch/serve"
  pypi_package: "torchserve"
  purl: "pkg:pypi/torchserve"
links:
  official_site: "https://pytorch.org/serve/"
  documentation: "https://docs.pytorch.org/serve/"
  repository: "https://github.com/pytorch/serve"
  changelog: "https://github.com/pytorch/serve/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source server free to self-host; GPU infrastructure is separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "cloud"]
languages: ["Python", "Java"]
software_status:
  state: "active"
  replaced_by: null
  note: "Packages and serves PyTorch models (including TorchScript/ONNX handlers) behind HTTP and gRPC endpoints."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.12.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2020-06-09"
fit:
  use_when:
    - {"statement": "You need a production REST/gRPC serving layer for existing PyTorch models without writing server code.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want multi-model serving, metrics, and snapshotting around PyTorch checkpoints.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You serve LLMs at scale, where vLLM, TGI, or Triton are purpose-built engines.", "evidence_ids": ["ev-001"]}
    - {"statement": "Your stack is non-PyTorch and TorchServe handlers add an unnecessary translation layer.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Turnkey PyTorch packaging and management APIs trade against an older, heavier Java/Python runtime footprint.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:pytorch", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "TorchServe packages and serves PyTorch models with its model-archiver toolchain.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:text-generation-inference", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "General PyTorch model serving instead of TGI's LLM-specific production server.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:triton", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "PyTorch-centric serving alternative to the multi-framework Triton Inference Server.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:psutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:wheel
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:onnx
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
security:
  execution_model: "network_service"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "network_socket", "model_weight_storage"]
  trust_notes: "Bind the management API to localhost or a private network, pin model archives by hash, and load only trusted serialized models."
evidence:
  - {"id": "ev-001", "claim": "The pytorch/serve repository is Apache-2.0 licensed and describes TorchServe model serving for PyTorch models.", "source_url": "https://github.com/pytorch/serve", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "TorchServe documentation covers packaging models with torch-model-archiver and serving them over REST endpoints.", "source_url": "https://docs.pytorch.org/serve/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms torchserve latest stable version 0.12.0 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/torchserve/json","source_tier":"tier2_registry_advisory","version_scope":"0.12.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:torchserve: versions.tracked_majors (source: https://pypi.org/pypi/torchserve/json).'
    source_url: https://pypi.org/pypi/torchserve/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:pillow for tech:torchserve: PyPI requires_dist of torchserve@0.12.0: Pillow (source: https://pypi.org/pypi/torchserve/json).'
    source_url: https://pypi.org/pypi/torchserve/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:psutil for tech:torchserve: PyPI requires_dist of torchserve@0.12.0: psutil (source: https://pypi.org/pypi/torchserve/json).'
    source_url: https://pypi.org/pypi/torchserve/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:torchserve: PyPI requires_dist of torchserve@0.12.0: packaging (source: https://pypi.org/pypi/torchserve/json).'
    source_url: https://pypi.org/pypi/torchserve/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:wheel for tech:torchserve: PyPI requires_dist of torchserve@0.12.0: wheel (source: https://pypi.org/pypi/torchserve/json).'
    source_url: https://pypi.org/pypi/torchserve/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:torchserve: PyPI requires_dist of torchserve@0.12.0: numpy; extra == "onnx" (source: https://pypi.org/pypi/torchserve/json).'
    source_url: https://pypi.org/pypi/torchserve/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:onnx for tech:torchserve: PyPI requires_dist of torchserve@0.12.0: onnx; extra == "onnx" (source: https://pypi.org/pypi/torchserve/json).'
    source_url: https://pypi.org/pypi/torchserve/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Handler names, snapshot formats, and scaling options evolve across releases; confirm against the pinned release docs."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "torchserve"
  install_command: "pip install torchserve torch-model-archiver"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with a matching PyTorch build; GPU optional, exact versions pinned per release"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# PyTorch Serve

## Overview
PyTorch Serve (TorchServe) is the PyTorch Foundation's model-serving system: you archive a model with torch-model-archiver, register it in a model store, and TorchServe exposes inference over REST (and gRPC) with metrics, multi-model serving, and snapshotting. It targets general PyTorch workloads rather than LLM-specific batching engines.

## When to use
- You need a production REST/gRPC serving layer for existing PyTorch models without writing server code.
- You want multi-model serving, metrics, and snapshotting around PyTorch checkpoints.

## When to avoid
- You serve LLMs at scale, where vLLM, TGI, or Triton are purpose-built engines.
- Your stack is non-PyTorch and TorchServe handlers add an unnecessary translation layer.

## Installation and setup
Install TorchServe with a matching PyTorch build, archive a model, and start the server:
```bash
pip install torchserve torch-model-archiver
torch-model-archiver --model-name classifier --model-file model.py --serialized-file model.pt --handler image_classifier --export-path model_store
torchserve --start --model-store model_store --models classifier.mar
```

## Configuration and usage
Call the inference endpoint once the server is running:
```bash
curl http://localhost:8080/predictions/classifier -F "data=@image.jpg"
```

## Limitations and trade-offs
- Operationally heavier than a small FastAPI wrapper for a single model pattern.
- LLM serving throughput and modern batching features belong to dedicated inference engines, not TorchServe.

## Security and trust
- Keep the management API (8080/8081/8082 split) off public networks; authenticate in front of inference if shared.
- Treat .pt/.mar archives as code-bearing; load only archives you built or verified.

## Version notes
- Releases are versioned on GitHub/PyPI; pin torchserve with its matching torch and handler versions at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The pytorch/serve repository is Apache-2.0 licensed and | https://github.com/pytorch/serve | 2026-12-11 |
| `ev-002` | TorchServe documentation | https://docs.pytorch.org/serve/ | 2026-12-11 |

**Unknowns:** Handler names, snapshot formats, and scaling options evolve across releases; confirm against the pinned release docs. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
