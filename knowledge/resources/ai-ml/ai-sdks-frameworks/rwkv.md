---
schema_version: "2.0.0"
id: "tech:rwkv"
record_revision: 1
kind: "library"
name: "RWKV"
aliases: ["RWKV-LM"]
summary: "MIT Python implementation of RWKV linear-time recurrent LLMs (RWKV-4/5/6) trainable like Transformers, inferable like RNNs."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source", "python", "llm", "gpu-inference", "local-inference"]
maintainer:
  name: "BlinkDL"
  type: "community"
  url: "https://github.com/BlinkDL"
external_ids:
  github_repo: "BlinkDL/RWKV-LM"
  pypi_package: "rwkv"
  purl: "pkg:pypi/rwkv"
links:
  official_site: null
  documentation: null
  repository: "https://github.com/BlinkDL/RWKV-LM"
  changelog: "https://github.com/BlinkDL/RWKV-LM/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "MIT open-source implementation free to use; GPU infrastructure is separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python", "CUDA"]
software_status:
  state: "active"
  replaced_by: null
  note: "Reference RWKV architecture code and checkpoints (RWKV-4/5/6) with training and inference entry points."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.8.32"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2023-03-01"
fit:
  use_when:
    - {"statement": "You want RNN-speed inference with Transformer-style training for an open-weight LLM you run yourself.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You are researching/fine-tuning RWKV-4/5/6 checkpoints with the reference implementation.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need mainstream ecosystem tooling and serving engines; Transformers models have wider support.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "Your checkpoint needs kernels your GPU/CUDA stack cannot build; verify pairing first.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Constant-memory recurrent inference trades against a niche ecosystem and version-sensitive kernels.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:pytorch", "relation": "requires", "source_version_range": null, "target_version_range": null, "conditions": "RWKV reference training/inference code is implemented in PyTorch.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:transformers", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Recurrent-architecture alternative to mainstream Transformer implementations.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:tokenizers
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read", "network_outbound"]
  trust_notes: "Pin checkpoint and code revisions together, verify hashes, and review any custom CUDA kernel builds before running."
evidence:
  - {"id": "ev-001", "claim": "The BlinkDL/RWKV-LM repository is MIT licensed and presents the RWKV language model implementation.", "source_url": "https://github.com/BlinkDL/RWKV-LM", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The RWKV README documents training and inference workflows for RWKV models.", "source_url": "https://github.com/BlinkDL/RWKV-LM#readme", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms rwkv latest stable version 0.8.32 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/rwkv/json","source_tier":"tier2_registry_advisory","version_scope":"0.8.32","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:rwkv: versions.tracked_majors (source: https://pypi.org/pypi/rwkv/json).'
    source_url: https://pypi.org/pypi/rwkv/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:tokenizers for tech:rwkv: PyPI requires_dist of rwkv@0.8.32: tokenizers>=0.13.2 (source: https://pypi.org/pypi/rwkv/json).'
    source_url: https://pypi.org/pypi/rwkv/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Checkpoint generation (RWKV-4/5/6), kernel, and CUDA pairings vary by release; pin rwkv code with the checkpoint."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "rwkv"
  install_command: "pip install rwkv"
  module_formats: ["python", "wheel", "cuda"]
  runtime_requirements: "Python with PyTorch; GPU recommended, matching CUDA build for fused kernels"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# RWKV

## Overview
RWKV is a family of linear-time recurrent LLMs that train in parallel like Transformers but infer with constant-memory RNN-style state. The BlinkDL/RWKV-LM repository is the reference implementation for RWKV-4/5/6 generations, including training scripts, inference entry points, and published checkpoints in several sizes.

## When to use
- You want RNN-speed inference with Transformer-style training for an open-weight LLM you run yourself.
- You are researching/fine-tuning RWKV-4/5/6 checkpoints with the reference implementation.

## When to avoid
- You need mainstream ecosystem tooling and serving engines; Transformers models have wider support.
- Your checkpoint needs kernels your GPU/CUDA stack cannot build; verify pairing first.

## Installation and setup
Install the rwkv package (or clone the pinned reference repo for training scripts):
```bash
pip install rwkv
```

## Configuration and usage
Run a pinned checkpoint through the reference-style loading pattern:
```python
# Pin the exact RWKV generation/checkpoint from the official repo for your stack.
print("pin checkpoint + rwkv revision together before inference")
```

## Limitations and trade-offs
- Ecosystem around RWKV (serving, quantization, fine-tuning helpers) is far smaller than Transformers'.
- Kernel/CUDA pairings differ by generation; mismatched builds are the common setup failure.

## Security and trust
- Download checkpoints only from official RWKV sources at pinned revisions and verify hashes.
- Treat custom CUDA builds as privileged code; pin code, checkpoint, and torch/CUDA as one set.

## Version notes
- Releases are versioned on GitHub; pin the RWKV generation, code revision, and checkpoint together.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | RWKV-LM repository | https://github.com/BlinkDL/RWKV-LM | 2026-12-11 |
| `ev-002` | RWKV README | https://github.com/BlinkDL/RWKV-LM#readme | 2026-12-11 |

**Unknowns:** Checkpoint generation (RWKV-4/5/6), kernel, and CUDA pairings vary by release; pin rwkv code with the checkpoint. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
