---
schema_version: "2.0.0"
id: "tech:docling"
record_revision: 2
kind: "library"
name: "Docling"
aliases: ["IBM Docling", "docling-project"]
summary: "MIT-licensed IBM toolkit converting PDFs and Office documents into structured Markdown/JSON/DocTags with layout and table understanding for RAG."
primary_category: "ai-ml"
subcategory: "rag-retrieval"
tags: ["open-source", "python", "rag", "documentation", "markdown", "llm"]
maintainer:
  name: "IBM (Docling Contributors)"
  type: "company"
  url: "https://www.ibm.com"
external_ids:
  github_repo: "docling-project/docling"
  pypi_package: "docling"
  purl: "pkg:pypi/docling"
links:
  official_site: "https://docling-project.github.io/docling/"
  documentation: "https://docling-project.github.io/docling/usage/"
  repository: "https://github.com/docling-project/docling"
  changelog: "https://github.com/docling-project/docling/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source toolkit; constituent models carry their own licences (see project docs)."
  status: "verified"
  evidence_ids: ["ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Document-conversion toolkit producing DoclingDocument objects plus Markdown/HTML/JSON exports."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.158.0"
  lts: null
  tracked_majors: [{"major": "2", "status": "current", "released_at": "2024-10-16"}]
fit:
  use_when:
    - {"statement": "You need layout-aware PDF/Office conversion into structured Markdown or JSON for RAG/agent ingestion.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You only need raw text extraction from simple PDFs, or a hosted parsing API with an SLA.", "evidence_ids": ["ev-002"]}
  tradeoffs:
    - {"statement": "Layout/table models add download size and compute; per-model licences must be checked for redistribution.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:llama-index", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "Docling's DoclingDocument/Markdown output feeds LlamaIndex ingestion pipelines.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:haystack", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "Converted documents can enter Haystack RAG pipelines as structured documents.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Docling requires Python 3.10 or higher."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read", "network_access"]
  trust_notes: "Docling downloads layout/table models on first use; pin model artifacts and licences, and run conversion on untrusted files in a sandbox."
evidence:
  - {"id": "ev-001", "claim": "Docling is an MIT-licensed open-source toolkit for document conversion from popular formats to LLM-ready structures.", "source_url": "https://github.com/docling-project/docling", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Docling documentation covers supported formats, conversion options, and export formats (Markdown/HTML/JSON/DocTags).", "source_url": "https://docling-project.github.io/docling/usage/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official docling-project/docling release v2.158.0 confirms latest stable version 2.158.0.", source_url: "https://github.com/docling-project/docling/releases/tag/v2.158.0", source_tier: "tier1_official_primary", version_scope: "2.158.0", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official docling-project/docling releases page publishes the 2.x release history used for tracked majors.", source_url: "https://github.com/docling-project/docling/releases", source_tier: "tier1_official_primary", version_scope: "2.x", observed_at: "2026-12-15"}
  - {id: "ev-005", claim: "Official Docling repository README states Python 3.9 support was dropped and to use Python 3.10 or higher.", source_url: "https://github.com/docling-project/docling", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
unknowns: ["No exact latest-stable version is asserted here; pin the docling wheel and record downloaded model artifacts/licences.", "Conversion fidelity and OCR behaviour vary by document type, language, and model versions; benchmark on your corpus."]
spec:
  package_ecosystem: "PyPI"
  package_name: "docling"
  install_command: "pip install docling"
  module_formats: ["wheel"]
  runtime_requirements: "Python; layout/table models downloaded per project configuration"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Docling

## Overview
Docling is IBM's MIT-licensed document-conversion toolkit that parses PDFs, Office documents, HTML, and images into a unified DoclingDocument model with reading order, layout, and table structure, then exports Markdown, HTML, JSON, or DocTags for LLM/RAG consumption. It runs locally with downloadable layout/table models whose individual licences are documented by the project.

## When to use
- PDF/Office corpora where tables, figures, and reading order matter for retrieval quality.
- Offline/self-hosted document ETL feeding LlamaIndex, Haystack, or custom chunkers.

## When to avoid
- Trivial text extraction where a plain pypdf-style read is enough and faster.
- Environments that cannot download model artifacts or audit constituent model licences.

## Installation and setup
```bash
pip install docling
```

## Configuration and usage
```python
from docling.document_converter import DocumentConverter

converter = DocumentConverter()
result = converter.convert("report.pdf")
print(result.document.export_to_markdown()[:1000])
```

## Limitations and trade-offs
- First-run model downloads and layout inference add latency versus text-only extractors.
- Accuracy on scanned, multilingual, or exotic documents requires per-corpus benchmarking.

## Security and trust
- Process untrusted documents in a sandbox and pin the exact model artifacts Docling downloads.
- Check each constituent model's licence before redistributing converted outputs commercially.

## Version notes
- No exact latest-stable version is asserted here. MIT licence for the Docling codebase per the official repository; constituent model licences differ.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | https://github.com/docling-project/docling | 2026-12-11 |
| `ev-002` | Official documentation | https://docling-project.github.io/docling/usage/ | 2026-12-11 |

**Unknowns:** No exact latest-stable version is asserted here; pin the docling wheel and record downloaded model artifacts/licences. Conversion fidelity and OCR behaviour vary by document type, language, and model versions; benchmark on your corpus.
