---
schema_version: "2.0.0"
id: "tech:triton"
record_revision: 1
kind: "developer_tool"
name: "Triton Inference Server"
aliases: ["NVIDIA Triton", "Triton Inference Server", "tritonserver"]
summary: "BSD-3-Clause NVIDIA multi-framework inference server serving TensorRT, ONNX, PyTorch, and TensorFlow models with concurrent execution and metrics."
primary_category: "ai-ml"
subcategory: "mlops-deployment"
tags: ["open-source", "self-hosted", "gpu-inference", "api-first", "containers"]
maintainer:
  name: "NVIDIA"
  type: "company"
  url: "https://www.nvidia.com"
external_ids:
  github_repo: "triton-inference-server/server"
links:
  official_site: "https://developer.nvidia.com/triton-inference-server"
  documentation: "https://docs.nvidia.com/deeplearning/triton-inference-server/user-guide/docs/"
  repository: "https://github.com/triton-inference-server/server"
  changelog: "https://github.com/triton-inference-server/server/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause open-source server free to self-host; NVIDIA GPU hardware/software stack is separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["C++", "Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "High-performance multi-model/multi-framework server (concurrent models, dynamic batching, gRPC/HTTP) with model-repository deployment."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.75.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2018-11-27'
    - major: '1'
      status: unknown
      released_at: '2019-03-18'
    - major: '2'
      status: current
      released_at: '2020-06-30'
fit:
  use_when:
    - {"statement": "You serve heterogeneous models (TensorRT/ONNX/PyTorch/TF) behind one performant GPU inference server.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need dynamic batching, concurrent model execution, and rich metrics in production.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You serve only LLMs; vLLM/TGI-class engines optimise that niche better.", "evidence_ids": ["ev-001"]}
    - {"statement": "Your team cannot operate GPU containers/driver stacks; managed endpoints fit better.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Best-in-class multi-framework throughput trades against NVIDIA-stack complexity and model-repository operational discipline.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:onnx-runtime", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Triton runs ONNX Runtime backends for ONNX models alongside other frameworks.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:text-generation-inference", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "General multi-framework inference server instead of TGI's LLM-specific engine.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:kserve", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "KServe deploys Triton as a supported predictor runtime on Kubernetes.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:bentoml", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Infrastructure-level multi-model serving instead of BentoML's Python packaging layer.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "network_socket", "model_weight_storage"]
  trust_notes: "Bind HTTP/gRPC/metrics ports to private networks, pin container digests and model repositories, and disable unneeded backends."
evidence:
  - {"id": "ev-001", "claim": "The triton-inference-server/server repository is BSD-3-Clause licensed and describes the Triton Inference Server for multi-framework model serving.", "source_url": "https://github.com/triton-inference-server/server", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "NVIDIA Triton documentation covers model repositories, backends, dynamic batching, and HTTP/gRPC protocols.", "source_url": "https://docs.nvidia.com/deeplearning/triton-inference-server/user-guide/docs/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms triton-inference-server/server latest stable version 2.75.0 (accessed 2026-12-12).","source_url":"https://github.com/triton-inference-server/server/releases/tag/v2.75.0","source_tier":"tier2_registry_advisory","version_scope":"2.75.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:triton: versions.tracked_majors (source: https://github.com/triton-inference-server/server/releases).'
    source_url: https://github.com/triton-inference-server/server/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/triton-inference-server/server/releases?per_page=100&page=1). github releases triton-inference-server/server: major 0 last tag v0.11.0 publishe…'
    source_url: https://api.github.com/repos/triton-inference-server/server/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Container tags must match your CUDA/driver and backend set; pin the exact tritonserver image per GPU host."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  interface: "daemon"
  install_methods: ["docker pull nvcr.io/nvidia/tritonserver:<pinned-tag>", "Helm chart (Kubernetes)"]
  primary_workflows: ["multi-model GPU inference serving", "dynamic batching and concurrent execution", "model repository rollout"]
  config_files: ["model-repository config.pbtxt"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: null
---

# Triton Inference Server

## Overview
NVIDIA Triton Inference Server is a high-performance, multi-framework serving system: a model repository on disk (or object storage) is loaded through framework backends (TensorRT, ONNX Runtime, PyTorch, TensorFlow, and more) and exposed over HTTP/gRPC with dynamic batching, concurrent execution, ensembles, and metrics.

## When to use
- You serve heterogeneous models (TensorRT/ONNX/PyTorch/TF) behind one performant GPU inference server.
- You need dynamic batching, concurrent model execution, and rich metrics in production.

## When to avoid
- You serve only LLMs; vLLM/TGI-class engines optimise that niche better.
- Your team cannot operate GPU containers/driver stacks; managed endpoints fit better.

## Installation and setup
Run the official container with your model repository mounted (pin the image tag to your driver/CUDA):
```bash
docker run --rm --gpus all -p8000:8000 -p8001:8001 -p8002:8002 -v /path/to/model-repository:/models nvcr.io/nvidia/tritonserver:<pinned-tag> tritonserver --model-repository=/models
```

## Configuration and usage
Check server readiness over its HTTP API:
```bash
curl http://localhost:8000/v2/health/ready
```

## Limitations and trade-offs
- Best fit is NVIDIA GPU fleets; CPU-only or non-NVIDIA estates get little advantage.
- Model-repository layout, backend versions, and config.pbtxt discipline are operationally demanding.

## Security and trust
- Keep ports 8000-8002 private or behind an authenticated gateway; Triton has no built-in auth story.
- Load only reviewed model artefacts; backends execute model graphs with host privileges.

## Version notes
- Releases are versioned on GitHub with matched container tags; pin server image, backends, and model repo together.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The triton-inference-server/server repository is BSD-3-Clause licensed and | https://github.com/triton-inference-server/server | 2026-12-11 |
| `ev-002` | NVIDIA Triton documentation | https://docs.nvidia.com/deeplearning/triton-inference-server/user-guide/docs/ | 2026-12-11 |

**Unknowns:** Container tags must match your CUDA/driver and backend set; pin the exact tritonserver image per GPU host. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
