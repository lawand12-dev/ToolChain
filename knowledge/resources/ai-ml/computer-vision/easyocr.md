---
schema_version: "2.0.0"
id: "tech:easyocr"
record_revision: 1
kind: "library"
name: "EasyOCR"
aliases: ["EasyOCR (JaidedAI)"]
summary: "Apache-2.0 ready-to-use OCR library from JaidedAI extracting text (with boxes/confidence) from images in many languages."
primary_category: "ai-ml"
subcategory: "computer-vision"
tags: ["open-source", "python", "local-inference", "self-hosted", "gpu-inference"]
maintainer:
  name: "JaidedAI"
  type: "company"
  url: "https://github.com/JaidedAI"
external_ids:
  github_repo: "JaidedAI/EasyOCR"
  pypi_package: "easyocr"
  purl: "pkg:pypi/easyocr"
links:
  official_site: null
  documentation: null
  repository: "https://github.com/JaidedAI/EasyOCR"
  changelog: "https://github.com/JaidedAI/EasyOCR/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source library free to run locally; downloaded recognition models and your compute are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Ready-to-use OCR reader (CRAFT detection + recognition models, many scripts/languages); models download on first use."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.7.2"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2020-04-23"
fit:
  use_when:
    - {"statement": "You need local OCR text with bounding boxes/confidence from photos/scans without training a model.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want multi-language recognition behind one Reader API on CPU/GPU.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need document-layout understanding, handwriting-specialist accuracy, or table structure extraction.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You cannot allow first-run model downloads or pin the downloaded model files for offline use.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Ready-to-use OCR trades against model-download pinning and accuracy limits on difficult layouts/handwriting.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:pytorch", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "EasyOCR detection/recognition networks run on PyTorch under the Reader API.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:opencv", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "OpenCV image loading/preprocessing commonly feeds EasyOCR readers.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:pytorch
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:shapely
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "network_outbound"]
  trust_notes: "Pre-download and pin EasyOCR model files for offline runs, and treat OCR text from untrusted images as untrusted input."
evidence:
  - {"id": "ev-001", "claim": "The JaidedAI/EasyOCR repository is Apache-2.0 licensed and presents EasyOCR, a ready-to-use OCR.", "source_url": "https://github.com/JaidedAI/EasyOCR", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The EasyOCR README documents Reader usage, supported languages, and model downloads.", "source_url": "https://github.com/JaidedAI/EasyOCR#readme", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms easyocr latest stable version 1.7.2 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/easyocr/json","source_tier":"tier2_registry_advisory","version_scope":"1.7.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:easyocr: versions.tracked_majors (source: https://pypi.org/pypi/easyocr/json).'
    source_url: https://pypi.org/pypi/easyocr/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:pytorch for tech:easyocr: PyPI requires_dist of easyocr@1.7.2: torch (source: https://pypi.org/pypi/easyocr/json).'
    source_url: https://pypi.org/pypi/easyocr/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:scipy for tech:easyocr: PyPI requires_dist of easyocr@1.7.2: scipy (source: https://pypi.org/pypi/easyocr/json).'
    source_url: https://pypi.org/pypi/easyocr/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:easyocr: PyPI requires_dist of easyocr@1.7.2: numpy (source: https://pypi.org/pypi/easyocr/json).'
    source_url: https://pypi.org/pypi/easyocr/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pillow for tech:easyocr: PyPI requires_dist of easyocr@1.7.2: Pillow (source: https://pypi.org/pypi/easyocr/json).'
    source_url: https://pypi.org/pypi/easyocr/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:easyocr: PyPI requires_dist of easyocr@1.7.2: PyYAML (source: https://pypi.org/pypi/easyocr/json).'
    source_url: https://pypi.org/pypi/easyocr/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:shapely for tech:easyocr: PyPI requires_dist of easyocr@1.7.2: Shapely (source: https://pypi.org/pypi/easyocr/json).'
    source_url: https://pypi.org/pypi/easyocr/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Supported languages/scripts, model files, and GPU behaviour vary by release; pin easyocr and downloaded models together."
  - "Latest stable version is not asserted here; pin the version from the official releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "easyocr"
  install_command: "pip install easyocr"
  module_formats: ["python", "wheel", "native"]
  runtime_requirements: "Python with PyTorch/OpenCV from the wheel; detector/recognizer models download on first use — pre-pin them for offline runs"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# EasyOCR

## Overview
EasyOCR is JaidedAI's Apache-2.0 OCR library pairing a CRAFT text detector with recognition models behind a simple Reader API, returning text with bounding boxes and confidence across many languages/scripts. Teams run it locally on CPU/GPU for photos/scans instead of training an OCR pipeline.

## When to use
- You need local OCR text with bounding boxes/confidence from photos/scans without training a model.
- You want multi-language recognition behind one Reader API on CPU/GPU.

## When to avoid
- You need document-layout understanding, handwriting-specialist accuracy, or table structure extraction.
- You cannot allow first-run model downloads or pin the downloaded model files for offline use.

## Installation and setup
Install the PyPI wheel (models download on first Reader use):
```bash
pip install easyocr
```

## Configuration and usage
Read text from an image with an English reader:
```python
import easyocr

reader = easyocr.Reader(["en"], gpu=False)  # downloads detection/recognition models on first use
print(reader.readtext("sign.jpg", detail=0))
```

## Limitations and trade-offs
- Accuracy drops on handwriting, blur, rotation, and dense layouts; it returns text lines, not document structure.
- First use downloads model files; offline deployments must pre-fetch and pin those artefacts.

## Security and trust
- Pre-download/pin models for offline or air-gapped runs and verify artefacts before production use.
- Treat extracted text as untrusted input in downstream parsers; keep source images inside your data boundary.

## Version notes
- Releases are versioned on GitHub/PyPI; pin easyocr, torch, OpenCV, and downloaded model files as one set.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | EasyOCR repository | https://github.com/JaidedAI/EasyOCR | 2026-12-11 |
| `ev-002` | EasyOCR README | https://github.com/JaidedAI/EasyOCR#readme | 2026-12-11 |

**Unknowns:** Supported languages/scripts, model files, and GPU behaviour vary by release; pin easyocr and downloaded models together. Latest stable version is not asserted here; pin the version from the official releases page at adoption time.
