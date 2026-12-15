---
schema_version: "2.0.0"
id: "tech:marker"
record_revision: 2
kind: "library"
name: "Marker (PDF extraction)"
aliases: ["marker-pdf"]
summary: "Apache-2.0 Python tool converting PDFs to Markdown/JSON with layout and OCR handling for RAG and document pipelines."
primary_category: "ai-ml"
subcategory: "rag-retrieval"
tags: ["open-source", "python", "rag", "markdown", "self-hosted"]
maintainer:
  name: "Datalab"
  type: "company"
  url: "https://www.datalab.to"
external_ids:
  github_repo: "datalab-to/marker"
  pypi_package: "marker-pdf"
  purl: "pkg:pypi/marker-pdf"
links:
  official_site: "https://www.datalab.to"
  documentation: "https://www.datalab.to/marker"
  repository: "https://github.com/datalab-to/marker"
  changelog: "https://github.com/datalab-to/marker/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source converter free to self-host; Datalab's hosted conversion is separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "PDF-to-Markdown extraction layer (layout, OCR, tables) feeding RAG/indexing pipelines; pin model revisions it downloads."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.2.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2023-12-19"
    - major: '1'
      status: unknown
      released_at: "2024-11-27"
    - major: '2'
      status: current
      released_at: "2026-07-20"
