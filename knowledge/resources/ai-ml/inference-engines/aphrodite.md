---
schema_version: "2.0.0"
id: "tech:aphrodite"
record_revision: 2
kind: "library"
name: "Aphrodite Engine"
aliases: ["Aphrodite", "aphrodite-engine"]
summary: "Python LLM serving engine forked from vLLM by Predibase, offering OpenAI-compatible serving for open-weight models with continuous batching on GPUs."
primary_category: "ai-ml"
subcategory: "inference-engines"
tags: ["open-source", "self-hosted", "gpu-inference", "llm-api", "local-inference", "python"]
maintainer:
  name: "Predibase"
  type: "company"
  url: "https://predibase.com"
external_ids:
  github_repo: "Predibase/Aphrodite-Engine"
  pypi_package: "aphrodite-engine"
  purl: "pkg:pypi/aphrodite-engine"
links:
  official_site: null
  documentation: "https://pypi.org/project/aphrodite-engine/"
  repository: "https://github.com/Predibase/Aphrodite-Engine"
  changelog: "https://github.com/Predibase/Aphrodite-Engine/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 serving engine free to self-host; GPU infrastructure and model-weight licences are separate."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "cloud"]
languages: ["Python"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Fork of the vLLM serving lineage; verify current upstream activity and release cadence before adopting for new production systems."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.25.0"
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": "2023-09-28"}]
fit:
  use_when:
    - {"statement": "You want a vLLM-like OpenAI-compatible serving engine from the Aphrodite codebase for supported models.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You are evaluating or maintaining workloads already built on Aphrodite Engine.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You are choosing a new production inference engine and prefer the actively developed upstream vLLM or SGLang.", "evidence_ids": ["ev-001"]}
    - {"statement": "Your model or quantisation path needs features only in current upstream serving engines.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Familiar vLLM-style APIs trade against fork-maintenance risk and possible drift from upstream features and fixes.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:vllm", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Aphrodite forked the vLLM serving lineage; vLLM is the upstream actively developed alternative.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:sglang", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Alternative GPU serving engine for open-weight models with a different runtime and feature focus.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:huggingface", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Aphrodite serves open-weight models distributed through Hugging Face Hub.", "status": "conditional", "evidence_ids": ["ev-001"]}
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "network_socket", "model_weight_storage"]
  trust_notes: "Place the API server behind authentication or localhost binding, pin package and model revisions, and avoid trust-remote-code on unreviewed checkpoints."
evidence:
  - {"id": "ev-001", "claim": "Aphrodite Engine repository is Apache-2.0 licensed and describes a vLLM-derived serving engine for LLMs.", "source_url": "https://github.com/Predibase/Aphrodite-Engine", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Aphrodite releases page lists versioned engine releases derived from the vLLM serving lineage.", "source_url": "https://github.com/Predibase/Aphrodite-Engine/releases", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms aphrodite-engine latest stable version 0.25.0 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/aphrodite-engine/json","source_tier":"tier2_registry_advisory","version_scope":"0.25.0","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (0) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/aphrodite-engine/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
unknowns:
  - "Current maintenance activity and feature parity with upstream vLLM were not asserted; check the releases page before new adoption."
  - "Supported models and the exact CLI flags vary by engine version and were not pinned here."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "aphrodite-engine"
  install_command: "pip install aphrodite-engine"
  module_formats: ["wheel", "python"]
  runtime_requirements: "Linux GPU Python environment matched to the pinned aphrodite-engine release and CUDA stack"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Aphrodite Engine

## Overview
Aphrodite Engine is a high-throughput LLM serving engine forked from the vLLM lineage by Predibase. It serves open-weight models behind an OpenAI-compatible API with continuous batching and GPU acceleration, following the operational model of its upstream sibling.

## When to use
- Maintaining or evaluating existing Aphrodite-based serving deployments.
- Trying a vLLM-style serving API where Aphrodite's supported features match your model.

## When to avoid
- Greenfield production inference where upstream vLLM or SGLang maintenance is the safer default.
- Desktop inference without dedicated GPUs, where Ollama or llama.cpp fits better.

## Installation and setup
Install the pinned Python package into a CUDA-matched Linux environment:
```bash
pip install aphrodite-engine
```

## Configuration and usage
Launch the OpenAI-compatible server for a model (verify flags for your pinned version):
```bash
# Launch an OpenAI-compatible server (replace the model id; pin versions in production):
python -m aphrodite.entrypoints.openai.api_server --model <model-id> --host 127.0.0.1 --port 8000
```

## Limitations and trade-offs
- Fork drift: features, model support, and security fixes may lag upstream vLLM; budget for carrying patches.
- GPU/CUDA environment matching dominates setup friction, as with other Python serving engines.

## Security and trust
- Bind the server to localhost or a private network and add authentication before any shared exposure.
- Pin aphrodite-engine and model revisions; never enable remote-code loading for unreviewed checkpoints.

## Version notes
- Releases are versioned on GitHub and PyPI; confirm the latest maintained release and its upstream base before adopting.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Aphrodite Engine GitHub repository | https://github.com/Predibase/Aphrodite-Engine | 2026-12-11 |
| `ev-002` | Aphrodite Engine releases | https://github.com/Predibase/Aphrodite-Engine/releases | 2026-12-11 |

**Unknowns:** Current maintenance activity and feature parity with upstream vLLM were not asserted; check the releases page before new adoption. Supported models and the exact CLI flags vary by engine version and were not pinned here. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
