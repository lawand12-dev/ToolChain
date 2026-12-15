---
schema_version: 2.0.0
id: resource:openapi-specification
record_revision: 3
kind: engineering_resource
name: OpenAPI Specification
aliases:
- openapi-spec
- OAS
- swagger-spec
summary: Open Initiative specification defining a language-agnostic, machine-readable interface to HTTP APIs (OpenAPI 3.x), enabling documentation, client generation, and contract testing.
primary_category: engineering-resources
subcategory: open-standards-specs
tags:
- open-source
- open-standard
- http-framework
- documentation
maintainer:
  name: OpenAPI Initiative
  type: foundation
  url: https://www.openapis.org
external_ids:
  github_repo: OAI/OpenAPI-Specification
  context7_id: /oai/openapi-specification
links:
  official_site: https://www.openapis.org
  documentation: https://swagger.io/specification/v3.2/
  repository: https://github.com/OAI/OpenAPI-Specification
  changelog: https://github.com/OAI/OpenAPI-Specification/releases
  security_advisories: https://github.com/OAI/OpenAPI-Specification/security/advisories
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 licensed specification text and schemas from the OpenAPI Initiative (Linux Foundation Collaborative Project).
  status: verified
  evidence_ids:
  - ev-001
platforms:
- cross-platform
languages:
- YAML
- JSON
software_status:
  state: active
  replaced_by: null
  note: OpenAPI Specification 3.2.1 is the latest GitHub release (2026-09-10, verified 2026-12-11); Apache-2.0 confirmed via GitHub license endpoint.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: 3.2.1
  lts: null
  tracked_majors:
  - major: '3.2'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: https://github.com/OAI/OpenAPI-Specification/releases
  - major: '3.1'
    status: supported
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
  - major: '3.0'
    status: supported
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You publish or consume HTTP APIs and want one contract artifact driving docs (Swagger UI/Redoc), SDK generation, mocking, and contract tests.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: Your API is primarily RPC/streaming (gRPC, WebSockets) where an HTTP-operation description adds a second source of truth.
    evidence_ids:
    - ev-002
  - statement: You only need an internal, undocumented endpoint consumed by first-party code with no external contract consumers.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Ecosystem-wide tooling leverage, traded against spec verbosity and version-skew between 3.0/3.1/3.2 feature sets across generators.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:fastapi
  relation: works_with
  source_version_range: '3.2'
  target_version_range: '>=0.100'
  conditions: FastAPI generates OpenAPI 3.1 documents from Python type hints automatically.
  status: verified
  evidence_ids:
  - ev-002
- target_id: resource:mcp-specification
  relation: works_with
  source_version_range: '3.2'
  target_version_range: null
  conditions: Both are machine-readable interface contracts; OpenAPI describes HTTP APIs that MCP servers may wrap or call.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:trpc
  relation: alternative_to
  source_version_range: '3.2'
  target_version_range: '>=11.0'
  conditions: Type-safe RPC alternative when client and server share TypeScript types and no language-neutral HTTP contract is needed.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: static_reference
  osv_ecosystem: null
  openssf_scorecard: 4.3
  permissions_required: []
  trust_notes: 'Treat published OpenAPI documents as public API surface: they disclose endpoints, parameters, and sometimes internal hostnames — scrub examples and internal URLs before publishing.'
evidence:
- id: ev-001
  claim: OpenAPI Specification 3.2.1 is the latest GitHub release of OAI/OpenAPI-Specification (2026-09-10) and the repository is Apache-2.0 licensed.
  source_url: https://github.com/OAI/OpenAPI-Specification/releases
  source_tier: tier1_official_primary
  version_scope: 3.2.1
  observed_at: '2026-12-11'
- id: ev-002
  claim: 'The official specification site documents OpenAPI 3.2 objects: paths, operations, parameters, request/response bodies, components, security schemes, and callbacks.'
  source_url: https://swagger.io/specification/v3.2/
  source_tier: tier1_official_primary
  version_scope: 3.2.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: The official OpenAPI Initiative site publishes the normative OpenAPI Specification 3.2.1 document.
  source_url: https://spec.openapis.org/oas/v3.2.1.html
  source_tier: tier1_official_primary
  version_scope: 3.2.1
  observed_at: '2026-12-15'
