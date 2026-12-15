---
schema_version: "2.0.0"
id: "tech:gradio"
record_revision: 2
kind: "library"
name: "Gradio"
aliases: []
summary: "Apache-2.0 Python library for quickly building interactive ML demo UIs and APIs with input/output components and share links."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source", "python", "frontend", "api-first", "self-hosted"]
maintainer:
  name: "Gradio Team"
  type: "company"
  url: "https://gradio.app"
external_ids:
  context7_id: "/gradio-app/gradio"
  github_repo: "gradio-app/gradio"
  pypi_package: "gradio"
  purl: "pkg:pypi/gradio"
links:
  official_site: "https://gradio.app"
  documentation: "https://www.gradio.app/docs/"
  repository: "https://github.com/gradio-app/gradio"
  changelog: "https://github.com/gradio-app/gradio/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source library free to self-host; Hugging Face Spaces hosting is separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "The standard Python ML-demo UI layer, also usable as a lightweight model API surface (Blocks/Interface)."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "6.33.0"
  tracked_majors: [{"major": "6", "status": "current", "released_at": "2025-11-21"}]
  lts: null
fit:
  use_when:
    - {"statement": "You need an interactive demo UI for a model or function in a few lines of Python.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want shareable Space-style demos or a simple internal tool UI without writing frontend code.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need a full custom product frontend; build a real web app instead of a demo interface.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need production auth, tenancy, and audit controls built in rather than added around Gradio.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Minutes-to-demo speed trades against limited custom-UI control and demo-grade security defaults.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:huggingface", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Gradio is the Hugging Face ecosystem's demo UI, notably for Spaces.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:streamlit", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Python data-app UI alternative focused on ML demos rather than dashboards.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:anyio
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:brotli
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:fastapi
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:httpx
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:huggingface-hub
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:jinja2
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:markupsafe
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:orjson
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:python-multipart
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:pytz
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:tomlkit
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:typer
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:uvicorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:mcp
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:authlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:itsdangerous
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
security:
  execution_model: "network_service"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["network_socket", "filesystem_read"]
  trust_notes: "Do not expose demo apps with credentials or sensitive data via public share links; add auth before any shared deployment."
evidence:
  - {"id": "ev-001", "claim": "The gradio-app/gradio repository is Apache-2.0 licensed and presents Gradio for building ML web UIs.", "source_url": "https://github.com/gradio-app/gradio", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Gradio documentation covers building Interfaces with inputs, outputs, and launch options.", "source_url": "https://www.gradio.app/docs/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official gradio-app/gradio release gradio@6.33.0 confirms version 6.33.0.", source_url: "https://github.com/gradio-app/gradio/releases/tag/gradio%406.33.0", source_tier: "tier1_official_primary", version_scope: "6.33.0", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official gradio-app/gradio releases page publishes the 6.x release history used for tracked majors.", source_url: "https://github.com/gradio-app/gradio/releases", source_tier: "tier1_official_primary", version_scope: "6.x", observed_at: "2026-12-15"}
  - {id: "ev-005", claim: "Official gradio-app/gradio releases page publishes the 6.x release history used for tracked majors.", source_url: "https://github.com/gradio-app/gradio/releases", source_tier: "tier1_official_primary", version_scope: "6.x", observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official gradio requirements file lists anyio>=3.0,<5.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/gradio-app/gradio/gradio@6.33.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: "6.33.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official gradio requirements file lists brotli>=1.2.1 as a dependency."
    source_url: "https://raw.githubusercontent.com/gradio-app/gradio/gradio@6.33.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: "6.33.0"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official gradio requirements file lists fastapi>=0.115.2,<1.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/gradio-app/gradio/gradio@6.33.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: "6.33.0"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official gradio requirements file lists httpx>=0.24.1,<1.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/gradio-app/gradio/gradio@6.33.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: "6.33.0"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official gradio requirements file lists huggingface_hub>=1.16.0,<3.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/gradio-app/gradio/gradio@6.33.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: "6.33.0"
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official gradio requirements file lists Jinja2<4.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/gradio-app/gradio/gradio@6.33.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: "6.33.0"
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official gradio requirements file lists markupsafe>=2.0,<4.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/gradio-app/gradio/gradio@6.33.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: "6.33.0"
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official gradio requirements file lists numpy>=1.0,<3.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/gradio-app/gradio/gradio@6.33.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: "6.33.0"
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official gradio requirements file lists orjson~=3.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/gradio-app/gradio/gradio@6.33.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: "6.33.0"
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official gradio requirements file lists packaging as a dependency."
    source_url: "https://raw.githubusercontent.com/gradio-app/gradio/gradio@6.33.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: "6.33.0"
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official gradio requirements file lists pandas>=1.0,<4.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/gradio-app/gradio/gradio@6.33.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: "6.33.0"
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official gradio requirements file lists pillow>=8.0,<14.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/gradio-app/gradio/gradio@6.33.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: "6.33.0"
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official gradio requirements file lists pydantic>=2.0,<=3.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/gradio-app/gradio/gradio@6.33.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: "6.33.0"
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official gradio requirements file lists python-multipart>=0.0.18,<1.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/gradio-app/gradio/gradio@6.33.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: "6.33.0"
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official gradio requirements file lists pytz>=2017.2 as a dependency."
    source_url: "https://raw.githubusercontent.com/gradio-app/gradio/gradio@6.33.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: "6.33.0"
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official gradio requirements file lists pyyaml>=5.0,<7.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/gradio-app/gradio/gradio@6.33.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: "6.33.0"
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official gradio requirements file lists tomlkit>=0.12.0,<0.15.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/gradio-app/gradio/gradio@6.33.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: "6.33.0"
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official gradio requirements file lists typer>=0.12,<1.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/gradio-app/gradio/gradio@6.33.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: "6.33.0"
    observed_at: "2026-12-15"
  - id: "ev-024"
    claim: "Official gradio requirements file lists uvicorn>=0.14.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/gradio-app/gradio/gradio@6.33.0/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: "6.33.0"
    observed_at: "2026-12-15"
  - id: "ev-025"
    claim: "Official gradio requirements file lists mcp>=1.21.0,<2.0.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/gradio-app/gradio/gradio@6.33.0/requirements-mcp.txt"
    source_tier: "tier1_official_primary"
    version_scope: "6.33.0"
    observed_at: "2026-12-15"
  - id: "ev-026"
    claim: "Official gradio requirements file lists authlib as a dependency."
    source_url: "https://raw.githubusercontent.com/gradio-app/gradio/gradio@6.33.0/requirements-oauth.txt"
    source_tier: "tier1_official_primary"
    version_scope: "6.33.0"
    observed_at: "2026-12-15"
  - id: "ev-027"
    claim: "Official gradio requirements file lists itsdangerous as a dependency."
    source_url: "https://raw.githubusercontent.com/gradio-app/gradio/gradio@6.33.0/requirements-oauth.txt"
    source_tier: "tier1_official_primary"
    version_scope: "6.33.0"
    observed_at: "2026-12-15"
unknowns:
  - "Component APIs (Interface vs Blocks) evolve across majors; pin gradio and rebuild demos against the pinned docs."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "gradio"
  install_command: "pip install gradio"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with web dependencies from the wheel; pin with your ML stack"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Gradio

## Overview
Gradio turns a Python function into an interactive web demo: declare inputs and outputs, launch an Interface or Blocks app, and users interact through browser components — optionally via a public share link or as an API. It is the default demo layer for ML models and the UI behind Hugging Face Spaces.

## When to use
- You need an interactive demo UI for a model or function in a few lines of Python.
- You want shareable Space-style demos or a simple internal tool UI without writing frontend code.

## When to avoid
- You need a full custom product frontend; build a real web app instead of a demo interface.
- You need production auth, tenancy, and audit controls built in rather than added around Gradio.

## Installation and setup
Install the PyPI wheel:
```bash
pip install gradio
```

## Configuration and usage
Wrap a function as a demo and launch it locally:
```python
import gradio as gr

def greet(name: str) -> str:
    return f"Hello, {name}!"

demo = gr.Interface(fn=greet, inputs="text", outputs="text")
demo.launch()
```

## Limitations and trade-offs
- Demo-grade defaults: authentication, rate limiting, and abuse controls are yours to add before sharing widely.
- Complex custom layouts hit framework limits faster than a hand-built frontend would.

## Security and trust
- Never share_link (or deploy) demos that hold API keys or private data without authentication in front.
- Pin gradio wheels and treat uploaded files in inputs as untrusted parser input.

## Version notes
- Releases are versioned on GitHub/PyPI; pin gradio with your Python environment and rebuild against pinned docs.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Gradio repository | https://github.com/gradio-app/gradio | 2026-12-11 |
| `ev-002` | Gradio documentation | https://www.gradio.app/docs/ | 2026-12-11 |

**Unknowns:** Component APIs (Interface vs Blocks) evolve across majors; pin gradio and rebuild demos against the pinned docs. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