fit:
  use_when:
    - {"statement": "You need PDFs converted to clean Markdown/JSON for RAG ingestion, preserving layout, tables, and reading order.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want a self-hosted document-extraction step with OCR handled inside the pipeline.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "Your sources are already structured text; extraction adds cost and failure modes you do not need.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need hosted document APIs with SLAs rather than a self-run converter you operate.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Strong PDF structure recovery trades against heavyweight model downloads and parser failure cases on odd layouts.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:docling", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "PDF/document conversion alternative in the same RAG ingestion layer.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:unstructured", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Document-partitioning alternative for feeding unstructured files into pipelines.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:anthropic-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:gemini-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:markdownify
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:onnx-runtime
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:openai-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:psutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:pydantic-settings
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:python-dotenv
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:rapidfuzz
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:regex
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:scikit-learn
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:openpyxl
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:python-pptx
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read_write", "network_outbound"]
  trust_notes: "Treat PDFs as untrusted parser input, pin downloaded model revisions, and bound memory/time on large files."
evidence:
  - {"id": "ev-001", "claim": "The datalab-to/marker repository is Apache-2.0 licensed and presents Marker for PDF-to-Markdown conversion.", "source_url": "https://github.com/datalab-to/marker", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The Marker README documents converting PDFs to Markdown/JSON with its command-line tools.", "source_url": "https://github.com/datalab-to/marker#readme", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official datalab-to/marker release v2.2.1 confirms latest stable version 2.2.1 of Marker (PDF extraction).", source_url: "https://github.com/datalab-to/marker/releases/tag/v2.2.1", source_tier: "tier1_official_primary", version_scope: "2.2.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official datalab-to/marker releases page publishes the Marker (PDF extraction) release history, including the 2.x line."
    source_url: "https://github.com/datalab-to/marker/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official datalab-to/marker pyproject.toml lists anthropic in its dependency declarations for Marker (PDF extraction)."
    source_url: "https://github.com/datalab-to/marker/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official datalab-to/marker pyproject.toml lists click in its dependency declarations for Marker (PDF extraction)."
    source_url: "https://github.com/datalab-to/marker/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official datalab-to/marker pyproject.toml lists google-genai in its dependency declarations for Marker (PDF extraction)."
    source_url: "https://github.com/datalab-to/marker/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official datalab-to/marker pyproject.toml lists markdownify in its dependency declarations for Marker (PDF extraction)."
    source_url: "https://github.com/datalab-to/marker/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official datalab-to/marker pyproject.toml lists onnxruntime in its dependency declarations for Marker (PDF extraction)."
    source_url: "https://github.com/datalab-to/marker/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official datalab-to/marker pyproject.toml lists openai in its dependency declarations for Marker (PDF extraction)."
    source_url: "https://github.com/datalab-to/marker/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official datalab-to/marker pyproject.toml lists pillow in its dependency declarations for Marker (PDF extraction)."
    source_url: "https://github.com/datalab-to/marker/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official datalab-to/marker pyproject.toml lists psutil in its dependency declarations for Marker (PDF extraction)."
    source_url: "https://github.com/datalab-to/marker/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official datalab-to/marker pyproject.toml lists pydantic-settings in its dependency declarations for Marker (PDF extraction)."
    source_url: "https://github.com/datalab-to/marker/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official datalab-to/marker pyproject.toml lists pydantic in its dependency declarations for Marker (PDF extraction)."
    source_url: "https://github.com/datalab-to/marker/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official datalab-to/marker pyproject.toml lists python-dotenv in its dependency declarations for Marker (PDF extraction)."
    source_url: "https://github.com/datalab-to/marker/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official datalab-to/marker pyproject.toml lists rapidfuzz in its dependency declarations for Marker (PDF extraction)."
    source_url: "https://github.com/datalab-to/marker/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official datalab-to/marker pyproject.toml lists regex in its dependency declarations for Marker (PDF extraction)."
    source_url: "https://github.com/datalab-to/marker/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official datalab-to/marker pyproject.toml lists scikit-learn in its dependency declarations for Marker (PDF extraction)."
    source_url: "https://github.com/datalab-to/marker/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official datalab-to/marker pyproject.toml lists tqdm in its dependency declarations for Marker (PDF extraction)."
    source_url: "https://github.com/datalab-to/marker/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official datalab-to/marker pyproject.toml lists openpyxl in its dependency declarations for Marker (PDF extraction)."
    source_url: "https://github.com/datalab-to/marker/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official datalab-to/marker pyproject.toml lists python-pptx in its dependency declarations for Marker (PDF extraction)."
    source_url: "https://github.com/datalab-to/marker/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Underlying layout/OCR model revisions and licence details for bundled models vary by release; pin marker and its models together."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "marker-pdf"
  install_command: "pip install marker-pdf"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with torch-class dependencies and downloaded layout/OCR models; GPU optional"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Marker (PDF extraction)

## Overview
Marker converts PDF documents into Markdown or JSON for downstream RAG and indexing pipelines, handling layout detection, reading order, tables, and OCR for scanned pages. Teams insert it as the extraction step before chunking/embedding, where raw PDF text dumps would lose the structure retrieval depends on.

## When to use
- You need PDFs converted to clean Markdown/JSON for RAG ingestion, preserving layout, tables, and reading order.
- You want a self-hosted document-extraction step with OCR handled inside the pipeline.

## When to avoid
- Your sources are already structured text; extraction adds cost and failure modes you do not need.
- You need hosted document APIs with SLAs rather than a self-run converter you operate.

## Installation and setup
Install the marker-pdf wheel (it downloads layout/OCR models on first use):
```bash
pip install marker-pdf
```

## Configuration and usage
Convert one PDF to Markdown with the bundled CLI:
```bash
marker_single ./paper.pdf ./out
```

## Limitations and trade-offs
- Complex multi-column layouts, forms, and image-heavy pages can still degrade; expect a review pass on odd PDFs.
- First runs download several models and can be slow; GPU inference helps large batches.

## Security and trust
- Parse untrusted PDFs in a sandbox with CPU/memory/time bounds; parsers are attack surface.
- Pin marker-pdf and its model revisions; do not auto-update converters feeding a published index.

## Version notes
- Releases are versioned on GitHub/PyPI; pin marker-pdf with its layout/OCR model revisions as one set.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Marker repository | https://github.com/datalab-to/marker | 2026-12-11 |
| `ev-002` | Marker README | https://github.com/datalab-to/marker#readme | 2026-12-11 |

**Unknowns:** Underlying layout/OCR model revisions and licence details for bundled models vary by release; pin marker and its models together. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