unknowns:
- Generator/validator support for newer 3.2 features (e.g. querystring parameters, extended mime types) lags across tools; pin tool versions per project.
spec:
  resource_subtype: open_standard
  format: YAML/JSON description documents (OpenAPI 3.x) with JSON Schema 2020-12 dialect alignment
  intended_audience: API designers, backend engineers, SDK/tooling authors, platform engineers
  included_stack_ids:
  - tech:fastapi
  spec_version: 3.2.1
  standard_body: OpenAPI Initiative (Linux Foundation Collaborative Project)
  last_major_update: '2026-09-10'
---

# OpenAPI Specification

## Overview
The OpenAPI Specification (OAS), stewarded by the OpenAPI Initiative under the Linux Foundation, defines a language-agnostic, machine-readable description of HTTP APIs. An OpenAPI document declares paths, operations, parameters, request/response schemas, security schemes, and callbacks in YAML or JSON, powering documentation UIs, client/server code generation, mocking, and contract testing from a single artifact. Version 3.2.1 is the current release line.

## When to use
- Public or partner HTTP APIs needing generated docs, SDKs, and contract tests from one source of truth.
- Internal platform APIs consumed by many teams/languages where drift between code and docs is costly.
- Gateway/mocking setups (request validation, mock servers) driven by the same document.

## When to avoid
- Pure gRPC or WebSocket APIs where an HTTP-operation model fits poorly.
- Throwaway internal endpoints with a single first-party consumer.

## Installation and setup
There is nothing to install for the specification itself; start from the official document and validate yours:

```bash
# Pin a validator (example: Spectral or swagger-cli) and check a document:
npm install -D @stoplight/spectral-cli
npx spectral lint openapi.yaml
# Render docs locally with Swagger UI via Docker:
docker run -p 8081:8081 -e SWAGGER_JSON=/api/openapi.yaml \
  -v "$PWD/openapi.yaml:/api/openapi.yaml" swaggerapi/swagger-ui
```

## Configuration and usage
Minimal OpenAPI 3.2 document root:

```yaml
openapi: 3.2.0
info:
  title: Catalog API
  version: 1.4.0
  description: Read-only access to ToolChain catalog records.
servers:
  - url: https://api.example.com/v1
paths:
  /resources:
    get:
      summary: Search resources
      operationId: searchResources
      parameters:
        - name: q
          in: query
          required: false
          schema: { type: string }
      responses:
        '200':
          description: Matching records
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ResourceList'
components:
  schemas:
    ResourceList:
      type: object
      properties:
        items:
          type: array
          items: { $ref: '#/components/schemas/Resource' }
```

## Limitations and trade-offs
- Verbose for large APIs; split documents with `$ref` across files and lint early.
- Tool support for 3.2 additions lags 3.1 in some generators — pin and test your toolchain.
- The spec describes syntax/contracts, not behavior; pair it with tests and error-model conventions.

## Security and trust
- Published documents disclose your API surface; remove internal hostnames, example tokens, and admin operations before publishing.
- Declare `security` schemes accurately; never embed real credentials in examples.

## Version notes
- `3.2.1` is the latest verified spec release (GitHub release 2026-09-10, observed 2026-12-11); 3.1 and 3.0 documents remain widely supported by tooling.
- Prefer emitting 3.1/3.2 from frameworks (FastAPI emits 3.1) and validate with pinned linter versions.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `3.2.1` and `Apache-2.0` license | GitHub OAI/OpenAPI-Specification releases + license | 2026-12-11 |
| `ev-002` | OpenAPI 3.2 document model (paths, components, security) | swagger.io/specification/v3.2 | 2026-12-11 |

**Unknowns:** Per-tool support timelines for 3.2 features should be checked against pinned generator versions.
