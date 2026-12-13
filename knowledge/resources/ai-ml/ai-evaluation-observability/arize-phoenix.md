---
schema_version: "2.0.0"
id: "tech:arize-phoenix"
record_revision: 1
kind: "developer_tool"
name: "Arize Phoenix"
aliases: ["Phoenix", "arize-phoenix"]
summary: "Elastic-licensed open-source AI observability and evaluation platform for tracing LLM and agent runs, with OpenTelemetry/OpenInference instrumentation, datasets, and embedding drift analysis."
primary_category: "ai-ml"
subcategory: "ai-evaluation-observability"
tags: ["open-source", "observability", "evaluation", "python", "typescript"]
maintainer:
  name: "Arize AI"
  type: "company"
  url: "https://arize.com"
external_ids:
  github_repo: "Arize-ai/phoenix"
  purl: "pkg:pypi/arize-phoenix"
  pypi_package: "arize-phoenix"
  npm_package: "@arizeai/phoenix-client"
  context7_id: "/arize-ai/phoenix"
links:
  official_site: "https://arize.com/phoenix"
  documentation: "https://arize.com/docs/phoenix"
  repository: "https://github.com/Arize-ai/phoenix"
  changelog: "https://github.com/Arize-ai/phoenix/releases"
  pricing: "https://arize.com/pricing"
  security_advisories: "https://github.com/Arize-ai/phoenix/security/advisories"
