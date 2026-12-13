---
schema_version: "2.0.0"
id: "tech:whisper"
record_revision: 1
kind: "library"
name: "OpenAI Whisper"
aliases: ["openai-whisper"]
summary: "MIT OpenAI Python package and model family for robust multilingual speech recognition and translation, runnable locally."
primary_category: "ai-ml"
subcategory: "speech-audio-ai"
tags: ["open-source", "python", "local-inference", "self-hosted"]
maintainer:
  name: "OpenAI"
  type: "company"
  url: "https://openai.com"
external_ids:
  github_repo: "openai/whisper"
  pypi_package: "openai-whisper"
  purl: "pkg:pypi/openai-whisper"
  context7_id: "/openai/whisper"
links:
  official_site: "https://openai.com/research/whisper"
  documentation: null
  repository: "https://github.com/openai/whisper"
  changelog: "https://github.com/openai/whisper/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "MIT open-source package and weights free to self-host; GPU infrastructure is separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Reference implementation and checkpoints (tiny to large) for Whisper speech recognition; faster-whisper is the optimized runtime."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "20250625"
  tracked_majors: [{"major": "20250625", "status": "current", "released_at": "2025-06-26"}]
  lts: null
fit:
  use_when:
    - {"statement": "You need local multilingual speech-to-text/translation with OpenAI's reference Whisper models.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want MIT-licensed checkpoints you can run on your own CPU/GPU without a hosted STT API.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need production throughput; faster-whisper (CTranslate2) is the optimized serving path.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need word-level timestamps/diarisation out of the box; WhisperX layers those on top.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Reference-quality robust transcription trades against slower naive PyTorch inference than optimized runtimes.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:deepgram", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Hosted speech API alternative to running Whisper models yourself.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:faster-whisper", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "faster-whisper reimplements Whisper inference with CTranslate2 for optimized local serving.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:more-itertools
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:numba
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:tiktoken
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pytorch
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read", "network_outbound"]
  trust_notes: "Pin checkpoint sizes/revisions, keep audio local where privacy matters, and treat transcripts as sensitive data."
evidence:
  - {"id": "ev-001", "claim": "The openai/whisper repository is MIT licensed and presents Whisper for robust speech recognition.", "source_url": "https://github.com/openai/whisper", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The Whisper README documents loading models and transcribing audio with translation options.", "source_url": "https://github.com/openai/whisper#readme", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 20250625 confirmed via PyPI openai-whisper release history: latest release 20250625 (Jun 25, 2025). See caveats (date version, not semver). (accessed 2026-12-12).", "source_url": "https://pypi.org/project/openai-whisper/", "source_tier": "tier1_official_primary", "version_scope": "20250625", "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (20250625) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/openai-whisper/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Tracked majors (20250625) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/openai-whisper/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:more-itertools for tech:whisper: PyPI requires_dist of openai-whisper@20250625: more-itertools (source: https://pypi.org/pypi/openai-whisper/json).'
    source_url: https://pypi.org/pypi/openai-whisper/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:numba for tech:whisper: PyPI requires_dist of openai-whisper@20250625: numba (source: https://pypi.org/pypi/openai-whisper/json).'
    source_url: https://pypi.org/pypi/openai-whisper/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:whisper: PyPI requires_dist of openai-whisper@20250625: numpy (source: https://pypi.org/pypi/openai-whisper/json).'
    source_url: https://pypi.org/pypi/openai-whisper/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:tiktoken for tech:whisper: PyPI requires_dist of openai-whisper@20250625: tiktoken (source: https://pypi.org/pypi/openai-whisper/json).'
    source_url: https://pypi.org/pypi/openai-whisper/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:pytorch for tech:whisper: PyPI requires_dist of openai-whisper@20250625: torch (source: https://pypi.org/pypi/openai-whisper/json).'
    source_url: https://pypi.org/pypi/openai-whisper/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:tqdm for tech:whisper: PyPI requires_dist of openai-whisper@20250625: tqdm (source: https://pypi.org/pypi/openai-whisper/json).'
    source_url: https://pypi.org/pypi/openai-whisper/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:whisper: PyPI requires_dist of openai-whisper@20250625: pytest; extra == "dev" (source: https://pypi.org/pypi/openai-whisper/json).'
    source_url: https://pypi.org/pypi/openai-whisper/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:scipy for tech:whisper: PyPI requires_dist of openai-whisper@20250625: scipy; extra == "dev" (source: https://pypi.org/pypi/openai-whisper/json).'
    source_url: https://pypi.org/pypi/openai-whisper/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Checkpoint quality/speed tradeoffs (tiny-base-small-medium-large) and language coverage vary by size; benchmark the pinned size on your audio."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "openai-whisper"
  install_command: "pip install openai-whisper"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with torch; ffmpeg needed for non-wav inputs in the reference CLI/library"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# OpenAI Whisper

## Overview
OpenAI Whisper is the reference Python package and checkpoint family for robust multilingual automatic speech recognition and speech translation. Models from tiny to large transcribe and translate audio locally; the reference implementation prioritizes accuracy and simplicity, while optimized runtimes such as faster-whisper serve the same checkpoints far faster.

## When to use
- You need local multilingual speech-to-text/translation with OpenAI's reference Whisper models.
- You want MIT-licensed checkpoints you can run on your own CPU/GPU without a hosted STT API.

## When to avoid
- You need production throughput; faster-whisper (CTranslate2) is the optimized serving path.
- You need word-level timestamps/diarisation out of the box; WhisperX layers those on top.

## Installation and setup
Install the openai-whisper wheel (with torch and ffmpeg available):
```bash
pip install openai-whisper
```

## Configuration and usage
Transcribe a file with a pinned checkpoint size:
```python
import whisper

model = whisper.load_model("base")
result = model.transcribe("meeting.wav")
print(result["text"][:200])
```

## Limitations and trade-offs
- Reference PyTorch inference is slower than CTranslate2/WhisperX paths at production volumes.
- Plain segment transcripts only: word alignment and diarisation need additional models/tools.

## Security and trust
- Keep audio and transcripts inside your boundary when speech content is sensitive; encrypt stored transcripts.
- Pin checkpoint sizes and the openai-whisper version; downloaded weights execute native kernels locally.

## Version notes
- Releases are versioned on GitHub/PyPI; pin openai-whisper with torch and the exact checkpoint size you benchmarked.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Whisper repository | https://github.com/openai/whisper | 2026-12-11 |
| `ev-002` | Whisper README | https://github.com/openai/whisper#readme | 2026-12-11 |

**Unknowns:** Checkpoint quality/speed tradeoffs (tiny-base-small-medium-large) and language coverage vary by size; benchmark the pinned size on your audio. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
