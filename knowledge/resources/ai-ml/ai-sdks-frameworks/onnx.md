---
schema_version: "2.0.0"
id: "tech:onnx"
record_revision: 1
kind: "library"
name: "ONNX"
aliases: ["Open Neural Network Exchange"]
summary: "MIT open standard and Python tooling for defining ML models in a portable graph format runnable across frameworks."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source", "open-standard", "python", "cross-platform"]
maintainer:
  name: "ONNX Community"
  type: "foundation"
  url: "https://onnx.ai"
external_ids:
  github_repo: "microsoft/onnx"
  pypi_package: "onnx"
  purl: "pkg:pypi/onnx"
links:
  official_site: "https://onnx.ai"
  documentation: "https://onnx.ai/onnx/intro/"
  repository: "https://github.com/microsoft/onnx"
  changelog: "https://github.com/microsoft/onnx/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "MIT open-source standard and tooling free to use; ONNX Runtime and hardware are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "ios", "android", "cloud"]
languages: ["Python", "C++", "Protocol Buffers"]
software_status:
  state: "active"
  replaced_by: null
  note: "Model interchange format + checker/converter tooling (onnx Python package); runtimes such as ONNX Runtime execute graphs."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.23.2"
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": "2017-12-04"}]
fit:
  use_when:
    - {"statement": "You need to export a trained model once and run it across frameworks, runtimes, or operating systems.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want a vendor-neutral graph IR with a checker for validating exported models in CI.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You train and serve inside one framework only; native checkpoints avoid export friction.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "Your model uses operators your target runtime does not support; export needs graph surgery.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Portability across runtimes trades against exporter gaps and operator-coverage differences per runtime.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:onnx-runtime", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "ONNX Runtime executes ONNX-format graphs produced/exported with this tooling.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:pytorch", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "PyTorch models are commonly exported to ONNX for portable deployment.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:protobuf
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write"]
  trust_notes: "Treat .onnx files as data to be checked before loading: run onnx.checker and load only pinned, trusted graphs."
evidence:
  - {"id": "ev-001", "claim": "The microsoft/onnx repository is MIT licensed and presents ONNX as an open format for ML models.", "source_url": "https://github.com/microsoft/onnx", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "ONNX documentation introduces the format, graph IR, and Python tooling for working with models.", "source_url": "https://onnx.ai/onnx/intro/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms onnx latest stable version 1.23.2 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/onnx/json","source_tier":"tier2_registry_advisory","version_scope":"1.23.2","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (1) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/onnx/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:onnx: PyPI requires_dist of onnx@1.23.2: numpy>=1.23.2 (source: https://pypi.org/pypi/onnx/json).'
    source_url: https://pypi.org/pypi/onnx/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:protobuf for tech:onnx: PyPI requires_dist of onnx@1.23.2: protobuf>=6.31.1 (source: https://pypi.org/pypi/onnx/json).'
    source_url: https://pypi.org/pypi/onnx/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pillow for tech:onnx: PyPI requires_dist of onnx@1.23.2: Pillow>=12.2.0; extra == "reference" (source: https://pypi.org/pypi/onnx/json).'
    source_url: https://pypi.org/pypi/onnx/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Opset versions and operator coverage vary by exporter/runtime pair; pin onnx, exporter, runtime, and opset together."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "onnx"
  install_command: "pip install onnx"
  module_formats: ["python", "wheel", "protobuf"]
  runtime_requirements: "Python with numpy/protobuf from the wheel; runtime execution needs ONNX Runtime or equivalent"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# ONNX

## Overview
ONNX (Open Neural Network Exchange) is an open standard and Python toolkit for representing ML models as portable computational graphs. Frameworks export trained models to `.onnx` graphs, the checker validates them, and runtimes such as ONNX Runtime or TensorRT execute the same graph across CPU, GPU, mobile, and cloud targets.

## When to use
- You need to export a trained model once and run it across frameworks, runtimes, or operating systems.
- You want a vendor-neutral graph IR with a checker for validating exported models in CI.

## When to avoid
- You train and serve inside one framework only; native checkpoints avoid export friction.
- Your model uses operators your target runtime does not support; export needs graph surgery.

## Installation and setup
Install the onnx Python package for export/check tooling:
```bash
pip install onnx
```

## Configuration and usage
Validate an exported graph before handing it to a runtime:
```python
import onnx

model = onnx.load("model.onnx")
onnx.checker.check_model(model)
print([node.op_type for node in model.graph.node][:5])
```

## Limitations and trade-offs
- Export coverage is uneven: custom ops and dynamic shapes often need workarounds per framework/runtime.
- Opset/runtime version skew is a common silent-failure source; pin the whole export chain.

## Security and trust
- Run the ONNX checker on third-party graphs and load only pinned revisions you trust.
- Remember the format is data, not code: execution safety depends on the runtime loading it.

## Version notes
- Releases are versioned on GitHub/PyPI; pin onnx with exporter, opset, and runtime versions together.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | ONNX repository | https://github.com/microsoft/onnx | 2026-12-11 |
| `ev-002` | ONNX introduction docs | https://onnx.ai/onnx/intro/ | 2026-12-11 |

**Unknowns:** Opset versions and operator coverage vary by exporter/runtime pair; pin onnx, exporter, runtime, and opset together. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
