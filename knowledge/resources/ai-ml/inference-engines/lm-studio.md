---
schema_version: "2.0.0"
id: "tech:lm-studio"
record_revision: 2
kind: "developer_tool"
name: "LM Studio"
aliases: ["LMStudio"]
summary: "Free desktop GUI application for discovering, downloading, and running local LLMs with a built-in OpenAI-compatible local server."
primary_category: "ai-ml"
subcategory: "inference-engines"
tags: ["local-first", "local-inference", "desktop", "self-hosted", "llm"]
maintainer:
  name: "LM Studio"
  type: "company"
  url: "https://lmstudio.ai"
links:
  official_site: "https://lmstudio.ai"
  documentation: "https://lmstudio.ai/docs"
  repository: null
  changelog: "https://lmstudio.ai/changelog"
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Free desktop application download from lmstudio.ai; model licences for downloaded weights apply separately."
  status: "unknown"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["HTTP/JSON"]
software_status:
  state: "active"
  replaced_by: null
  note: "Closed-source desktop app (free download); the models it runs keep their own licences."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - {"statement": "You want a graphical local playground to browse, download, benchmark, and chat with open-weight models without CLI setup.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need a headless production serving engine or scriptable cluster deployment; use vLLM, SGLang, or Ollama.", "evidence_ids": ["ev-002"]}
  tradeoffs:
    - {"statement": "Desktop-app convenience trades against server-grade throughput, multi-GPU scheduling, and automation APIs.", "evidence_ids": ["ev-002"]}
relationships:
  - {"target_id": "tech:ollama", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Ollama is the CLI-first local runtime alternative to LM Studio's GUI workflow.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:llama-cpp", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "llama.cpp is the low-level engine local-LLM GUIs commonly wrap.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:huggingface", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "LM Studio discovers and loads local models, many of which are published on Hugging Face Hub.", "status": "conditional", "evidence_ids": ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_read", "filesystem_write", "network_access"]
  trust_notes: "Downloaded models execute locally; verify model licences and sources, and bind the local server to localhost unless you add authentication."
evidence:
  - {"id": "ev-001", "claim": "LM Studio provides installers to download the desktop app for running local models across supported platforms.", "source_url": "https://lmstudio.ai/download", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official LM Studio documentation covers discovering, loading, and serving local models with its built-in server.", "source_url": "https://lmstudio.ai/docs", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "The official LM Studio site presents LM Studio as a desktop application for downloading and running local LLMs."
    source_url: "https://lmstudio.ai"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns: ["Pricing/licence terms for commercial or team use were not verified from the official site in this entry.", "No exact latest-stable version is asserted; the desktop app auto-updates outside package managers."]
spec:
  interface: "gui"
  install_methods: ["direct_download"]
  primary_workflows: ["local-model-discovery", "local-chat", "local-openai-compatible-server", "benchmarking"]
  config_files: ["~/.lmstudio/"]
  offline_capable: true
  ci_integration: false
---

# LM Studio

## Overview
LM Studio is a closed-source desktop application (free download) for running open-weight LLMs locally. It wraps local inference engines (including llama.cpp-based runtimes) in a graphical app for searching and downloading models, chatting with loaded models, tweaking sampler parameters, and exposing a local OpenAI-compatible server for other tools on the same machine.

## When to use
- Developers evaluating open-weight models on their own machine before committing to a serving stack.
- Offline/private experimentation where prompts must never leave the laptop.

## When to avoid
- Headless or GPU-cluster production serving, where vLLM/SGLang/Ollama provide scriptable servers.
- Teams requiring a fully open-source, auditable inference stack.

## Installation and setup
```bash
# Download the installer for your OS from https://lmstudio.ai/download
# Linux/macOS/Windows installers are provided by the official site.
```

## Configuration and usage
```bash
# LM Studio exposes a local OpenAI-compatible server (default port 1234):
curl http://localhost:1234/v1/chat/completions -H "Content-Type: application/json" \
  -d '{"model":"local-model","messages":[{"role":"user","content":"Explain KV caching in one paragraph."}]}'
```

## Limitations and trade-offs
- Desktop GUI workflow; not designed for multi-GPU production serving, autoscaling, or CI deployment.
- Closed-source application, and each downloaded model's licence applies independently.

## Security and trust
- Bind the local server to localhost; do not expose it on a LAN without additional authentication.
- Only download models from sources you trust and check each model's licence before redistribution.

## Version notes
- LM Studio is an unversioned desktop app; no exact latest-stable release is asserted. Download current installers from lmstudio.ai.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official download page | https://lmstudio.ai/download | 2026-12-11 |
| `ev-002` | Official documentation | https://lmstudio.ai/docs | 2026-12-11 |

**Unknowns:** Pricing/licence terms for commercial or team use were not verified from the official site in this entry. No exact latest-stable version is asserted; the desktop app auto-updates outside package managers.
