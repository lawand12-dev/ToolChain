---
schema_version: "2.0.0"
id: "tech:google-cloud-aiplatform"
record_revision: 3
kind: "library"
name: "google-cloud-aiplatform"
aliases: []
summary: google-cloud-aiplatform is the Google Gemini platform SDK for Python, where Gemini platform was formerly known as Vertex AI.
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["python"]
external_ids: {pypi_package: "google-cloud-aiplatform", github_repo: "googleapis/python-aiplatform"}
links:
  official_site: null
  documentation: "https://cloud.google.com/python/docs/reference/aiplatform/latest"
  repository: "https://github.com/googleapis/python-aiplatform"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "python-aiplatform SDK repo states Apache-2.0 license; no price stated for the SDK."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 2.12.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.12.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2020-11-09"},{"major":"1","status":"unknown","released_at":"2021-05-19"},{"major":"2","status":"current","released_at":"2026-06-25"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Vertex AI API client library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:google-auth
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:gemini-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:docstring-parser
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:requests-toolbelt
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:httpx
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:arrow
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:tensorflow
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:litellm
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:mlflow
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:urllib3
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:uvicorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:jsonschema
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:ruamel-yaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:werkzeug
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:fastapi
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:scikit-learn
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
  - target_id: tech:nltk
    relation: requires
    status: unknown
    evidence_ids: ["ev-030"]
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-031"]
  - target_id: tech:ipython
    relation: requires
    status: unknown
    evidence_ids: ["ev-032"]
  - target_id: tech:jinja2
    relation: requires
    status: unknown
    evidence_ids: ["ev-033"]
  - target_id: tech:pytest-asyncio
    relation: requires
    status: unknown
    evidence_ids: ["ev-034"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-035"]
  - target_id: tech:pytest-xdist
    relation: requires
    status: unknown
    evidence_ids: ["ev-036"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-037"]
  - target_id: tech:pytorch
    relation: requires
    status: unknown
    evidence_ids: ["ev-038"]
  - target_id: tech:xgboost
    relation: requires
    status: unknown
    evidence_ids: ["ev-039"]
  - target_id: tech:google-adk
    relation: requires
    status: unknown
    evidence_ids: ["ev-040"]
  - target_id: tech:cloudpickle
    relation: requires
    status: unknown
    evidence_ids: ["ev-041"]
  - target_id: tech:langchain
    relation: requires
    status: unknown
    evidence_ids: ["ev-042"]
  - target_id: tech:langgraph
    relation: requires
    status: unknown
    evidence_ids: ["ev-043"]
  - target_id: tech:llama-index
    relation: requires
    status: unknown
    evidence_ids: ["ev-044"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in the googleapis/python-aiplatform repository states the license terms governing google-cloud-aiplatform.", source_url: "https://github.com/googleapis/python-aiplatform/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "2.12.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official googleapis/python-aiplatform README documents google-cloud-aiplatform installation, usage, and project features.", source_url: "https://github.com/googleapis/python-aiplatform/blob/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official googleapis/python-aiplatform repository presents the google-cloud-aiplatform source code, documentation, and project history.", source_url: "https://github.com/googleapis/python-aiplatform", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: python-aiplatform SDK repo states Apache-2.0 license; no price stated for the SDK. (accessed 2026-12-12).", "source_url": "https://github.com/googleapis/python-aiplatform", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official setup.py manifest in the googleapis/python-aiplatform repository defines the google-cloud-aiplatform package build and metadata for version 2.12.0.", source_url: "https://github.com/googleapis/python-aiplatform/blob/main/setup.py", source_tier: "tier1_official_primary", version_scope: "2.12.0", observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official googleapis/python-aiplatform releases page publishes the 2.x release history used for tracked majors of google-cloud-aiplatform."
    source_url: "https://github.com/googleapis/python-aiplatform/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official setup.py manifest in the googleapis/python-aiplatform repository lists google-auth as a google-cloud-aiplatform dependency."
    source_url: "https://github.com/googleapis/python-aiplatform/blob/main/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official setup.py manifest in the googleapis/python-aiplatform repository lists packaging as a google-cloud-aiplatform dependency."
    source_url: "https://github.com/googleapis/python-aiplatform/blob/main/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official setup.py manifest in the googleapis/python-aiplatform repository lists google-genai as a google-cloud-aiplatform dependency."
    source_url: "https://github.com/googleapis/python-aiplatform/blob/main/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official setup.py manifest in the googleapis/python-aiplatform repository lists pydantic as a google-cloud-aiplatform dependency."
    source_url: "https://github.com/googleapis/python-aiplatform/blob/main/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official setup.py manifest in the googleapis/python-aiplatform repository lists docstring_parser as a google-cloud-aiplatform dependency."
    source_url: "https://github.com/googleapis/python-aiplatform/blob/main/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official setup.py manifest in the googleapis/python-aiplatform repository lists requests as a google-cloud-aiplatform dependency."
    source_url: "https://github.com/googleapis/python-aiplatform/blob/main/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official setup.py manifest in the googleapis/python-aiplatform repository lists requests-toolbelt as a google-cloud-aiplatform dependency."
    source_url: "https://github.com/googleapis/python-aiplatform/blob/main/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official setup.py manifest in the googleapis/python-aiplatform repository lists httpx as a google-cloud-aiplatform dependency."
    source_url: "https://github.com/googleapis/python-aiplatform/blob/main/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official setup.py manifest in the googleapis/python-aiplatform repository lists pyarrow as a google-cloud-aiplatform dependency."
    source_url: "https://github.com/googleapis/python-aiplatform/blob/main/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official setup.py manifest in the googleapis/python-aiplatform repository lists tensorflow as a google-cloud-aiplatform dependency."
    source_url: "https://github.com/googleapis/python-aiplatform/blob/main/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official setup.py manifest in the googleapis/python-aiplatform repository lists pandas as a google-cloud-aiplatform dependency."
    source_url: "https://github.com/googleapis/python-aiplatform/blob/main/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official setup.py manifest in the googleapis/python-aiplatform repository lists tqdm as a google-cloud-aiplatform dependency."
    source_url: "https://github.com/googleapis/python-aiplatform/blob/main/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official setup.py manifest in the googleapis/python-aiplatform repository lists litellm as a google-cloud-aiplatform dependency."
    source_url: "https://github.com/googleapis/python-aiplatform/blob/main/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official setup.py manifest in the googleapis/python-aiplatform repository lists numpy as a google-cloud-aiplatform dependency."
    source_url: "https://github.com/googleapis/python-aiplatform/blob/main/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official setup.py manifest in the googleapis/python-aiplatform repository lists pyyaml as a google-cloud-aiplatform dependency."
    source_url: "https://github.com/googleapis/python-aiplatform/blob/main/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official setup.py manifest in the googleapis/python-aiplatform repository lists mlflow as a google-cloud-aiplatform dependency."
    source_url: "https://github.com/googleapis/python-aiplatform/blob/main/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official setup.py manifest in the googleapis/python-aiplatform repository lists urllib3 as a google-cloud-aiplatform dependency."
    source_url: "https://github.com/googleapis/python-aiplatform/blob/main/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-024"
    claim: "Official setup.py manifest in the googleapis/python-aiplatform repository lists uvicorn as a google-cloud-aiplatform dependency."
    source_url: "https://github.com/googleapis/python-aiplatform/blob/main/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-025"
    claim: "Official setup.py manifest in the googleapis/python-aiplatform repository lists jsonschema as a google-cloud-aiplatform dependency."
    source_url: "https://github.com/googleapis/python-aiplatform/blob/main/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-026"
    claim: "Official setup.py manifest in the googleapis/python-aiplatform repository lists ruamel.yaml as a google-cloud-aiplatform dependency."
    source_url: "https://github.com/googleapis/python-aiplatform/blob/main/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-027"
    claim: "Official setup.py manifest in the googleapis/python-aiplatform repository lists werkzeug as a google-cloud-aiplatform dependency."
    source_url: "https://github.com/googleapis/python-aiplatform/blob/main/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-028"
    claim: "Official setup.py manifest in the googleapis/python-aiplatform repository lists fastapi as a google-cloud-aiplatform dependency."
    source_url: "https://github.com/googleapis/python-aiplatform/blob/main/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-029"
    claim: "Official setup.py manifest in the googleapis/python-aiplatform repository lists scikit-learn as a google-cloud-aiplatform dependency."
    source_url: "https://github.com/googleapis/python-aiplatform/blob/main/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-030"
    claim: "Official setup.py manifest in the googleapis/python-aiplatform repository lists nltk as a google-cloud-aiplatform dependency."
    source_url: "https://github.com/googleapis/python-aiplatform/blob/main/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-031"
    claim: "Official setup.py manifest in the googleapis/python-aiplatform repository lists aiohttp as a google-cloud-aiplatform dependency."
    source_url: "https://github.com/googleapis/python-aiplatform/blob/main/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-032"
    claim: "Official setup.py manifest in the googleapis/python-aiplatform repository lists ipython as a google-cloud-aiplatform dependency."
    source_url: "https://github.com/googleapis/python-aiplatform/blob/main/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-033"
    claim: "Official setup.py manifest in the googleapis/python-aiplatform repository lists jinja2 as a google-cloud-aiplatform dependency."
    source_url: "https://github.com/googleapis/python-aiplatform/blob/main/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-034"
    claim: "Official setup.py manifest in the googleapis/python-aiplatform repository lists pytest-asyncio as a google-cloud-aiplatform dependency."
    source_url: "https://github.com/googleapis/python-aiplatform/blob/main/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-035"
    claim: "Official setup.py manifest in the googleapis/python-aiplatform repository lists pytest-cov as a google-cloud-aiplatform dependency."
    source_url: "https://github.com/googleapis/python-aiplatform/blob/main/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-036"
    claim: "Official setup.py manifest in the googleapis/python-aiplatform repository lists pytest-xdist as a google-cloud-aiplatform dependency."
    source_url: "https://github.com/googleapis/python-aiplatform/blob/main/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-037"
    claim: "Official setup.py manifest in the googleapis/python-aiplatform repository lists Pillow as a google-cloud-aiplatform dependency."
    source_url: "https://github.com/googleapis/python-aiplatform/blob/main/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-038"
    claim: "Official setup.py manifest in the googleapis/python-aiplatform repository lists torch as a google-cloud-aiplatform dependency."
    source_url: "https://github.com/googleapis/python-aiplatform/blob/main/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-039"
    claim: "Official setup.py manifest in the googleapis/python-aiplatform repository lists xgboost as a google-cloud-aiplatform dependency."
    source_url: "https://github.com/googleapis/python-aiplatform/blob/main/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-040"
    claim: "Official setup.py manifest in the googleapis/python-aiplatform repository lists google-adk as a google-cloud-aiplatform dependency."
    source_url: "https://github.com/googleapis/python-aiplatform/blob/main/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-041"
    claim: "Official setup.py manifest in the googleapis/python-aiplatform repository lists cloudpickle as a google-cloud-aiplatform dependency."
    source_url: "https://github.com/googleapis/python-aiplatform/blob/main/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-042"
    claim: "Official setup.py manifest in the googleapis/python-aiplatform repository lists langchain as a google-cloud-aiplatform dependency."
    source_url: "https://github.com/googleapis/python-aiplatform/blob/main/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-043"
    claim: "Official setup.py manifest in the googleapis/python-aiplatform repository lists langgraph as a google-cloud-aiplatform dependency."
    source_url: "https://github.com/googleapis/python-aiplatform/blob/main/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-044"
    claim: "Official setup.py manifest in the googleapis/python-aiplatform repository lists llama-index as a google-cloud-aiplatform dependency."
    source_url: "https://github.com/googleapis/python-aiplatform/blob/main/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-045"
    claim: "Official googleapis/python-aiplatform releases page publishes the 2.x release history used for tracked majors of google-cloud-aiplatform."
    source_url: "https://github.com/googleapis/python-aiplatform/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: ev-046
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/googleapis/python-aiplatform). README.rst: ''Google Gemini platform SDK for Python'' and ''Gemini platform was formerly known as Vertex AI.'''
    source_url: https://github.com/googleapis/python-aiplatform
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "google-cloud-aiplatform"
  install_command: "pip install google-cloud-aiplatform"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Google LLC
  type: unknown
---

# google-cloud-aiplatform

## Overview
Vertex AI API client library.

## When to use
- You are working on a pypi project and need: Vertex AI API client library.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install google-cloud-aiplatform
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.12.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists google-cloud-aiplatform version 2.12.0 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/google-cloud-aiplatform/json | 2026-12-12 |
| `ev-002` | Demand evidence: 90,076,625 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/google-cloud-aiplatform | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
