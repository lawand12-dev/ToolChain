---
schema_version: "2.0.0"
id: "tech:streamlit"
record_revision: 2
kind: "library"
name: "Streamlit"
aliases: []
summary: "Apache-2.0 Python framework for turning scripts and data apps into interactive web applications without writing frontend code."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source", "python", "frontend", "self-hosted", "analytics"]
maintainer:
  name: "Snowflake"
  type: "company"
  url: "https://streamlit.io"
external_ids:
  context7_id: "/streamlit/streamlit"
  github_repo: "streamlit/streamlit"
  pypi_package: "streamlit"
  purl: "pkg:pypi/streamlit"
links:
  official_site: "https://streamlit.io"
  documentation: "https://docs.streamlit.io"
  repository: "https://github.com/streamlit/streamlit"
  changelog: "https://github.com/streamlit/streamlit/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source framework free to self-host; Streamlit Community Cloud hosting is separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Script-first Python web-app framework for data apps, dashboards, and internal ML tools."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.68.0"
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": "2021-10-05"}]
fit:
  use_when:
    - {"statement": "You want an interactive data app or internal tool as a single Python script, no frontend code.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You are prototyping dashboards, model explorers, or LLM app UIs for a known internal audience.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need fine-grained custom UI/UX or a multi-page product frontend with bespoke routing.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need strict production auth/tenancy; Streamlit apps need a gateway in front for that.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Script-speed app building trades against rerun-based execution limits and limited frontend customization.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:gradio", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Python ML-demo UI alternative focused on data apps rather than model demos.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:pandas", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Streamlit data apps commonly display and explore pandas DataFrames directly.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pydeck
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:protobuf
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:arrow
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:uvicorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:anyio
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:python-multipart
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:websockets
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:itsdangerous
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:watchdog
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:snowflake-connector-python
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:authlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:httpx
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:plotly
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:orjson
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:sqlalchemy
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:httptools
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:uvloop
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:rich
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
security:
  execution_model: "network_service"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["network_socket", "filesystem_read_write"]
  trust_notes: "Run behind your own authentication for anything sensitive; secrets belong in Streamlit config/env, never committed scripts."
evidence:
  - {"id": "ev-001", "claim": "The streamlit/streamlit repository is Apache-2.0 licensed and presents Streamlit for Python data apps.", "source_url": "https://github.com/streamlit/streamlit", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Streamlit documentation covers building apps with widgets, charts, and session state.", "source_url": "https://docs.streamlit.io", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official streamlit/streamlit release 1.68.0 confirms version 1.68.0.", source_url: "https://github.com/streamlit/streamlit/releases/tag/1.68.0", source_tier: "tier1_official_primary", version_scope: "1.68.0", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official streamlit/streamlit releases page publishes the 1.x release history used for tracked majors.", source_url: "https://github.com/streamlit/streamlit/releases", source_tier: "tier1_official_primary", version_scope: "1.x", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official streamlit/streamlit lib/pyproject.toml at 1.68.0 declares click for streamlit@1.68.0."
    source_url: "https://github.com/streamlit/streamlit/blob/1.68.0/lib/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official streamlit/streamlit lib/pyproject.toml at 1.68.0 declares numpy for streamlit@1.68.0."
    source_url: "https://github.com/streamlit/streamlit/blob/1.68.0/lib/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official streamlit/streamlit lib/pyproject.toml at 1.68.0 declares packaging for streamlit@1.68.0."
    source_url: "https://github.com/streamlit/streamlit/blob/1.68.0/lib/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official streamlit/streamlit lib/pyproject.toml at 1.68.0 declares pandas for streamlit@1.68.0."
    source_url: "https://github.com/streamlit/streamlit/blob/1.68.0/lib/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official streamlit/streamlit lib/pyproject.toml at 1.68.0 declares pillow for streamlit@1.68.0."
    source_url: "https://github.com/streamlit/streamlit/blob/1.68.0/lib/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official streamlit/streamlit lib/pyproject.toml at 1.68.0 declares pydeck for streamlit@1.68.0."
    source_url: "https://github.com/streamlit/streamlit/blob/1.68.0/lib/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official streamlit/streamlit lib/pyproject.toml at 1.68.0 declares protobuf for streamlit@1.68.0."
    source_url: "https://github.com/streamlit/streamlit/blob/1.68.0/lib/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official streamlit/streamlit lib/pyproject.toml at 1.68.0 declares pyarrow for streamlit@1.68.0."
    source_url: "https://github.com/streamlit/streamlit/blob/1.68.0/lib/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official streamlit/streamlit lib/pyproject.toml at 1.68.0 declares requests for streamlit@1.68.0."
    source_url: "https://github.com/streamlit/streamlit/blob/1.68.0/lib/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official streamlit/streamlit lib/pyproject.toml at 1.68.0 declares uvicorn for streamlit@1.68.0."
    source_url: "https://github.com/streamlit/streamlit/blob/1.68.0/lib/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official streamlit/streamlit lib/pyproject.toml at 1.68.0 declares anyio for streamlit@1.68.0."
    source_url: "https://github.com/streamlit/streamlit/blob/1.68.0/lib/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official streamlit/streamlit lib/pyproject.toml at 1.68.0 declares python-multipart for streamlit@1.68.0."
    source_url: "https://github.com/streamlit/streamlit/blob/1.68.0/lib/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official streamlit/streamlit lib/pyproject.toml at 1.68.0 declares websockets for streamlit@1.68.0."
    source_url: "https://github.com/streamlit/streamlit/blob/1.68.0/lib/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official streamlit/streamlit lib/pyproject.toml at 1.68.0 declares itsdangerous for streamlit@1.68.0."
    source_url: "https://github.com/streamlit/streamlit/blob/1.68.0/lib/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official streamlit/streamlit lib/pyproject.toml at 1.68.0 declares watchdog for streamlit@1.68.0."
    source_url: "https://github.com/streamlit/streamlit/blob/1.68.0/lib/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official streamlit/streamlit lib/pyproject.toml at 1.68.0 declares snowflake-connector-python for streamlit@1.68.0."
    source_url: "https://github.com/streamlit/streamlit/blob/1.68.0/lib/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official streamlit/streamlit lib/pyproject.toml at 1.68.0 declares Authlib for streamlit@1.68.0."
    source_url: "https://github.com/streamlit/streamlit/blob/1.68.0/lib/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official streamlit/streamlit lib/pyproject.toml at 1.68.0 declares httpx for streamlit@1.68.0."
    source_url: "https://github.com/streamlit/streamlit/blob/1.68.0/lib/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official streamlit/streamlit lib/pyproject.toml at 1.68.0 declares matplotlib for streamlit@1.68.0."
    source_url: "https://github.com/streamlit/streamlit/blob/1.68.0/lib/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-024"
    claim: "Official streamlit/streamlit lib/pyproject.toml at 1.68.0 declares plotly for streamlit@1.68.0."
    source_url: "https://github.com/streamlit/streamlit/blob/1.68.0/lib/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-025"
    claim: "Official streamlit/streamlit lib/pyproject.toml at 1.68.0 declares orjson for streamlit@1.68.0."
    source_url: "https://github.com/streamlit/streamlit/blob/1.68.0/lib/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-026"
    claim: "Official streamlit/streamlit lib/pyproject.toml at 1.68.0 declares SQLAlchemy for streamlit@1.68.0."
    source_url: "https://github.com/streamlit/streamlit/blob/1.68.0/lib/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-027"
    claim: "Official streamlit/streamlit lib/pyproject.toml at 1.68.0 declares httptools for streamlit@1.68.0."
    source_url: "https://github.com/streamlit/streamlit/blob/1.68.0/lib/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-028"
    claim: "Official streamlit/streamlit lib/pyproject.toml at 1.68.0 declares uvloop for streamlit@1.68.0."
    source_url: "https://github.com/streamlit/streamlit/blob/1.68.0/lib/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-029"
    claim: "Official streamlit/streamlit lib/pyproject.toml at 1.68.0 declares rich for streamlit@1.68.0."
    source_url: "https://github.com/streamlit/streamlit/blob/1.68.0/lib/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Component and caching APIs evolve across releases; pin streamlit and test apps against the pinned version."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "streamlit"
  install_command: "pip install streamlit"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with pandas/numpy-class companions from your environment"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Streamlit

## Overview
Streamlit lets a Python script become an interactive web application: widgets re-run the script top-to-bottom, charts and tables render data, and session/cache primitives carry state and expensive computations. It is the fast path for internal data apps, dashboards, and LLM/ML tool prototypes built by Python teams without frontend code.

## When to use
- You want an interactive data app or internal tool as a single Python script, no frontend code.
- You are prototyping dashboards, model explorers, or LLM app UIs for a known internal audience.

## When to avoid
- You need fine-grained custom UI/UX or a multi-page product frontend with bespoke routing.
- You need strict production auth/tenancy; Streamlit apps need a gateway in front for that.

## Installation and setup
Install the PyPI wheel and run scripts with the streamlit CLI:
```bash
pip install streamlit
```

## Configuration and usage
A minimal interactive app with a widget and cached computation:
```python
import streamlit as st

st.title("Threshold explorer")
threshold = st.slider("Threshold", 0.0, 1.0, 0.5)
st.write(f"Selected threshold: {threshold:.2f}")
```

## Limitations and trade-offs
- Rerun execution model makes long-running apps need deliberate caching/fragment design.
- Custom branding, routing, and pixel-level UX belong to a real frontend framework, not Streamlit.

## Security and trust
- Put authentication and network restrictions in front of any app handling sensitive data.
- Keep secrets in environment/config outside the repo; pin streamlit wheels in your lockfile.

## Version notes
- Releases are versioned on GitHub/PyPI; pin streamlit with your Python environment and rerun app smoke tests per upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Streamlit repository | https://github.com/streamlit/streamlit | 2026-12-11 |
| `ev-002` | Streamlit documentation | https://docs.streamlit.io | 2026-12-11 |

**Unknowns:** Component and caching APIs evolve across releases; pin streamlit and test apps against the pinned version. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
