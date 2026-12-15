---
schema_version: "2.0.0"
id: "tech:h2ogpt"
record_revision: 2
kind: "developer_tool"
name: "h2oGPT"
aliases: ["h2oGPT (H2O.ai)"]
summary: "Apache-2.0 enterprise GenAI chat application for private document/data Q&A with local LLMs, RAG, agents, and a Python API."
primary_category: "ai-ml"
subcategory: "inference-engines"
tags: ["open-source", "python", "self-hosted", "llm", "rag", "local-inference"]
maintainer:
  name: "H2O.ai"
  type: "company"
  url: "https://h2o.ai"
external_ids:
  github_repo: "h2oAI/h2ogpt"
links:
  official_site: "https://h2o.ai"
  documentation: "https://github.com/h2oAI/h2ogpt/blob/HEAD/README.md"
  repository: "https://github.com/h2oAI/h2ogpt"
  changelog: "https://github.com/h2oAI/h2ogpt/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source application free to self-host; enterprise support and GPU infrastructure are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Full-document chat application (upload files, RAG over them, local/cloud LLMs, agents) rather than a bare inference engine."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.2.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2024-03-02"
fit:
  use_when:
    - {"statement": "You need a ready-made private chat UI over uploaded documents/data with local LLM inference and RAG.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want an Apache-2.0 GenAI application with agents, summarisation/extraction, and a programmatic API out of the box.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You only need a high-throughput model-serving API; h2oGPT is an application layer, use vLLM/SGLang underneath.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "Your workload is large-scale multi-user production chat; you will need your own auth, scaling, and tenancy around it.", "evidence_ids": ["ev-002"]}
  tradeoffs:
    - {"statement": "Complete document-chat application trades against a large opinionated surface (UI, agents, ingestion) to operate and secure.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:gradio", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "h2oGPT's chat interface is built on the Gradio UI framework.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:ollama", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Local model backends can be served through Ollama-style local inference endpoints.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:langchain", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "h2oGPT document chat can build on LangChain loaders and vector stores in retrieval-augmented workflows.", "status": "conditional", "evidence_ids": ["ev-002"]}
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read_write", "network_socket"]
  trust_notes: "Uploaded documents and prompts are sensitive local data; run only on trusted networks, scope any cloud-LLM keys per deployment, and pin model revisions."
evidence:
  - {"id": "ev-001", "claim": "The h2oAI/h2ogpt repository is Apache-2.0 licensed and presents h2oGPT as a private GenAI chat application over documents and data.", "source_url": "https://github.com/h2oAI/h2ogpt", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The h2oGPT README documents installing and launching the application with local/cloud models, document-chat modes, and API usage.", "source_url": "https://github.com/h2oAI/h2ogpt#readme", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"Official h2oAI/h2ogpt release 0.2.1 confirms latest stable version 0.2.1.","source_url":"https://github.com/h2oAI/h2ogpt/releases/tag/0.2.1","source_tier":"tier1_official_primary","version_scope":"0.2.1","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official h2oAI/h2ogpt releases page publishes the 0.x release history used for tracked majors.'
    source_url: https://github.com/h2oAI/h2ogpt/releases
    source_tier: tier1_official_primary
    version_scope: 0.x
    observed_at: "2026-12-15"
unknowns:
  - "Supported base models, launch flags, and ingestion formats evolve across releases; pin h2ogpt with the exact model backend and test document-chat modes."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  interface: "browser"
  install_methods: ["git clone + pip install -r requirements.txt", "docker"]
  primary_workflows: ["upload documents and chat with them (RAG)", "run local/cloud LLM chat and agent tasks", "summarise and extract from uploaded files"]
  ci_integration: null
  offline_capable: true
---

# h2oGPT

## Overview
h2oGPT is H2O.ai's Apache-2.0 private GenAI application: a browser chat interface where users upload documents and data sources and chat with them using local or cloud LLMs, with retrieval, agents, summarisation, and extraction built in. It is a complete application (not just an inference engine), typically backed by a separately served open-weight model.

## When to use
- You need a ready-made private chat UI over uploaded documents/data with local LLM inference and RAG.
- You want an Apache-2.0 GenAI application with agents, summarisation/extraction, and a programmatic API out of the box.

## When to avoid
- You only need a high-throughput model-serving API; h2oGPT is an application layer, use vLLM/SGLang underneath.
- Your workload is large-scale multi-user production chat; you will need your own auth, scaling, and tenancy around it.

## Installation and setup
Clone the repository and install its Python environment (or use the documented Docker deployment):
```bash
git clone https://github.com/h2oAI/h2ogpt.git
cd h2ogpt && pip install -r requirements.txt
```

## Configuration and usage
Launch the chat application against one pinned local model/backend:
```bash
python generate.py --base_model=<pinned-model-id> --chatbot_type=smart_chatbot
```

## Limitations and trade-offs
- Broad application surface (ingestion, chunking, agents, multiple backends) is powerful but heavy to configure, update, and secure.
- Retrieval quality depends on how well your documents chunk/embed; benchmark document-chat answers, not just model choice.

## Security and trust
- Uploaded files may contain regulated data: keep the app on trusted networks and review any cloud-LLM egress before enabling it.
- Pin model revisions and dependency versions; treat uploaded files as untrusted parser input.

## Version notes
- Releases are versioned on GitHub; pin h2ogpt with its model backend and rebuild the environment per release.
- Launch flags, supported models, and UI modes change between releases — re-check the pinned release README.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | h2oGPT repository | https://github.com/h2oAI/h2ogpt | 2026-12-11 |
| `ev-002` | h2oGPT README | https://github.com/h2oAI/h2ogpt#readme | 2026-12-11 |

**Unknowns:** Supported base models, launch flags, and ingestion formats evolve across releases; pin h2ogpt with the exact model backend and test document-chat modes. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