license:
  spdx: "Elastic-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Self-hosted Phoenix server is source-available under Elastic License 2.0; Arize AI platform offers managed/enterprise tiers beyond the self-hosted server."
  status: "verified"
  evidence_ids: ["ev-001", "ev-005"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "AX Free for builders with 1 GB ingestion per month and 15-day retention."
    - name: "Pro"
      price_usd_month: 50
      summary: "AX Pro at $50 per month with 50k spans per month and 25 signal issues."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom plans via demo request for larger volumes and enterprise deployment."
platforms: ["linux", "macos", "windows", "browser", "cloud"]
languages: ["Python", "TypeScript", "HTTP/JSON"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained; arize-phoenix server v22.3.0 verified on 2026-12-11 (client/evals packages version separately in the same monorepo)."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "22.3.0"
  lts: null
  tracked_majors:
    - major: "22"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You need trace-level debugging of LLM and agent executions (prompts, tool calls, retrievals) with a UI you can self-host."
      evidence_ids: ["ev-002"]
    - statement: "You want dataset-backed evaluations, LLM-as-judge scoring, and embedding visualization/drift analysis alongside production tracing."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy only allows OSI-approved licenses and you cannot accept Elastic License 2.0 source-available terms."
      evidence_ids: ["ev-001"]
    - statement: "You need general host/infrastructure APM rather than LLM-specific tracing and evaluation."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Rich free self-hosted tracing/evals trade off against ELv2 license restrictions (no offering the software as a managed service) versus MIT alternatives."
      evidence_ids: ["ev-001"]
relationships:
  - target_id: "tech:langfuse"
    relation: "alternative_to"
    source_version_range: ">=22.0"
    target_version_range: ">=3.0"
    conditions: "Both provide LLM tracing, prompt/dataset evaluation, and self-hosting; Phoenix is ELv2-licensed, Langfuse core is MIT."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:opentelemetry"
    relation: "works_with"
    source_version_range: ">=22.0"
    target_version_range: null
    conditions: "Ingests OpenTelemetry traces via OpenInference instrumentation and its OTLP collector endpoint."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:promptfoo"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both evaluate LLM applications, with Phoenix emphasizing tracing and observability and Promptfoo emphasizing scripted evals."
    status: "verified"
    evidence_ids: ["ev-004"]
  - target_id: tech:aiosqlite
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:alembic
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:anthropic-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:authlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:cachetools
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:email-validator
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:fastapi
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:gemini-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:graphql-core
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:grpc
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:jinja2
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:jmespath
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:joserfc
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:jsonpath-ng
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:jsonschema
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:orjson
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:prometheus-client
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:psutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:arrow
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:python-dateutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:python-multipart
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-030"]
  - target_id: tech:openapi-fetch
    relation: requires
    status: unknown
    evidence_ids: ["ev-031"]
  - target_id: tech:zod
    relation: requires
    status: unknown
    evidence_ids: ["ev-032"]
security:
  execution_model: "mixed"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["outbound_https", "llm_provider_api_keys"]
  trust_notes: "Traces contain prompts/completions that may include PII; use OpenInference hide-inputs/outputs options for sensitive payloads and do not expose a local Phoenix server beyond localhost without auth."
evidence:
  - id: "ev-001"
    claim: "Arize Phoenix server release arize-phoenix-v22.3.0 is published on GitHub; the repository LICENSE is Elastic License 2.0 (ELv2)."
    source_url: "https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v22.3.0"
    source_tier: "tier1_official_primary"
    version_scope: "22.3.0"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Phoenix documentation covers tracing, OpenInference/OpenTelemetry instrumentation, datasets, evaluations, and self-hosting."
    source_url: "https://arize.com/docs/phoenix"
    source_tier: "tier1_official_primary"
    version_scope: "22.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official changelog or releases page for Arize Phoenix lists versioned releases and changes."
    source_url: "https://github.com/Arize-ai/phoenix/releases"
    source_tier: "tier1_official_primary"
    version_scope: "22.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official site for Arize Phoenix describes the product, its features, and intended use."
    source_url: "https://arize.com/phoenix"
    source_tier: "tier1_official_primary"
    version_scope: "22.x"
    observed_at: "2026-12-11"
  - id: "ev-005"
    claim: "Official Arize pricing page lists AX Free, AX Pro at $50 per month, and custom Enterprise plans."
    source_url: "https://arize.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:aiosqlite for tech:arize-phoenix: PyPI requires_dist of arize-phoenix@23.0.0: aiosqlite>=0.22.1 (source: https://pypi.org/pypi/arize-phoenix/json).'
    source_url: https://pypi.org/pypi/arize-phoenix/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:alembic for tech:arize-phoenix: PyPI requires_dist of arize-phoenix@23.0.0: alembic<2,>=1.3.0 (source: https://pypi.org/pypi/arize-phoenix/json).'
    source_url: https://pypi.org/pypi/arize-phoenix/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:anthropic-api for tech:arize-phoenix: PyPI requires_dist of arize-phoenix@23.0.0: anthropic<2,>=1 (source: https://pypi.org/pypi/arize-phoenix/json).'
    source_url: https://pypi.org/pypi/arize-phoenix/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:authlib for tech:arize-phoenix: PyPI requires_dist of arize-phoenix@23.0.0: authlib>=1.8.0 (source: https://pypi.org/pypi/arize-phoenix/json).'
    source_url: https://pypi.org/pypi/arize-phoenix/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:cachetools for tech:arize-phoenix: PyPI requires_dist of arize-phoenix@23.0.0: cachetools (source: https://pypi.org/pypi/arize-phoenix/json).'
    source_url: https://pypi.org/pypi/arize-phoenix/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:email-validator for tech:arize-phoenix: PyPI requires_dist of arize-phoenix@23.0.0: email-validator (source: https://pypi.org/pypi/arize-phoenix/json).'
    source_url: https://pypi.org/pypi/arize-phoenix/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:fastapi for tech:arize-phoenix: PyPI requires_dist of arize-phoenix@23.0.0: fastapi>=0.142.0 (source: https://pypi.org/pypi/arize-phoenix/json).'
    source_url: https://pypi.org/pypi/arize-phoenix/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:gemini-api for tech:arize-phoenix: PyPI requires_dist of arize-phoenix@23.0.0: google-genai<4,>=3.2.0 (source: https://pypi.org/pypi/arize-phoenix/json).'
    source_url: https://pypi.org/pypi/arize-phoenix/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:graphql-core for tech:arize-phoenix: PyPI requires_dist of arize-phoenix@23.0.0: graphql-core<3.4,>=3.3.1 (source: https://pypi.org/pypi/arize-phoenix/json).'
    source_url: https://pypi.org/pypi/arize-phoenix/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:grpc for tech:arize-phoenix: PyPI requires_dist of arize-phoenix@23.0.0: grpcio (source: https://pypi.org/pypi/arize-phoenix/json).'
    source_url: https://pypi.org/pypi/arize-phoenix/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:jinja2 for tech:arize-phoenix: PyPI requires_dist of arize-phoenix@23.0.0: jinja2 (source: https://pypi.org/pypi/arize-phoenix/json).'
    source_url: https://pypi.org/pypi/arize-phoenix/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:jmespath for tech:arize-phoenix: PyPI requires_dist of arize-phoenix@23.0.0: jmespath (source: https://pypi.org/pypi/arize-phoenix/json).'
    source_url: https://pypi.org/pypi/arize-phoenix/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:joserfc for tech:arize-phoenix: PyPI requires_dist of arize-phoenix@23.0.0: joserfc (source: https://pypi.org/pypi/arize-phoenix/json).'
    source_url: https://pypi.org/pypi/arize-phoenix/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:jsonpath-ng for tech:arize-phoenix: PyPI requires_dist of arize-phoenix@23.0.0: jsonpath-ng>=1.16.0 (source: https://pypi.org/pypi/arize-phoenix/json).'
    source_url: https://pypi.org/pypi/arize-phoenix/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:jsonschema for tech:arize-phoenix: PyPI requires_dist of arize-phoenix@23.0.0: jsonschema (source: https://pypi.org/pypi/arize-phoenix/json).'
    source_url: https://pypi.org/pypi/arize-phoenix/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:arize-phoenix: PyPI requires_dist of arize-phoenix@23.0.0: numpy (source: https://pypi.org/pypi/arize-phoenix/json).'
    source_url: https://pypi.org/pypi/arize-phoenix/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:orjson for tech:arize-phoenix: PyPI requires_dist of arize-phoenix@23.0.0: orjson (source: https://pypi.org/pypi/arize-phoenix/json).'
    source_url: https://pypi.org/pypi/arize-phoenix/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:arize-phoenix: PyPI requires_dist of arize-phoenix@23.0.0: pandas>=1.0 (source: https://pypi.org/pypi/arize-phoenix/json).'
    source_url: https://pypi.org/pypi/arize-phoenix/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:prometheus-client for tech:arize-phoenix: PyPI requires_dist of arize-phoenix@23.0.0: prometheus-client (source: https://pypi.org/pypi/arize-phoenix/json).'
    source_url: https://pypi.org/pypi/arize-phoenix/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:psutil for tech:arize-phoenix: PyPI requires_dist of arize-phoenix@23.0.0: psutil (source: https://pypi.org/pypi/arize-phoenix/json).'
    source_url: https://pypi.org/pypi/arize-phoenix/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: 'Staging draft evidence: relationship requires tech:arrow for tech:arize-phoenix: PyPI requires_dist of arize-phoenix@23.0.0: pyarrow (source: https://pypi.org/pypi/arize-phoenix/json).'
    source_url: https://pypi.org/pypi/arize-phoenix/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:arize-phoenix: PyPI requires_dist of arize-phoenix@23.0.0: pydantic>=2.12.0 (source: https://pypi.org/pypi/arize-phoenix/json).'
    source_url: https://pypi.org/pypi/arize-phoenix/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-028
    claim: 'Staging draft evidence: relationship requires tech:python-dateutil for tech:arize-phoenix: PyPI requires_dist of arize-phoenix@23.0.0: python-dateutil (source: https://pypi.org/pypi/arize-phoenix/json).'
    source_url: https://pypi.org/pypi/arize-phoenix/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-029
    claim: 'Staging draft evidence: relationship requires tech:python-multipart for tech:arize-phoenix: PyPI requires_dist of arize-phoenix@23.0.0: python-multipart (source: https://pypi.org/pypi/arize-phoenix/json).'
    source_url: https://pypi.org/pypi/arize-phoenix/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-030
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:arize-phoenix: PyPI requires_dist of arize-phoenix@23.0.0: pyyaml (source: https://pypi.org/pypi/arize-phoenix/json).'
    source_url: https://pypi.org/pypi/arize-phoenix/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-031
    claim: 'Staging draft evidence: relationship requires tech:openapi-fetch for tech:arize-phoenix: npm registry dependencies of @arizeai/phoenix-client@8.1.0: openapi-fetch ^0.17.0 (source: https://registry.npmjs.org/%40arizeai%2Fphoenix-client).'
    source_url: https://registry.npmjs.org/%40arizeai%2Fphoenix-client
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-032
    claim: 'Staging draft evidence: relationship requires tech:zod for tech:arize-phoenix: npm registry dependencies of @arizeai/phoenix-client@8.1.0: zod ^4.6.7 (source: https://registry.npmjs.org/%40arizeai%2Fphoenix-client).'
    source_url: https://registry.npmjs.org/%40arizeai%2Fphoenix-client
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "The monorepo versions server, client, and evals packages separately (e.g. arize-phoenix-client v4.0.0); pin the arize-phoenix server package version independently of client SDKs."
spec:
  interface: "browser"
  install_methods: ["pip", "docker", "pypi_sdk"]
  primary_workflows: ["llm_tracing", "evaluation_scoring", "dataset_experimentation", "embedding_drift_analysis"]
  config_files: [".phoenix"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Arize Phoenix

## Overview
Arize Phoenix is an open-source (Elastic License 2.0) AI observability and evaluation platform from Arize AI. It collects OpenTelemetry traces from LLM and agent applications — via the OpenInference semantic conventions and framework instrumentations — and presents them in a UI for inspecting prompts, completions, tool calls, and retrievals. On top of tracing it adds dataset management, repeatable evaluations (including LLM-as-judge), and embedding visualization for drift and clustering analysis. It runs locally with a single pip install or as a server container, and exports traces over standard OTLP-compatible endpoints.

## When to use
- Debugging multi-step agent runs where you need to inspect exact prompts, tool inputs, and retrieval chunks per span.
- Offline evaluation loops: capture production traces into datasets, then re-score them as prompts/models change.
- Teams that want semantic-search/embedding drift views, not just latency/error traces.

## When to avoid
- License policies that require OSI-approved terms only (ELv2 is source-available, not OSI open source).
- Pure infrastructure observability (hosts, services) — use OpenTelemetry with your APM instead.

## Installation and setup
Install the pinned server package and start the local UI on port 6006:

```bash
pip install arize-phoenix==22.3.0
phoenix serve
```

Open `http://localhost:6006` to browse traces. Use the Docker image or Kubernetes manifests from the repository for shared deployments.

## Configuration and usage
Instrument an application with OpenInference by registering a tracer provider pointed at your Phoenix collector:

```python
from phoenix.otel import register

tracer_provider = register(
    project_name="support-agent",
    endpoint="http://localhost:6006/v1/traces",
)

# Instrument your framework (e.g. OpenAI, LangChain, LlamaIndex)
# via the matching OpenInference instrumentation package, then
# run your app normally — spans appear in the Phoenix UI.
```

For sensitive workloads, enable input/output hiding in the OpenInference instrumentations so prompt payloads are redacted before export, and store production traces in versioned datasets for eval runs.

## Limitations and trade-offs
- **License:** Elastic License 2.0 permits self-hosting and modification but prohibits offering Phoenix itself as a hosted/managed service to third parties.
- **Monorepo versioning:** `arize-phoenix` (server, 22.3.0), `arize-phoenix-client` (4.0.0), and `arize-phoenix-evals` (4.0.0) release on separate cadences — pin each component you use.
- **Payload volume:** Full-fidelity RAG traces grow storage quickly; apply sampling and retention policies for always-on collection.

## Security and trust
- Redact secrets/PII at instrumentation time (OpenInference hide options); traces leave the app process by design.
- Default local server binds for development; put authentication/TLS in front before exposing a shared instance.
- Track advisories at `https://github.com/Arize-ai/phoenix/security/advisories`.

## Version notes
- `arize-phoenix v22.3.0` is the latest verified server release as of 2026-12-11 (GitHub release tag `arize-phoenix-v22.3.0`; PyPI `arize-phoenix` 22.3.0; ELv2 license).
- Client SDK releases (e.g. `arize-phoenix-client-v4.0.0`) are published from the same repo on their own version line — do not conflate them with the server version.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Server release `22.3.0` and `Elastic-2.0` LICENSE | GitHub release + LICENSE | 2026-12-11 |
| `ev-002` | Tracing, OpenInference/OTel, datasets, evals, self-hosting | arize.com/docs/phoenix | 2026-12-11 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Server, client, and evals packages version separately in the monorepo; pin each independently.
