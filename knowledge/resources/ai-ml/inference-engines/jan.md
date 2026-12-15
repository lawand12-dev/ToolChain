---
schema_version: "2.0.0"
id: "tech:jan"
record_revision: 2
kind: "developer_tool"
name: "Jan"
aliases: ["Jan AI"]
summary: "AGPL-3.0-only open-source desktop app for running local LLMs offline with model management and a local OpenAI-compatible server."
primary_category: "ai-ml"
subcategory: "inference-engines"
tags: ["open-source", "local-first", "local-inference", "desktop", "self-hosted", "llm"]
maintainer:
  name: "Jan AI"
  type: "company"
  url: "https://jan.ai"
external_ids:
  github_repo: "jan-ai/jan"
links:
  official_site: "https://jan.ai"
  documentation: "https://jan.ai/docs"
  repository: "https://github.com/jan-ai/jan"
  changelog: "https://github.com/jan-ai/jan/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "AGPL-3.0-only"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "AGPL-3.0-only open-source desktop app free to download; downloaded model licences apply separately."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Desktop local-LLM app with offline chat and an OpenAI-compatible local server; pin app and model revisions."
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
    - {"statement": "You want a graphical offline desktop app to browse, download, and chat with local LLMs.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need a local OpenAI-compatible endpoint for your tools without running a headless server stack.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need headless cluster serving or scriptable multi-GPU deployment; use vLLM, SGLang, or Ollama.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "Your policy cannot accept AGPL-3.0 copyleft obligations for modified redistribution.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Polished offline desktop UX trades against desktop-app limits and AGPL copyleft obligations.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:lm-studio", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Desktop local-LLM GUI alternative with a different licence and workflow focus.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:ollama", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "CLI-first local runtime alternative to Jan's graphical desktop workflow.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:vllm", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Jan is a desktop GUI for local models, while vLLM is a headless engine for serving models at scale.", "status": "conditional", "evidence_ids": ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read_write", "network_socket"]
  trust_notes: "Download installers only from jan.ai or the official repository, verify model sources, and bind any local server to localhost."
evidence:
  - {"id": "ev-001", "claim": "The jan-ai/jan repository is AGPL-3.0 licensed and presents Jan as an open-source local AI desktop application.", "source_url": "https://github.com/jan-ai/jan", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Jan documentation covers installing the desktop app and running local models offline.", "source_url": "https://jan.ai/docs", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Official Jan desktop documentation covers installing the Jan desktop app and using local models offline.", "source_url": "https://jan.ai/docs/desktop", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-15"}
unknowns:
  - "Supported model formats, local-server options, and GPU backends vary by app release; pin app and model revisions together."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  interface: "gui"
  install_methods: ["direct_download"]
  primary_workflows: ["local-model-discovery", "offline-chat", "local-openai-compatible-server"]
  config_files: ["Jan app data folder (app-managed)"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Jan

## Overview
Jan is an open-source desktop application for running large language models locally: browse and download models, chat fully offline, and optionally expose an OpenAI-compatible local server for other tools. It targets the same local-first niche as LM Studio but as an AGPL-licensed open-source app rather than a CLI-first runtime.

## When to use
- You want a graphical offline desktop app to browse, download, and chat with local LLMs.
- You need a local OpenAI-compatible endpoint for your tools without running a headless server stack.

## When to avoid
- You need headless cluster serving or scriptable multi-GPU deployment; use vLLM, SGLang, or Ollama.
- Your policy cannot accept AGPL-3.0 copyleft obligations for modified redistribution.

## Installation and setup
Download the installer for your OS from jan.ai (Linux, macOS, or Windows):
```bash
# Download the Jan installer from https://jan.ai and install the app
```

## Configuration and usage
After installing, download a model in the app and chat offline; tools can call its local server:
```bash
curl http://localhost:1337/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{"model":"<loaded-model>","messages":[{"role":"user","content":"Say hello in one line."}]}'
```

## Limitations and trade-offs
- Desktop single-user workflow: no built-in multi-user tenancy, scheduling, or cluster serving.
- Model and backend support follows app releases; pin the app version with each model you standardize on.

## Security and trust
- Keep the local server on localhost; do not expose it unauthenticated on shared networks.
- Verify downloaded model files and read each model's licence before redistribution.

## Version notes
- Desktop app is unversioned in this record; pin the Jan app release and model revision together at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Jan repository | https://github.com/jan-ai/jan | 2026-12-11 |
| `ev-002` | Jan documentation | https://jan.ai/docs | 2026-12-11 |

**Unknowns:** Supported model formats, local-server options, and GPU backends vary by app release; pin app and model revisions together. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
