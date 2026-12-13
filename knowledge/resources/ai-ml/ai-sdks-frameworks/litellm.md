---
schema_version: "2.0.0"
id: "tech:litellm"
record_revision: 2
kind: "library"
name: "litellm"
aliases: []
summary: "Library to easily interface with LLM API providers."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "litellm", github_repo: "BerriAI/litellm"}
links:
  official_site: "https://docs.litellm.ai"
  documentation: https://docs.litellm.ai/docs/
  repository: "https://github.com/BerriAI/litellm"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 1.113.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.113.3", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2023-07-27"}, {major: "1", status: "current", released_at: "2023-11-14"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Library to easily interface with LLM API providers."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:filelock
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:httpx
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:openai-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:python-dotenv
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:importlib-metadata
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:tiktoken
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:tokenizers
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:huggingface-hub
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:jinja2
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:anyio
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:async-timeout
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:pydantic-settings
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:jsonschema
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:boto3
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:keyring
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:tomlkit
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:psycopg
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
  - target_id: tech:google-cloud-aiplatform
    relation: requires
    status: unknown
    evidence_ids: ["ev-030"]
  - target_id: tech:grpc
    relation: requires
    status: unknown
    evidence_ids: ["ev-031"]
  - target_id: tech:mcp
    relation: requires
    status: unknown
    evidence_ids: ["ev-032"]
  - target_id: tech:mlflow
    relation: requires
    status: unknown
    evidence_ids: ["ev-033"]
  - target_id: tech:sqlalchemy
    relation: requires
    status: unknown
    evidence_ids: ["ev-034"]
  - target_id: tech:alembic
    relation: requires
    status: unknown
    evidence_ids: ["ev-035"]
  - target_id: tech:gunicorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-036"]
  - target_id: tech:uvicorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-037"]
  - target_id: tech:granian
    relation: requires
    status: unknown
    evidence_ids: ["ev-038"]
  - target_id: tech:uvloop
    relation: requires
    status: unknown
    evidence_ids: ["ev-039"]
  - target_id: tech:fastapi
    relation: requires
    status: unknown
    evidence_ids: ["ev-040"]
  - target_id: tech:backoff
    relation: requires
    status: unknown
    evidence_ids: ["ev-041"]
  - target_id: tech:rq
    relation: requires
    status: unknown
    evidence_ids: ["ev-042"]
  - target_id: tech:pyjwt
    relation: requires
    status: unknown
    evidence_ids: ["ev-043"]
  - target_id: tech:python-multipart
    relation: requires
    status: unknown
    evidence_ids: ["ev-044"]
  - target_id: tech:cryptography
    relation: requires
    status: unknown
    evidence_ids: ["ev-045"]
  - target_id: tech:pynacl
    relation: requires
    status: unknown
    evidence_ids: ["ev-046"]
  - target_id: tech:websockets
    relation: requires
    status: unknown
    evidence_ids: ["ev-047"]
  - target_id: tech:polars
    relation: requires
    status: unknown
    evidence_ids: ["ev-048"]
  - target_id: tech:gemini-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-049"]
  - target_id: tech:anthropic-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-050"]
  - target_id: tech:prometheus-client
    relation: requires
    status: unknown
    evidence_ids: ["ev-051"]
  - target_id: tech:langfuse
    relation: requires
    status: unknown
    evidence_ids: ["ev-052"]
  - target_id: tech:pypdf
    relation: requires
    status: unknown
    evidence_ids: ["ev-053"]
  - target_id: tech:protobuf
    relation: requires
    status: unknown
    evidence_ids: ["ev-054"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-055"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists litellm version 1.113.3 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/litellm/json", "source_tier": "tier2_registry_advisory", "version_scope": "1.113.3", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 119,867,055 PyPI downloads last month (pypistats.org); named in agent-framework provider lists (docs.composio.dev).", "source_url": "https://pypistats.org/packages/litellm", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms litellm module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/litellm/json","source_tier":"tier2_registry_advisory","version_scope":"1.113.3","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:litellm: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:litellm: links.documentation (source: https://github.com/BerriAI/litellm).'
    source_url: https://github.com/BerriAI/litellm
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:filelock for tech:litellm: PyPI requires_dist of litellm@1.113.4: filelock<5,>=3.16.1 (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:httpx for tech:litellm: PyPI requires_dist of litellm@1.113.4: httpx[http2]<1.0,>=0.28.0 (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:openai-api for tech:litellm: PyPI requires_dist of litellm@1.113.4: openai<4.0.0,>=2.20.0 (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:python-dotenv for tech:litellm: PyPI requires_dist of litellm@1.113.4: python-dotenv<2.0,>=1.0.0 (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:litellm: PyPI requires_dist of litellm@1.113.4: pyyaml<7.0,>=6.0.3 (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:litellm: PyPI requires_dist of litellm@1.113.4: packaging>=24.0 (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:importlib-metadata for tech:litellm: PyPI requires_dist of litellm@1.113.4: importlib-metadata<9.0,>=8.0.0 (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:tiktoken for tech:litellm: PyPI requires_dist of litellm@1.113.4: tiktoken<1.0,>=0.8.0; python_full_version < "3.14" (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:tokenizers for tech:litellm: PyPI requires_dist of litellm@1.113.4: tokenizers<1.0,>=0.21.0 (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:huggingface-hub for tech:litellm: PyPI requires_dist of litellm@1.113.4: huggingface-hub<3.0,>=0.34.0 (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:click for tech:litellm: PyPI requires_dist of litellm@1.113.4: click<9.0,>=8.0.0 (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:jinja2 for tech:litellm: PyPI requires_dist of litellm@1.113.4: jinja2<4.0,>=3.1.6 (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:aiohttp for tech:litellm: PyPI requires_dist of litellm@1.113.4: aiohttp<4.0,>=3.14.2 (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:anyio for tech:litellm: PyPI requires_dist of litellm@1.113.4: anyio<5.0,>=4.14.0 (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:async-timeout for tech:litellm: PyPI requires_dist of litellm@1.113.4: async-timeout<6.0,>=4.0.3; python_full_version < "3.11" (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:litellm: PyPI requires_dist of litellm@1.113.4: pydantic<3.0.0,>=2.11.0; python_full_version < "3.14" (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:pydantic-settings for tech:litellm: PyPI requires_dist of litellm@1.113.4: pydantic-settings<3.0,>=2.14.1 (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:jsonschema for tech:litellm: PyPI requires_dist of litellm@1.113.4: jsonschema<5.0,>=4.0.0 (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:boto3 for tech:litellm: PyPI requires_dist of litellm@1.113.4: boto3<2.0,>=1.43.117 (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: 'Staging draft evidence: relationship requires tech:keyring for tech:litellm: PyPI requires_dist of litellm@1.113.4: keyring<26.0,>=25.6.0; extra == "cli" (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-028
    claim: 'Staging draft evidence: relationship requires tech:tomlkit for tech:litellm: PyPI requires_dist of litellm@1.113.4: tomlkit<1.0,>=0.13.3; extra == "cli" (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-029
    claim: 'Staging draft evidence: relationship requires tech:psycopg for tech:litellm: PyPI requires_dist of litellm@1.113.4: psycopg<4.0,>=3.2; extra == "extra-proxy" (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-030
    claim: 'Staging draft evidence: relationship requires tech:google-cloud-aiplatform for tech:litellm: PyPI requires_dist of litellm@1.113.4: google-cloud-aiplatform<2.0,>=1.133.0; extra == "google" (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-031
    claim: 'Staging draft evidence: relationship requires tech:grpc for tech:litellm: PyPI requires_dist of litellm@1.113.4: grpcio==1.84.1; extra == "grpc" (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-032
    claim: 'Staging draft evidence: relationship requires tech:mcp for tech:litellm: PyPI requires_dist of litellm@1.113.4: mcp<3,>=2.3.0; extra == "mcp" (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-033
    claim: 'Staging draft evidence: relationship requires tech:mlflow for tech:litellm: PyPI requires_dist of litellm@1.113.4: mlflow<4.0,>=3.17.2; extra == "mlflow" (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-034
    claim: 'Staging draft evidence: relationship requires tech:sqlalchemy for tech:litellm: PyPI requires_dist of litellm@1.113.4: sqlalchemy<2.1,>=2.0.49; extra == "proxy" (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-035
    claim: 'Staging draft evidence: relationship requires tech:alembic for tech:litellm: PyPI requires_dist of litellm@1.113.4: alembic<2.0,>=1.18.4; extra == "proxy" (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-036
    claim: 'Staging draft evidence: relationship requires tech:gunicorn for tech:litellm: PyPI requires_dist of litellm@1.113.4: gunicorn<24.0,>=23.0.0; extra == "proxy" (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-037
    claim: 'Staging draft evidence: relationship requires tech:uvicorn for tech:litellm: PyPI requires_dist of litellm@1.113.4: uvicorn<1.0,>=0.33.0; extra == "proxy" (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-038
    claim: 'Staging draft evidence: relationship requires tech:granian for tech:litellm: PyPI requires_dist of litellm@1.113.4: granian<3.0,>=2.7.4; python_full_version < "3.15" and extra == "proxy" (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-039
    claim: 'Staging draft evidence: relationship requires tech:uvloop for tech:litellm: PyPI requires_dist of litellm@1.113.4: uvloop<1.0,>=0.22.1; sys_platform != "win32" and extra == "proxy" (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-040
    claim: 'Staging draft evidence: relationship requires tech:fastapi for tech:litellm: PyPI requires_dist of litellm@1.113.4: fastapi<1.0,>=0.136.3; extra == "proxy" (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-041
    claim: 'Staging draft evidence: relationship requires tech:backoff for tech:litellm: PyPI requires_dist of litellm@1.113.4: backoff<3.0,>=2.2.1; extra == "proxy" (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-042
    claim: 'Staging draft evidence: relationship requires tech:rq for tech:litellm: PyPI requires_dist of litellm@1.113.4: rq<3.0,>=2.7.0; extra == "proxy" (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-043
    claim: 'Staging draft evidence: relationship requires tech:pyjwt for tech:litellm: PyPI requires_dist of litellm@1.113.4: pyjwt<3.0,>=2.13.0; extra == "proxy" (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-044
    claim: 'Staging draft evidence: relationship requires tech:python-multipart for tech:litellm: PyPI requires_dist of litellm@1.113.4: python-multipart<1.0,>=0.0.27; extra == "proxy" (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-045
    claim: 'Staging draft evidence: relationship requires tech:cryptography for tech:litellm: PyPI requires_dist of litellm@1.113.4: cryptography<51.0,>=49.0.0; extra == "proxy" (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-046
    claim: 'Staging draft evidence: relationship requires tech:pynacl for tech:litellm: PyPI requires_dist of litellm@1.113.4: pynacl<2.0,>=1.6.2; extra == "proxy" (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-047
    claim: 'Staging draft evidence: relationship requires tech:websockets for tech:litellm: PyPI requires_dist of litellm@1.113.4: websockets<16.0,>=15.0.1; extra == "proxy" (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-048
    claim: 'Staging draft evidence: relationship requires tech:polars for tech:litellm: PyPI requires_dist of litellm@1.113.4: polars<2.0,>=1.38.1; extra == "proxy" (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-049
    claim: 'Staging draft evidence: relationship requires tech:gemini-api for tech:litellm: PyPI requires_dist of litellm@1.113.4: google-genai<2.0,>=1.37.0; extra == "proxy-runtime" (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-050
    claim: 'Staging draft evidence: relationship requires tech:anthropic-api for tech:litellm: PyPI requires_dist of litellm@1.113.4: anthropic[vertex]<1.0,>=0.84.0; extra == "proxy-runtime" (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-051
    claim: 'Staging draft evidence: relationship requires tech:prometheus-client for tech:litellm: PyPI requires_dist of litellm@1.113.4: prometheus-client<1.0,>=0.20.0; extra == "proxy-runtime" (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-052
    claim: 'Staging draft evidence: relationship requires tech:langfuse for tech:litellm: PyPI requires_dist of litellm@1.113.4: langfuse<5.0,>=4.7; extra == "proxy-runtime" (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-053
    claim: 'Staging draft evidence: relationship requires tech:pypdf for tech:litellm: PyPI requires_dist of litellm@1.113.4: pypdf<7.0,>=6.21.2; extra == "proxy-runtime" (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-054
    claim: 'Staging draft evidence: relationship requires tech:protobuf for tech:litellm: PyPI requires_dist of litellm@1.113.4: protobuf<7.0,>=5.26.1; extra == "stt-nvidia-riva" (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-055
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:litellm: PyPI requires_dist of litellm@1.113.4: numpy>=1.26.0; extra == "stt-nvidia-riva" (source: https://pypi.org/pypi/litellm/json).'
    source_url: https://pypi.org/pypi/litellm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "litellm"
  install_command: "pip install litellm"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: BerriAI
  type: unknown
---

# litellm

## Overview
Library to easily interface with LLM API providers.

## When to use
- You are working on a pypi project and need: Library to easily interface with LLM API providers.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install litellm
```

## Configuration and usage
See the upstream documentation at https://docs.litellm.ai; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.113.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists litellm version 1.113.3 under license MIT (accessed 2026-12-12). | pypi.org/pypi/litellm/json | 2026-12-12 |
| `ev-002` | Demand evidence: 119,867,055 PyPI downloads last month (pypistats.org); named in agent-framework provider lists (docs.composio.dev). | pypistats.org/packages/litellm | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
