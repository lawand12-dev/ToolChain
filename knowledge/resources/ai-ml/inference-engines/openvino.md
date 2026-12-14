---
schema_version: "2.0.0"
id: "tech:openvino"
record_revision: 1
kind: "library"
name: "OpenVINO"
aliases: ["OpenVINO toolkit", "openvino"]
summary: "Apache-2.0 Intel inference toolkit for optimising and running deep-learning models efficiently on CPU, GPU, and NPU hardware."
primary_category: "ai-ml"
subcategory: "inference-engines"
tags: ["open-source", "python", "cross-platform", "local-inference", "quantization"]
maintainer:
  name: "Intel"
  type: "company"
  url: "https://www.intel.com"
external_ids:
  github_repo: "openvinotoolkit/openvino"
  pypi_package: "openvino"
  purl: "pkg:pypi/openvino"
links:
  official_site: null
  documentation: "https://docs.openvino.ai"
  repository: "https://github.com/openvinotoolkit/openvino"
  changelog: "https://github.com/openvinotoolkit/openvino/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source toolkit free to use; the Intel hardware you run it on is your own infrastructure."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python", "C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hardware-optimised inference runtime (IR conversion, OVMS serving, NNCF quantisation) centred on Intel CPU/GPU/NPU targets."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2026.5.1"
  lts: null
  tracked_majors:
    - major: '2021'
      status: eol
      released_at: '2021-03-23'
    - major: '2022'
      status: unknown
      released_at: '2022-03-22'
    - major: '2023'
      status: unknown
      released_at: '2023-05-31'
    - major: '2024'
      status: unknown
      released_at: '2024-03-06'
    - major: '2025'
      status: unknown
      released_at: '2025-02-06'
    - major: '2026'
      status: current
      released_at: '2026-02-23'
fit:
  use_when:
    - {"statement": "You deploy models on Intel CPU/GPU/NPU hardware and need optimised inference beyond a generic runtime.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need model conversion (e.g. ONNX/PyTorch to OpenVINO IR), quantisation, or an OpenVINO Model Server deployment.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "Your fleet is NVIDIA datacenter GPUs needing maximum LLM throughput; TensorRT-LLM/vLLM target that path.", "evidence_ids": ["ev-002"]}
    - {"statement": "You only need portable ONNX execution everywhere; ONNX Runtime is the cross-vendor default.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Intel-hardware optimisation and tooling trade against device-specific tuning and version-matched IR/runtime pinning.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:onnx", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "ONNX models are converted to OpenVINO IR for optimised Intel-device inference.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:onnx-runtime", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Cross-vendor ONNX inference alternative to OpenVINO's Intel-optimised runtime.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:pytorch", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "PyTorch models are exported/converted into OpenVINO IR for deployment.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read_write", "network_socket"]
  trust_notes: "Pin openvino runtime with the exact converted IR artefact, verify model hashes, and treat converted graphs from untrusted sources as untrusted code."
evidence:
  - {"id": "ev-001", "claim": "The openvinotoolkit/openvino repository is Apache-2.0 licensed and presents OpenVINO as an inference toolkit for optimising deep-learning models.", "source_url": "https://github.com/openvinotoolkit/openvino", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "OpenVINO documentation covers model conversion to IR, inference on devices, quantisation, and deployment options.", "source_url": "https://docs.openvino.ai", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms openvino latest stable version 2026.5.1 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/openvino/json","source_tier":"tier2_registry_advisory","version_scope":"2026.5.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:openvino: versions.tracked_majors (source: https://pypi.org/pypi/openvino/json).'
    source_url: https://pypi.org/pypi/openvino/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:openvino: PyPI requires_dist of openvino@2026.5.1: numpy<2.6.0,>=1.16.6 (source: https://pypi.org/pypi/openvino/json).'
    source_url: https://pypi.org/pypi/openvino/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/openvino/json). pypi releases: major 2021 last published 2021-11-17; major 2023 first published 2023-05-31; zero publishes since'
    source_url: https://pypi.org/pypi/openvino/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Supported devices, operators, and conversion paths vary by OpenVINO release; pin runtime, converted IR, and device drivers as one tested set."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "openvino"
  install_command: "pip install openvino"
  module_formats: ["python", "wheel", "native"]
  runtime_requirements: "Python with a matching OpenVINO runtime build for your target device; pin converted IR and drivers together"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# OpenVINO

## Overview
OpenVINO is Intel's Apache-2.0 toolkit for optimising and running deep-learning inference efficiently, especially on Intel CPU, integrated GPU, and NPU hardware. It converts frameworks such as ONNX and PyTorch into OpenVINO IR, compiles graphs for a target device, and ships quantisation (NNCF) and serving (OpenVINO Model Server) tooling around the runtime.

## When to use
- You deploy models on Intel CPU/GPU/NPU hardware and need optimised inference beyond a generic runtime.
- You need model conversion (e.g. ONNX/PyTorch to OpenVINO IR), quantisation, or an OpenVINO Model Server deployment.

## When to avoid
- Your fleet is NVIDIA datacenter GPUs needing maximum LLM throughput; TensorRT-LLM/vLLM target that path.
- You only need portable ONNX execution everywhere; ONNX Runtime is the cross-vendor default.

## Installation and setup
Install the PyPI wheel for your platform/device:
```bash
pip install openvino
```

## Configuration and usage
Compile a converted IR model for a named device and run one inference:
```python
from openvino import Core

core = Core()
model = core.read_model("model.xml")  # OpenVINO IR from your conversion step
compiled = core.compile_model(model, "CPU")
result = compiled({"input": tensor})
print(result)
```

## Limitations and trade-offs
- Best performance is device-specific; an IR tuned for one Intel target may not be optimal (or supported) on another vendor's hardware.
- Runtime, converted IR, and drivers must move together — version skew is the most common deployment failure.

## Security and trust
- Load only IR artefacts you converted or verified by hash; graphs can embed arbitrary operator behaviour.
- Pin wheels and drivers per deployment target, and bind any model-server endpoint to trusted networks.

## Version notes
- Releases are versioned on GitHub/PyPI; pin openvino with the converted IR and device-driver versions from the same release train.
- Conversion tooling (frontend/NNCF) evolves per release — re-convert and re-benchmark models on upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | OpenVINO repository | https://github.com/openvinotoolkit/openvino | 2026-12-11 |
| `ev-002` | OpenVINO documentation | https://docs.openvino.ai | 2026-12-11 |

**Unknowns:** Supported devices, operators, and conversion paths vary by OpenVINO release; pin runtime, converted IR, and device drivers as one tested set. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
