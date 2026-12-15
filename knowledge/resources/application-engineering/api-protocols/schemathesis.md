---
schema_version: "2.0.0"
id: "tech:schemathesis"
record_revision: 2
kind: "developer_tool"
name: "Schemathesis"
aliases: []
summary: "Property-based API testing tool that generates test cases from OpenAPI and GraphQL schemas, validates responses, and chains operations into stateful workflows."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source", "cli-first", "testing", "open-standard", "api-first", "python"]
maintainer: {name: "Schemathesis contributors", type: "community", url: "https://github.com/schemathesis/schemathesis"}
external_ids: {pypi_package: "schemathesis", purl: "pkg:pypi/schemathesis", github_repo: "schemathesis/schemathesis"}
links: {official_site: "https://schemathesis.io", documentation: "https://schemathesis.readthedocs.io/", repository: "https://github.com/schemathesis/schemathesis", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project from the Schemathesis repository."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.35.3"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2019-08-26'
    - major: '1'
      status: eol
      released_at: '2020-03-31'
      snapshot_path: "knowledge/versions/tech-schemathesis/1.md"
      migration_url: "https://pypi.org/pypi/schemathesis/json"
    - major: '2'
      status: eol
      released_at: '2020-07-01'
      snapshot_path: "knowledge/versions/tech-schemathesis/2.md"
      migration_url: "https://pypi.org/pypi/schemathesis/json"
    - major: '3'
      status: unknown
      released_at: '2021-01-14'
    - major: '4'
      status: current
      released_at: '2025-06-10'
fit:
  use_when:
    - {statement: "You have an OpenAPI or GraphQL schema and want generated property-based tests that hunt edge cases in a running API.", evidence_ids: ["ev-002"]}
    - {statement: "Your pytest or CI setup needs stateful multi-operation workflow tests derived from schema links and responses.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You have no machine-readable API schema to generate tests from.", evidence_ids: ["ev-002"]}
    - {statement: "You only need static OpenAPI document linting without calling a running implementation.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Schema-generated property tests find uncovered edge cases, traded against generated-test volume and occasional false positives to triage.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "resource:openapi-specification", relation: "works_with", status: "verified", conditions: "Schemathesis generates tests from OpenAPI schemas conforming to the OpenAPI Specification.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:pytest", relation: "works_with", status: "conditional", conditions: "Schemathesis exposes a Python API that integrates with pytest test suites.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:spectral", relation: "alternative_to", status: "conditional", conditions: "Spectral lints documents statically; Schemathesis generates and runs live tests against an implementation.", evidence_ids: ["ev-002"]}
  - target_id: tech:anyio
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:hypothesis
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:rich
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:tomli
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:werkzeug
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:pytest-asyncio
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:pytest-timeout
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:coverage
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:django
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:fastapi
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:flask
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:grpc
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:httpx
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:protobuf
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:pytest-xdist
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:strawberry-graphql
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:tomli-w
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:uvicorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:pyinstrument
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read", "network_access_to_api_under_test"]
  trust_notes: "Schemathesis sends generated requests to your test API: run it against staging with throwaway data, scope credentials minimally, and pin the package in CI."
evidence:
  - {id: "ev-001", claim: "Schemathesis is licensed under the MIT License in the schemathesis/schemathesis repository on GitHub.", source_url: "https://github.com/schemathesis/schemathesis", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Schemathesis documentation describes generating property-based tests from OpenAPI and GraphQL schemas, validating responses, and chaining operations into workflows via CLI, pytest, and CI.", source_url: "https://schemathesis.readthedocs.io/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official schemathesis/schemathesis release v4.35.3 confirms version 4.35.3.", source_url: "https://github.com/schemathesis/schemathesis/releases/tag/v4.35.3", source_tier: "tier1_official_primary", version_scope: "4.35.3", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official schemathesis/schemathesis releases page publishes the 4.x release history used for tracked majors."
    source_url: "https://github.com/schemathesis/schemathesis/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official schemathesis/schemathesis pyproject.toml at v4.35.3 declares anyio for schemathesis@4.35.3."
    source_url: "https://github.com/schemathesis/schemathesis/blob/v4.35.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official schemathesis/schemathesis pyproject.toml at v4.35.3 declares click for schemathesis@4.35.3."
    source_url: "https://github.com/schemathesis/schemathesis/blob/v4.35.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official schemathesis/schemathesis pyproject.toml at v4.35.3 declares hypothesis for schemathesis@4.35.3."
    source_url: "https://github.com/schemathesis/schemathesis/blob/v4.35.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official schemathesis/schemathesis pyproject.toml at v4.35.3 declares pytest for schemathesis@4.35.3."
    source_url: "https://github.com/schemathesis/schemathesis/blob/v4.35.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official schemathesis/schemathesis pyproject.toml at v4.35.3 declares pyyaml for schemathesis@4.35.3."
    source_url: "https://github.com/schemathesis/schemathesis/blob/v4.35.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official schemathesis/schemathesis pyproject.toml at v4.35.3 declares requests for schemathesis@4.35.3."
    source_url: "https://github.com/schemathesis/schemathesis/blob/v4.35.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official schemathesis/schemathesis pyproject.toml at v4.35.3 declares rich for schemathesis@4.35.3."
    source_url: "https://github.com/schemathesis/schemathesis/blob/v4.35.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official schemathesis/schemathesis pyproject.toml at v4.35.3 declares tomli for schemathesis@4.35.3."
    source_url: "https://github.com/schemathesis/schemathesis/blob/v4.35.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official schemathesis/schemathesis pyproject.toml at v4.35.3 declares werkzeug for schemathesis@4.35.3."
    source_url: "https://github.com/schemathesis/schemathesis/blob/v4.35.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official schemathesis/schemathesis pyproject.toml at v4.35.3 declares pytest-asyncio for schemathesis@4.35.3."
    source_url: "https://github.com/schemathesis/schemathesis/blob/v4.35.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official schemathesis/schemathesis pyproject.toml at v4.35.3 declares pytest-timeout for schemathesis@4.35.3."
    source_url: "https://github.com/schemathesis/schemathesis/blob/v4.35.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official schemathesis/schemathesis pyproject.toml at v4.35.3 declares coverage[toml] for schemathesis@4.35.3."
    source_url: "https://github.com/schemathesis/schemathesis/blob/v4.35.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official schemathesis/schemathesis pyproject.toml at v4.35.3 declares django for schemathesis@4.35.3."
    source_url: "https://github.com/schemathesis/schemathesis/blob/v4.35.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official schemathesis/schemathesis pyproject.toml at v4.35.3 declares fastapi for schemathesis@4.35.3."
    source_url: "https://github.com/schemathesis/schemathesis/blob/v4.35.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official schemathesis/schemathesis pyproject.toml at v4.35.3 declares flask for schemathesis@4.35.3."
    source_url: "https://github.com/schemathesis/schemathesis/blob/v4.35.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official schemathesis/schemathesis pyproject.toml at v4.35.3 declares grpcio for schemathesis@4.35.3."
    source_url: "https://github.com/schemathesis/schemathesis/blob/v4.35.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official schemathesis/schemathesis pyproject.toml at v4.35.3 declares httpx for schemathesis@4.35.3."
    source_url: "https://github.com/schemathesis/schemathesis/blob/v4.35.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official schemathesis/schemathesis pyproject.toml at v4.35.3 declares protobuf for schemathesis@4.35.3."
    source_url: "https://github.com/schemathesis/schemathesis/blob/v4.35.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official schemathesis/schemathesis pyproject.toml at v4.35.3 declares pydantic for schemathesis@4.35.3."
    source_url: "https://github.com/schemathesis/schemathesis/blob/v4.35.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-024"
    claim: "Official schemathesis/schemathesis pyproject.toml at v4.35.3 declares pytest-xdist for schemathesis@4.35.3."
    source_url: "https://github.com/schemathesis/schemathesis/blob/v4.35.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-025"
    claim: "Official schemathesis/schemathesis pyproject.toml at v4.35.3 declares strawberry-graphql[fastapi] for schemathesis@4.35.3."
    source_url: "https://github.com/schemathesis/schemathesis/blob/v4.35.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-026"
    claim: "Official schemathesis/schemathesis pyproject.toml at v4.35.3 declares tomli-w for schemathesis@4.35.3."
    source_url: "https://github.com/schemathesis/schemathesis/blob/v4.35.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-027"
    claim: "Official schemathesis/schemathesis pyproject.toml at v4.35.3 declares uvicorn for schemathesis@4.35.3."
    source_url: "https://github.com/schemathesis/schemathesis/blob/v4.35.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-028"
    claim: "Official schemathesis/schemathesis pyproject.toml at v4.35.3 declares pyinstrument for schemathesis@4.35.3."
    source_url: "https://github.com/schemathesis/schemathesis/blob/v4.35.3/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-029"
    claim: "Official schemathesis/schemathesis releases page publishes the release history used to classify tracked-major lifecycle status."
    source_url: "https://github.com/schemathesis/schemathesis/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable schemathesis patch version was not verified in this revision; check official Schemathesis releases."
  - "Exact supported OpenAPI minor versions and gRPC scope in the current release were not pinned beyond official documentation."
spec:
  interface: "cli"
  install_methods: ["pip", "uvx", "docker", "github_actions"]
  primary_workflows: ["property_based_api_testing", "stateful_workflow_testing", "ci_contract_checks"]
  config_files: ["schemathesis.toml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Schemathesis

## Overview
Schemathesis generates tests from your API schema instead of hand-written cases.
It supports OpenAPI and GraphQL schemas and sends generated requests to a running API.
Responses are validated against the schema, including status and payload rules.
It adapts to server responses and chains operations into realistic workflows.
Findings ship with minimal reproducers for the failing input.

## When to use
- APIs with OpenAPI or GraphQL schemas that need edge-case coverage.
- Stateful workflows such as create, read, then delete across operations.
- CI contract checks that grow automatically as the schema grows.
- See the fit evidence IDs in the frontmatter for the documented basis.

## When to avoid
- Repositories with no machine-readable API schema.
- Static linting of documents without a running implementation.
- APIs where generated traffic against staging is not acceptable.
- Suites needing deterministic hand-written scenarios only.

## Installation and setup
Install with pip, or run ephemerally with uvx:

```bash
pip install schemathesis
# or
uvx schemathesis run https://your-api.example.com/openapi.json
```

## Configuration and usage
Run against a schema URL, or integrate with pytest:

```bash
schemathesis run https://your-api.example.com/openapi.json
```

```python
import schemathesis

schema = schemathesis.openapi.from_url("https://your-api.example.com/openapi.json")

@schema.parametrize()
def test_api(case):
    case.call_and_validate()
```

## Limitations and trade-offs
- Generated volume needs budgets and filtering to keep CI signal readable.
- False positives from loose schemas must be triaged against real bugs.
- Non-idempotent generated calls need disposable test data.
- Quality depends on schema completeness and declared constraints.

## Security and trust
- Point Schemathesis at staging, never production, with scoped credentials.
- Treat `schemathesis.toml` overrides and auth config as sensitive.
- Pin the exact schemathesis version in CI and patch via PyPI advisories.
- License claims are evidenced by ev-001; product claims by ev-002.

## Version notes
- Schemathesis versions semantically; CLI and Python API evolve together.
- Pin schemathesis and its configuration file version together.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
- Check release notes for schema-version support changes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Schemathesis is MIT-licensed in schemathesis/schemathesis. | https://github.com/schemathesis/schemathesis | 2026-12-11 |
| `ev-002` | Schemathesis generates property-based tests from OpenAPI and GraphQL schemas. | https://schemathesis.readthedocs.io/ | 2026-12-11 |

**Unknowns:** Exact latest stable schemathesis patch version was not verified in this revision; check official Schemathesis releases. Exact supported OpenAPI minor versions and gRPC scope in the current release were not pinned beyond official documentation.
