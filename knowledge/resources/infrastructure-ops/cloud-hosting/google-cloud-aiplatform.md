---
schema_version: "2.0.0"
id: "tech:google-cloud-aiplatform"
record_revision: 2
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
  documentation: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
  - {"id": "ev-001", "claim": "PyPI registry lists google-cloud-aiplatform version 2.12.0 (accessed 2026-12-12); license terms were not captured as SPDX in this record.", "source_url": "https://pypi.org/pypi/google-cloud-aiplatform/json", "source_tier": "tier2_registry_advisory", "version_scope": "2.12.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 90,076,625 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/google-cloud-aiplatform", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "LICENSE file text in the project repository identifies Apache-2.0 terms (accessed 2026-12-12).", "source_url": "https://raw.githubusercontent.com/googleapis/python-aiplatform/HEAD/LICENSE", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: python-aiplatform SDK repo states Apache-2.0 license; no price stated for the SDK. (accessed 2026-12-12).", "source_url": "https://github.com/googleapis/python-aiplatform", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-005","claim":"PyPI registry confirms google-cloud-aiplatform module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/google-cloud-aiplatform/json","source_tier":"tier2_registry_advisory","version_scope":"2.12.0","observed_at":"2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:google-cloud-aiplatform: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/google-cloud-aiplatform/json).'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:google-auth for tech:google-cloud-aiplatform: PyPI requires_dist of google-cloud-aiplatform@2.12.0: google-auth<3.0.0,>=2.47.0 (source: https://pypi.org/pypi/google-cloud-aiplatform/json).'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:google-cloud-aiplatform: PyPI requires_dist of google-cloud-aiplatform@2.12.0: packaging>=14.3 (source: https://pypi.org/pypi/google-cloud-aiplatform/json).'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:gemini-api for tech:google-cloud-aiplatform: PyPI requires_dist of google-cloud-aiplatform: google-genai<3.0.0,>=1.37.0 (source: https://pypi.org/pypi/google-cloud-aiplatform/json).'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:google-cloud-aiplatform: PyPI requires_dist of google-cloud-aiplatform@2.12.0: pydantic<3 (source: https://pypi.org/pypi/google-cloud-aiplatform/json).'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:docstring-parser for tech:google-cloud-aiplatform: PyPI requires_dist of google-cloud-aiplatform@2.12.0: docstring_parser<1 (source: https://pypi.org/pypi/google-cloud-aiplatform/json).'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:google-cloud-aiplatform: PyPI requires_dist of google-cloud-aiplatform@2.12.0: requests>=2.28.1; extra == "endpoint" (source: https://pypi.org/pypi/google-cloud-aiplatform/json).'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:requests-toolbelt for tech:google-cloud-aiplatform: PyPI requires_dist of google-cloud-aiplatform: requests-toolbelt<=1.0.0 (source: https://pypi.org/pypi/google-cloud-aiplatform/json).'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:httpx for tech:google-cloud-aiplatform: PyPI requires_dist of google-cloud-aiplatform@2.12.0: httpx<=0.28.1,>=0.23.0; extra == "full" (source: https://pypi.org/pypi/google-cloud-aiplatform/json).'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:arrow for tech:google-cloud-aiplatform: PyPI requires_dist of google-cloud-aiplatform: pyarrow>=10.0.1 (source: https://pypi.org/pypi/google-cloud-aiplatform/json).'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:tensorflow for tech:google-cloud-aiplatform: PyPI requires_dist of google-cloud-aiplatform: tensorflow<3.0.0,>=2.3.0 (source: https://pypi.org/pypi/google-cloud-aiplatform/json).'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:google-cloud-aiplatform: PyPI requires_dist of google-cloud-aiplatform@2.12.0: pandas>=1.0.0; extra == "full" (source: https://pypi.org/pypi/google-cloud-aiplatform/json).'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:tqdm for tech:google-cloud-aiplatform: PyPI requires_dist of google-cloud-aiplatform@2.12.0: tqdm>=4.23.0; extra == "full" (source: https://pypi.org/pypi/google-cloud-aiplatform/json).'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:litellm for tech:google-cloud-aiplatform: PyPI requires_dist of google-cloud-aiplatform: litellm!=1.107.0,<1.110.0,>=1.106.5 (source: https://pypi.org/pypi/google-cloud-aiplatform/json).'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:google-cloud-aiplatform: PyPI requires_dist of google-cloud-aiplatform@2.12.0: numpy>=1.15.0; extra == "full" (source: https://pypi.org/pypi/google-cloud-aiplatform/json).'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:google-cloud-aiplatform: PyPI requires_dist of google-cloud-aiplatform@2.12.0: pyyaml<7,>=5.3.1; extra == "full" (source: https://pypi.org/pypi/google-cloud-aiplatform/json).'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:mlflow for tech:google-cloud-aiplatform: PyPI requires_dist of google-cloud-aiplatform: mlflow<=2.16.0,>=1.27.0 (source: https://pypi.org/pypi/google-cloud-aiplatform/json).'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:urllib3 for tech:google-cloud-aiplatform: PyPI requires_dist of google-cloud-aiplatform@2.12.0: urllib3<1.27,>=1.21.1; extra == "full" (source: https://pypi.org/pypi/google-cloud-aiplatform/json).'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:uvicorn for tech:google-cloud-aiplatform: PyPI requires_dist of google-cloud-aiplatform@2.12.0: uvicorn[standard]>=0.16.0; extra == "full" (source: https://pypi.org/pypi/google-cloud-aiplatform/json).'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:jsonschema for tech:google-cloud-aiplatform: PyPI requires_dist of google-cloud-aiplatform@2.12.0: jsonschema; extra == "full" (source: https://pypi.org/pypi/google-cloud-aiplatform/json).'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: 'Staging draft evidence: relationship requires tech:ruamel-yaml for tech:google-cloud-aiplatform: PyPI requires_dist of google-cloud-aiplatform@2.12.0: ruamel.yaml; extra == "full" (source: https://pypi.org/pypi/google-cloud-aiplatform/json).'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: 'Staging draft evidence: relationship requires tech:werkzeug for tech:google-cloud-aiplatform: PyPI requires_dist of google-cloud-aiplatform@2.12.0: werkzeug<4.0.0,>=2.0.0; extra == "full" (source: https://pypi.org/pypi/google-cloud-aiplatform/json).'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-028
    claim: 'Staging draft evidence: relationship requires tech:fastapi for tech:google-cloud-aiplatform: PyPI requires_dist of google-cloud-aiplatform@2.12.0: fastapi<=0.124.4,>=0.71.0; extra == "full" (source: https://pypi.org/pypi/google-cloud-aiplatform/json).'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-029
    claim: 'Staging draft evidence: relationship requires tech:scikit-learn for tech:google-cloud-aiplatform: PyPI requires_dist of google-cloud-aiplatform: scikit-learn<1.6.0 (source: https://pypi.org/pypi/google-cloud-aiplatform/json).'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-030
    claim: 'Staging draft evidence: relationship requires tech:nltk for tech:google-cloud-aiplatform: PyPI requires_dist of google-cloud-aiplatform@2.12.0: nltk; extra == "testing" (source: https://pypi.org/pypi/google-cloud-aiplatform/json).'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-031
    claim: 'Staging draft evidence: relationship requires tech:aiohttp for tech:google-cloud-aiplatform: PyPI requires_dist of google-cloud-aiplatform@2.12.0: aiohttp; extra == "testing" (source: https://pypi.org/pypi/google-cloud-aiplatform/json).'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-032
    claim: 'Staging draft evidence: relationship requires tech:ipython for tech:google-cloud-aiplatform: PyPI requires_dist of google-cloud-aiplatform@2.12.0: ipython; extra == "testing" (source: https://pypi.org/pypi/google-cloud-aiplatform/json).'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-033
    claim: 'Staging draft evidence: relationship requires tech:jinja2 for tech:google-cloud-aiplatform: PyPI requires_dist of google-cloud-aiplatform@2.12.0: jinja2; extra == "testing" (source: https://pypi.org/pypi/google-cloud-aiplatform/json).'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-034
    claim: 'Staging draft evidence: relationship requires tech:pytest-asyncio for tech:google-cloud-aiplatform: PyPI requires_dist of google-cloud-aiplatform@2.12.0: pytest-asyncio; extra == "testing" (source: https://pypi.org/pypi/google-cloud-aiplatform/json).'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-035
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:google-cloud-aiplatform: PyPI requires_dist of google-cloud-aiplatform@2.12.0: pytest-cov; extra == "testing" (source: https://pypi.org/pypi/google-cloud-aiplatform/json).'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-036
    claim: 'Staging draft evidence: relationship requires tech:pytest-xdist for tech:google-cloud-aiplatform: PyPI requires_dist of google-cloud-aiplatform@2.12.0: pytest-xdist; extra == "testing" (source: https://pypi.org/pypi/google-cloud-aiplatform/json).'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-037
    claim: 'Staging draft evidence: relationship requires tech:pillow for tech:google-cloud-aiplatform: PyPI requires_dist of google-cloud-aiplatform@2.12.0: Pillow; extra == "testing" (source: https://pypi.org/pypi/google-cloud-aiplatform/json).'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-038
    claim: 'Staging draft evidence: relationship requires tech:pytorch for tech:google-cloud-aiplatform: PyPI requires_dist of google-cloud-aiplatform: torch<2.1.0,>=2.0.0 (source: https://pypi.org/pypi/google-cloud-aiplatform/json).'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-039
    claim: 'Staging draft evidence: relationship requires tech:xgboost for tech:google-cloud-aiplatform: PyPI requires_dist of google-cloud-aiplatform@2.12.0: xgboost; extra == "testing" (source: https://pypi.org/pypi/google-cloud-aiplatform/json).'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-040
    claim: 'Staging draft evidence: relationship requires tech:google-adk for tech:google-cloud-aiplatform: PyPI requires_dist of google-cloud-aiplatform@2.12.0: google-adk<3.0.0,>=1.27.0; extra == "adk" (source: https://pypi.org/pypi/google-cloud-aiplatform/json).'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-041
    claim: 'Staging draft evidence: relationship requires tech:cloudpickle for tech:google-cloud-aiplatform: PyPI requires_dist of google-cloud-aiplatform@2.12.0: cloudpickle<4.0,>=3.0; extra == "adk-testing" (source: https://pypi.org/pypi/google-cloud-aiplatform/json).'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-042
    claim: 'Staging draft evidence: relationship requires tech:langchain for tech:google-cloud-aiplatform: PyPI requires_dist of google-cloud-aiplatform@2.12.0: langchain<2.0.0,>=1.0.0; extra == "langchain" (source: https://pypi.org/pypi/google-cloud-aiplatform/json).'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-043
    claim: 'Staging draft evidence: relationship requires tech:langgraph for tech:google-cloud-aiplatform: PyPI requires_dist of google-cloud-aiplatform@2.12.0: langgraph<2.0.0,>=1.0.0; extra == "langchain" (source: https://pypi.org/pypi/google-cloud-aiplatform/json).'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-044
    claim: 'Staging draft evidence: relationship requires tech:llama-index for tech:google-cloud-aiplatform: PyPI requires_dist of google-cloud-aiplatform@2.12.0: llama-index; extra == "llama-index" (source: https://pypi.org/pypi/google-cloud-aiplatform/json).'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-045
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/google-cloud-aiplatform/json). pypi releases: major 0 last published 2021-05-17; major 2 first published 2026-06-25; zero publishes since'
    source_url: https://pypi.org/pypi/google-cloud-aiplatform/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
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
