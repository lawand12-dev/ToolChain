---
schema_version: "2.0.0"
id: "tech:koboldcpp"
record_revision: 2
kind: "developer_tool"
name: "KoboldCpp"
aliases: []
summary: "Self-contained local text-generation application bundling llama.cpp-derived inference for chat, roleplay, and story generation."
primary_category: "ai-ml"
subcategory: "inference-engines"
tags: ["local-first", "local-inference", "self-hosted", "desktop", "llm"]
maintainer:
  name: "KoboldAI Project"
  type: "community"
  url: "https://koboldai.org"
external_ids:
  github_repo: "LostRuins/KoboldCpp"
links:
  official_site: "https://koboldai.org"
  documentation: https://koboldcpp.net
  repository: "https://github.com/LostRuins/KoboldCpp"
  changelog: "https://github.com/LostRuins/KoboldCpp/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "AGPL-3.0"
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "free"
  summary: "Free download of the KoboldCpp application; model licences for downloaded weights apply separately."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["C++", "Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Single-binary local app (release builds) wrapping llama.cpp-class engines with a Kobold web UI and API."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: 1.126.2
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": null}]
fit:
  use_when:
    - {"statement": "You want a double-click local app for chat/story generation with GGUF-class models and sampler controls.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need a local text-generation UI/API on CPU or GPU without assembling a serving stack.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need cluster-grade LLM serving throughput; use vLLM or SGLang in production.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need a tidy multi-user service with auth and tenancy built in.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Single-binary convenience and rich generation controls trade against a hobbyist-scale ops surface.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:lm-studio", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Desktop local-LLM app alternative with a Kobold-generation-oriented workflow.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:llama-cpp", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "KoboldCpp builds its inference on llama.cpp-derived engines and GGUF models.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: "tech:ollama"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both run local language models; KoboldCpp ships a bundled UI while Ollama exposes a model runtime and API."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read_write", "network_socket"]
  trust_notes: "Download release builds only from the official repository, keep the UI/API bound to localhost for private chats, and verify model files."
evidence:
  - {"id": "ev-001", "claim": "The LostRuins/KoboldCpp repository provides KoboldCpp as a self-contained local text-generation application.", "source_url": "https://github.com/LostRuins/KoboldCpp", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The KoboldCpp README documents running local models with its UI and generation settings.", "source_url": "https://github.com/LostRuins/KoboldCpp#readme", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official LostRuins/KoboldCpp release v1.126.2 confirms latest stable version 1.126.2 published 2026-12-04.", source_url: "https://github.com/LostRuins/koboldcpp/releases/tag/v1.126.2", source_tier: "tier1_official_primary", version_scope: "1.126.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official LostRuins/KoboldCpp repository documents local text-generation with its bundled UI."
    source_url: "https://github.com/LostRuins/koboldcpp"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official LostRuins/KoboldCpp releases page publishes the 1.x release history."
    source_url: "https://github.com/LostRuins/koboldcpp/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Ollama site describes Ollama as a local runtime for large language models."
    source_url: "https://ollama.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact licence terms for the combined application were not pinned to an SPDX identifier in this record."
  - "Supported model formats and GPU backends vary by release build; pin the release you tested."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  interface: "gui"
  install_methods: ["direct_download", "git_clone"]
  primary_workflows: ["local-model-chat", "text-generation", "story-generation"]
  config_files: ["koboldcpp launch arguments"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# KoboldCpp

## Overview
KoboldCpp is a self-contained local application for text generation (chat, roleplay, and story writing) built around llama.cpp-derived inference engines. Release builds bundle the engine, sampler controls, and the Kobold web interface into one executable, so a downloaded GGUF-class model becomes usable without installing a separate serving stack.

## When to use
- You want a double-click local app for chat/story generation with GGUF-class models and sampler controls.
- You need a local text-generation UI/API on CPU or GPU without assembling a serving stack.

## When to avoid
- You need cluster-grade LLM serving throughput; use vLLM or SGLang in production.
- You need a tidy multi-user service with auth and tenancy built in.

## Installation and setup
Download a release build for your platform, or clone and build from source:
```bash
git clone https://github.com/LostRuins/KoboldCpp
```

## Configuration and usage
Launch the app against a local model file (bound to localhost by default):
```bash
./koboldcpp-launcher --model <path-to-model.gguf> --port 5001
```

## Limitations and trade-offs
- Consumer-desktop workflow: single-user local app, not a multi-tenant serving platform.
- Bundled engine builds age quickly; pin the release build matched to your model format and GPU backend.

## Security and trust
- Keep the web UI/API on localhost unless you add your own authentication in front of it.
- Only load model files from trusted sources; verify release binaries from the official repository.

## Version notes
- Release builds are unversioned as a product here; pin the exact KoboldCpp release build and model file revision you tested.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | KoboldCpp repository | https://github.com/LostRuins/KoboldCpp | 2026-12-11 |
| `ev-002` | KoboldCpp README | https://github.com/LostRuins/KoboldCpp#readme | 2026-12-11 |

**Unknowns:** Exact licence terms for the combined application were not pinned to an SPDX identifier in this record. Supported model formats and GPU backends vary by release build; pin the release you tested. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
