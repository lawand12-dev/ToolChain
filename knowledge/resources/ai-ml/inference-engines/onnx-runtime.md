---
schema_version: "2.0.0"
id: "tech:onnx-runtime"
record_revision: 1
kind: "library"
name: "ONNX Runtime"
aliases: ["onnxruntime", "ORT"]
summary: "Microsoft MIT-licensed cross-platform inference runtime executing ONNX graphs on CPU, GPU, and accelerators via execution providers."
primary_category: "ai-ml"
subcategory: "inference-engines"
tags: ["open-source", "runtime", "local-inference", "gpu-inference", "python", "cross-platform"]
maintainer:
  name: "Microsoft"
  type: "company"
  url: "https://onnxruntime.ai"
external_ids:
  context7_id: "/microsoft/onnxruntime"
  github_repo: "microsoft/onnxruntime"
  pypi_package: "onnxruntime"
  purl: "pkg:pypi/onnxruntime"
links:
  official_site: "https://onnxruntime.ai"
  documentation: "https://onnxruntime.ai/docs/"
  repository: "https://github.com/microsoft/onnxruntime"
  changelog: "https://github.com/microsoft/onnxruntime/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source runtime; accelerator hardware and cloud compute are billed separately."
  status: "verified"
  evidence_ids: ["ev-002"]
platforms: ["linux", "macos", "windows", "cloud", "edge"]
languages: ["Python", "C++", "C#", "Java"]
software_status:
  state: "active"
  replaced_by: null
  note: "Execution-provider model (CPU, CUDA, TensorRT, CoreML, DirectML, WebGPU) selects hardware acceleration at runtime."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.32.0"
  tracked_majors: [{"major": "1", "status": "current", "released_at": "2019-10-29"}]
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": "2019-10-29"}]
fit:
  use_when:
    - {"statement": "You need to deploy a trained model as a portable ONNX graph across CPU/GPU/edge targets without framework lock-in.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You are training models or need an LLM serving server with batching APIs; export to ONNX and serve with a dedicated engine.", "evidence_ids": ["ev-002"]}
  tradeoffs:
    - {"statement": "Exporting to ONNX can lose framework-specific operators or precision paths, requiring graph surgery and parity tests.", "evidence_ids": ["ev-002"]}
relationships:
  - {"target_id": "tech:transformers", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Hugging Face Optimum exports Transformers models to ONNX for ONNX Runtime.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:llama-cpp", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "llama.cpp provides GGUF-native local LLM inference as an alternative runtime path.", "status": "conditional", "evidence_ids": ["ev-001"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read", "gpu_compute"]
  trust_notes: "ONNX graphs can carry custom operators; load only models you trust and validate inputs even though the runtime is local code."
evidence:
  - {"id": "ev-001", "claim": "ONNX Runtime is Microsoft's MIT-licensed cross-platform ML inferencing and training accelerator on GitHub.", "source_url": "https://github.com/microsoft/onnxruntime", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official ONNX Runtime docs cover inference sessions, execution providers, quantization, and deployment targets.", "source_url": "https://onnxruntime.ai/docs/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms onnxruntime latest stable version 1.32.0 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/onnxruntime/json","source_tier":"tier2_registry_advisory","version_scope":"1.32.0","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (1) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/onnxruntime/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Tracked majors (1) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/onnxruntime/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
unknowns: ["No exact latest-stable version is asserted here; pin the onnxruntime/onnxruntime-gpu build matched to your CUDA stack.", "Per-operator coverage and numeric parity vary by model export path and execution provider."]
spec:
  package_ecosystem: "PyPI"
  package_name: "onnxruntime"
  install_command: "pip install onnxruntime"
  module_formats: ["wheel"]
  runtime_requirements: "CPU wheel by default; onnxruntime-gpu for CUDA execution provider"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# ONNX Runtime

## Overview
ONNX Runtime is Microsoft's MIT-licensed, cross-platform inference runtime for ONNX graphs. Models exported from PyTorch, TensorFlow, or scikit-learn (via ONNX) run through an `InferenceSession` with pluggable execution providers — CPU, CUDA, TensorRT, CoreML, DirectML, WebGPU, and others — sharing one graph format from servers to edge devices. It is a deployment runtime, not a training framework or LLM HTTP server.

## When to use
- Shipping a model to CPU/GPU/edge targets (including browsers) from a single exported graph.
- Inference inside existing services where a lightweight in-process runtime beats a model server.

## When to avoid
- Training-time workflows, or LLM serving needing continuous batching/OpenAI-compatible APIs out of the box (use vLLM/SGLang/TensorRT-LLM).

## Installation and setup
```bash
pip install onnxruntime
# GPU (CUDA execution provider):
pip install onnxruntime-gpu
```

## Configuration and usage
```python
import onnxruntime as ort
import numpy as np

session = ort.InferenceSession("model.onnx", providers=["CPUExecutionProvider"])
inputs = {session.get_inputs()[0].name: np.zeros((1, 4), dtype=np.float32)}
outputs = session.run(None, inputs)
print(outputs[0].shape)
```

## Limitations and trade-offs
- Graph export can drop or approximate unsupported operators; verify numeric parity against the source framework.
- No built-in LLM serving/batching server — you assemble batching, caching, and HTTP serving yourself.

## Security and trust
- Load ONNX files only from trusted sources; custom-operator libraries extend the trusted code base.
- Validate tensor shapes/dtypes at the boundary; a malformed graph is a crash/DoS surface in-process.

## Version notes
- No exact latest-stable version is asserted here. Pin the CPU or GPU wheel matched to your CUDA/driver stack from official releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | https://github.com/microsoft/onnxruntime | 2026-12-11 |
| `ev-002` | Official documentation | https://onnxruntime.ai/docs/ | 2026-12-11 |

**Unknowns:** No exact latest-stable version is asserted here; pin the onnxruntime/onnxruntime-gpu build matched to your CUDA stack. Per-operator coverage and numeric parity vary by model export path and execution provider.
