---
schema_version: "2.0.0"
id: "tech:ctranslate2"
record_revision: 1
kind: "library"
name: "CTranslate2"
aliases: ["CTranslate2 (OpenNMT)"]
summary: "MIT fast inference engine for Transformer models (translation, Whisper, LLMs) running converted models on CPU/GPU efficiently."
primary_category: "ai-ml"
subcategory: "inference-engines"
tags: ["open-source", "gpu-inference", "local-inference", "python", "quantization", "llm"]
maintainer:
  name: "OpenNMT"
  type: "community"
  url: "https://github.com/OpenNMT"
external_ids:
  github_repo: "OpenNMT/CTranslate2"
  pypi_package: "ctranslate2"
  purl: "pkg:pypi/ctranslate2"
links:
  official_site: "https://opennmt.net"
  documentation: "https://opennmt.net/ctranslate2/"
  repository: "https://github.com/OpenNMT/CTranslate2"
  changelog: "https://github.com/OpenNMT/CTranslate2/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "MIT open-source engine free to self-host; your model weights and hardware costs are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python", "C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "OpenNMT inference runtime for converted Transformer models (int8/float16) on CPU/GPU; conversion pinned per model."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.9.2"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2021-04-29'
    - major: '2'
      status: eol
      released_at: '2022-05-09'
      snapshot_path: "knowledge/versions/tech-ctranslate2/2.md"
      migration_url: "https://pypi.org/pypi/ctranslate2/json"
    - major: '3'
      status: unknown
      released_at: '2022-11-07'
    - major: '4'
      status: current
      released_at: '2024-02-15'
fit:
  use_when:
    - {"statement": "You need fast CPU/GPU inference for a converted Transformer model, e.g. translation or Whisper variants.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want quantized local inference without a full serving cluster.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need multi-GPU datacenter LLM serving; vLLM/SGLang target high-throughput LLM endpoints.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You have no converted CT2 model and cannot run the conversion step for your checkpoint.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Lightweight converted-model inference trades against a mandatory conversion step and per-model support.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:faster-whisper", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Faster Whisper inference is built on CTranslate2 converted Whisper models.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:onnx-runtime", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Local optimized-inference alternative with a different model-conversion ecosystem.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read", "network_outbound"]
  trust_notes: "Pin ctranslate2 with the converted model artefact and verify model hashes before loading."
evidence:
  - {"id": "ev-001", "claim": "The OpenNMT/CTranslate2 repository is MIT licensed and presents fast Transformer inference.", "source_url": "https://github.com/OpenNMT/CTranslate2", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "CTranslate2 documentation covers converting and running models with the runtime.", "source_url": "https://opennmt.net/ctranslate2/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms ctranslate2 latest stable version 4.9.2 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/ctranslate2/json","source_tier":"tier2_registry_advisory","version_scope":"4.9.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:ctranslate2: versions.tracked_majors (source: https://pypi.org/pypi/ctranslate2/json).'
    source_url: https://pypi.org/pypi/ctranslate2/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:ctranslate2: PyPI requires_dist of ctranslate2@4.9.3: numpy (source: https://pypi.org/pypi/ctranslate2/json).'
    source_url: https://pypi.org/pypi/ctranslate2/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:ctranslate2: PyPI requires_dist of ctranslate2@4.9.3: pyyaml<7,>=5.3 (source: https://pypi.org/pypi/ctranslate2/json).'
    source_url: https://pypi.org/pypi/ctranslate2/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/ctranslate2/json). pypi releases: major 1 last published 2021-04-29; major 2 first published 2022-05-09; zero publishes since || pypi releases: major…'
    source_url: https://pypi.org/pypi/ctranslate2/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Supported architectures, quantizations, and device backends vary by release; pin ctranslate2 with converted model and device build."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "ctranslate2"
  install_command: "pip install ctranslate2"
  module_formats: ["python", "wheel", "native"]
  runtime_requirements: "Python with a converted CTranslate2 model artefact; pin CPU/GPU backend build"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# CTranslate2

## Overview
CTranslate2 is the OpenNMT MIT inference engine for Transformer models: checkpoints are converted to its format (with optional int8/float16 quantization) then run fast on CPU/GPU for translation, Whisper speech recognition, and LLMs. It is a runtime library, not a serving platform, so teams embed it in their own pipeline or tools built on it.

## When to use
- You need fast CPU/GPU inference for a converted Transformer model, e.g. translation or Whisper variants.
- You want quantized local inference without a full serving cluster.

## When to avoid
- You need multi-GPU datacenter LLM serving; vLLM/SGLang target high-throughput LLM endpoints.
- You have no converted CT2 model and cannot run the conversion step for your checkpoint.

## Installation and setup
Install the PyPI wheel for your platform:
```bash
pip install ctranslate2
```

## Configuration and usage
Run a pinned, already-converted CTranslate2 model:
```python
import ctranslate2

translator = ctranslate2.Translator("<converted-model-dir>")  # convert/pin a CT2 model first
result = translator.translate_batch([["Hello", "world"]])
print(result[0].hypotheses[0])
```

## Limitations and trade-offs
- Models must be converted to CTranslate2 format first; unsupported architectures need an exporter path.
- Throughput/latency depend on quantization and CPU vs GPU backend; benchmark the converted artefact, not the source checkpoint.

## Security and trust
- Load only converted artefacts you produced or verified from pinned revisions; treat native wheels as privileged code.
- Keep the runtime offline after model conversion where inputs are sensitive; it needs no network access at inference.

## Version notes
- Releases are versioned on GitHub/PyPI; pin ctranslate2, conversion settings, and model revision as one tested set.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | CTranslate2 repository | https://github.com/OpenNMT/CTranslate2 | 2026-12-11 |
| `ev-002` | CTranslate2 documentation | https://opennmt.net/ctranslate2/ | 2026-12-11 |

**Unknowns:** Supported architectures, quantizations, and device backends vary by release; pin ctranslate2 with converted model and device build. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
