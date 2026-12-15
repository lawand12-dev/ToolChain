---
schema_version: "2.0.0"
id: "tech:litellm"
record_revision: 4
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - {id: "ev-001", claim: "Official BerriAI/litellm LICENSE at v1.113.3 states MIT terms.", source_url: "https://github.com/BerriAI/litellm/blob/v1.113.3/LICENSE", source_tier: "tier1_official_primary", version_scope: "1.113.3", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official BerriAI/litellm README at v1.113.3 describes LiteLLM as an open source AI Gateway with a unified interface to 100+ LLM providers using the OpenAI format.", source_url: "https://github.com/BerriAI/litellm/blob/v1.113.3/README.md", source_tier: "tier1_official_primary", version_scope: "1.113.3", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official BerriAI/litellm release v1.113.3 confirms version 1.113.3.", source_url: "https://github.com/BerriAI/litellm/releases/tag/v1.113.3", source_tier: "tier1_official_primary", version_scope: "1.113.3", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official BerriAI/litellm releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/BerriAI/litellm/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official BerriAI/litellm repository is the LiteLLM project repository."
    source_url: "https://github.com/BerriAI/litellm"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares filelock for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares httpx[http2] for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares openai for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares python-dotenv for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares pyyaml for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares packaging for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares importlib-metadata for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares tiktoken for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares tokenizers for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares huggingface-hub for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares click for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares jinja2 for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares aiohttp for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares anyio for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares async-timeout for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares pydantic for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares pydantic-settings for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares jsonschema for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-024"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares boto3 for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-027"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares keyring for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-028"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares tomlkit for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-029"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares psycopg for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-030"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares google-cloud-aiplatform for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-031"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares grpcio for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-032"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares mcp for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-033"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares mlflow for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-034"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares sqlalchemy for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-035"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares alembic for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-036"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares gunicorn for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-037"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares uvicorn for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-038"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares granian for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-039"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares uvloop for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-040"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares fastapi for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-041"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares backoff for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-042"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares rq for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-043"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares pyjwt for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-044"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares python-multipart for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-045"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares cryptography for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-046"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares pynacl for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-047"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares websockets for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-048"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares polars for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-049"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares google-genai for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-050"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares anthropic[vertex] for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-051"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares prometheus-client for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-052"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares langfuse for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-053"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares pypdf for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-054"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares protobuf for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-055"
    claim: "Official BerriAI/litellm pyproject.toml at v1.113.4 declares numpy for litellm@1.113.4."
    source_url: "https://github.com/BerriAI/litellm/blob/v1.113.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
