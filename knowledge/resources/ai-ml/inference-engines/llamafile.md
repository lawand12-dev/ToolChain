---
schema_version: "2.0.0"
id: "tech:llamafile"
record_revision: 2
kind: "developer_tool"
name: "llamafile"
aliases: ["llamafile"]
summary: "Apache-2.0 single-file executable bundling an LLM (llama.cpp) plus runtime to run locally with one command."
primary_category: "ai-ml"
subcategory: "inference-engines"
tags: ["open-source", "local-inference", "self-hosted", "cli-first", "cross-platform"]
maintainer:
  name: "Mozilla AI"
  type: "company"
  url: "https://www.mozilla.ai"
external_ids:
  github_repo: "mozilla-ai/llamafile"
  purl: "pkg:github/mozilla-ai/llamafile"
links:
  official_site: null
  documentation: "https://docs.mozilla.ai/llamafile/getting-started/pre-built-llamafiles"
  repository: "https://github.com/mozilla-ai/llamafile"
  changelog: "https://github.com/mozilla-ai/llamafile/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source project; individual model weights packaged in llamafiles carry their own licences."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["C++", "C"]
software_status:
  state: "active"
  replaced_by: null
  note: "One executable file containing weights and llama.cpp runtime (Cosmopolitan build) that runs/serves a model with no install step."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.10.7"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2023-11-20"
fit:
  use_when:
    - {"statement": "You want to run or share one LLM as a single executable file with no runtime installation on the target machine.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need a quick local OpenAI-compatible endpoint or chat CLI from a bundled model file.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need datacenter multi-user serving throughput; use vLLM-class engines or a hosted provider.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need to swap arbitrary GGUF checkpoints and backends flexibly; raw llama.cpp gives that control directly.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Zero-install single-file portability trades against bundled-model fixity, file size, and less backend/checkpoint flexibility.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:llama-cpp", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "llamafile embeds llama.cpp inference inside a single portable executable.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:ollama", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Single-file model executables versus Ollama's daemon/CLI local model management experience.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:exllamav2", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "llamafile packages a model and runtime into one executable, while ExLlamaV2 serves quantized models through a Python API.", "status": "conditional", "evidence_ids": ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read", "local_network_bind"]
  trust_notes: "Only run llamafiles from trusted publishers and verify hashes; the built-in server is for local use unless fronted by an authenticated gateway."
evidence:
  - {"id": "ev-001", "claim": "The mozilla-ai/llamafile repository is Apache-2.0 licensed and presents llamafile as a single-file LLM executable.", "source_url": "https://github.com/mozilla-ai/llamafile", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The llamafile README documents running a .llamafile model directly and starting its local server mode.", "source_url": "https://github.com/mozilla-ai/llamafile#readme", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"Official mozilla-ai/llamafile release 0.10.7 confirms latest stable version 0.10.7.","source_url":"https://github.com/mozilla-ai/llamafile/releases/tag/0.10.7","source_tier":"tier1_official_primary","version_scope":"0.10.7","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official mozilla-ai/llamafile releases page publishes the 0.x release history used for tracked majors.'
    source_url: https://github.com/mozilla-ai/llamafile/releases
    source_tier: tier1_official_primary
    version_scope: 0.x
    observed_at: "2026-12-15"
unknowns:
  - "Bundled models, chat templates, and server flags vary per llamafile release; pin the exact file and verify its model licence before redistribution."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  interface: "cli"
  install_methods: ["download a single-file .llamafile executable from GitHub releases", "execute the file directly with no runtime install"]
  primary_workflows: ["run a bundled LLM interactively from one file", "serve a local OpenAI-compatible endpoint", "share a model as one portable executable"]
  config_files: []
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: null
---

# llamafile

## Overview
llamafile (Mozilla AI) is an Apache-2.0 project that bundles a large language model and the llama.cpp runtime into a single executable file. Double-clicking or running that one file starts a chat interface or a local server on supported operating systems, with no separate runtime installation, which makes it a handy way to distribute a runnable model.

## When to use
- You want to run or share one LLM as a single executable file with no runtime installation on the target machine.
- You need a quick local OpenAI-compatible endpoint or chat CLI from a bundled model file.

## When to avoid
- You need datacenter multi-user serving throughput; use vLLM-class engines or a hosted provider.
- You need to swap arbitrary GGUF checkpoints and backends flexibly; raw llama.cpp gives that control directly.

## Installation and setup
Download one .llamafile from the GitHub releases page and make it executable (sample filename):
```bash
chmod +x model.llamafile
```

## Configuration and usage
Run the model interactively or start its local server:
```bash
./model.llamafile
./model.llamafile --server --port 8080
```

## Limitations and trade-offs
- The model is baked into the file: changing checkpoints means a new llamafile, not a configuration change.
- Single-file portability is paid for in file size and less flexible backend/checkpoint management than llama.cpp.

## Security and trust
- Download llamafiles only from trusted publishers and verify hashes; the file is native executable code plus weights.
- Bind the bundled server to localhost unless you front it with authenticated network controls.

## Version notes
- Releases are published as downloadable llamafiles on GitHub; pin the exact file, model, and licence of the bundled weights.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | llamafile repository | https://github.com/mozilla-ai/llamafile | 2026-12-11 |
| `ev-002` | llamafile README | https://github.com/mozilla-ai/llamafile#readme | 2026-12-11 |

**Unknowns:** Bundled models, chat templates, and server flags vary per llamafile release; pin the exact file and verify its model licence before redistribution. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
