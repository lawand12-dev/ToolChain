---
schema_version: "2.0.0"
id: "tech:localai"
record_revision: 2
kind: "developer_tool"
name: "LocalAI"
aliases: []
summary: "MIT self-hosted OpenAI-compatible local AI server for running LLMs and other models on consumer hardware without cloud."
primary_category: "ai-ml"
subcategory: "inference-engines"
tags: ["open-source", "self-hosted", "local-inference", "local-first", "llm-api", "api-first"]
maintainer:
  name: "LocalAI Project"
  type: "community"
  url: "https://localai.io"
external_ids:
  github_repo: "mudler/LocalAI"
links:
  official_site: "https://localai.io"
  documentation: "https://localai.io/docs/"
  repository: "https://github.com/mudler/LocalAI"
  changelog: "https://github.com/mudler/LocalAI/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "MIT open-source server free to self-host; GPU infrastructure is separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Go", "Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Drop-in local OpenAI-compatible server with pluggable backends (llama.cpp-class and others); pin image and model revisions."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "5.2.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2023-05-23'
    - major: '2'
      status: unknown
      released_at: '2023-12-04'
    - major: '3'
      status: unknown
      released_at: '2025-06-19'
    - major: '4'
      status: unknown
      released_at: '2026-03-14'
    - major: '5'
      status: current
      released_at: '2026-11-18'
fit:
  use_when:
    - {"statement": "You want any OpenAI client to talk to models on your own hardware through one local endpoint.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need a self-hosted local API server (Docker or binary) rather than a desktop chat app only.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need maximum multi-GPU serving throughput; vLLM/SGLang are production engines, not local gateways.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You only want a graphical chat playground; LM Studio or Jan are simpler desktop apps.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "One OpenAI-compatible local surface over many backends trades against backend/version coordination complexity.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:ollama", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "CLI-first local model runner alternative to this OpenAI-compatible local server.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:llama-cpp", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "LocalAI commonly serves GGUF models through llama.cpp-class backends.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "LocalAI documents Docker Compose installation and docker compose up deployment."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "network_socket", "filesystem_read_write"]
  trust_notes: "Bind the API to localhost or put authentication in front of it, pin container images, and load only trusted model files."
evidence:
  - {"id": "ev-001", "claim": "The mudler/LocalAI repository is MIT licensed and presents LocalAI as a local OpenAI-compatible AI server.", "source_url": "https://github.com/mudler/LocalAI", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "LocalAI documentation covers running its local API server and loading models backends support.", "source_url": "https://localai.io/docs/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official mudler/LocalAI release v5.2.0 confirms latest stable version 5.2.0.", source_url: "https://github.com/mudler/LocalAI/releases/tag/v5.2.0", source_tier: "tier1_official_primary", version_scope: "5.2.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official mudler/LocalAI releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/mudler/LocalAI/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official mudler/LocalAI releases page lists versioned releases."
    source_url: "https://github.com/mudler/LocalAI/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official LocalAI README shows installing with a Docker Compose file and running docker compose up -d, keeping models and settings in named volumes."
    source_url: "https://github.com/mudler/LocalAI"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Backend support (chat, embeddings, speech, vision) varies by release and model; pin the image and model revisions together."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  interface: "daemon"
  install_methods: ["docker", "direct_download"]
  primary_workflows: ["openai-compatible-local-api", "model-download-and-serve", "local-chat"]
  config_files: ["models/", "config/"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# LocalAI

## Overview
LocalAI is a self-hosted server that exposes an OpenAI-compatible API for models running on your own hardware, with pluggable backends for LLMs and other modalities. You run it as a Docker container or binary, download or mount model files, and point existing OpenAI SDK clients at localhost — cloud APIs become replaceable with a local endpoint.

## When to use
- You want any OpenAI client to talk to models on your own hardware through one local endpoint.
- You need a self-hosted local API server (Docker or binary) rather than a desktop chat app only.

## When to avoid
- You need maximum multi-GPU serving throughput; vLLM/SGLang are production engines, not local gateways.
- You only want a graphical chat playground; LM Studio or Jan are simpler desktop apps.

## Installation and setup
Run the pinned container image (or download a release binary) and mount a models directory:
```bash
docker run -p 8080:8080 -v ./models:/models quay.io/go-skynet/local-ai:<pinned-version>
```

## Configuration and usage
Call the local server with any OpenAI-compatible client:
```bash
curl http://localhost:8080/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{"model":"<loaded-model>","messages":[{"role":"user","content":"Draft a one-line summary."}]}'
```

## Limitations and trade-offs
- Backend coverage differs per model type and release; not every model runs everywhere LocalAI runs.
- Local endpoint ships without production tenancy features; put your own auth/rate controls in front for sharing.

## Security and trust
- Default-bind to localhost; never expose an unauthenticated model server on a public interface by accident.
- Pin container digests and model revisions; the server executes local model backends with your permissions.

## Version notes
- Releases are versioned on GitHub; pin the LocalAI image/binary version with backend and model revisions as one set.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | LocalAI repository | https://github.com/mudler/LocalAI | 2026-12-11 |
| `ev-002` | LocalAI documentation | https://localai.io/docs/ | 2026-12-11 |

**Unknowns:** Backend support (chat, embeddings, speech, vision) varies by release and model; pin the image and model revisions together. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
