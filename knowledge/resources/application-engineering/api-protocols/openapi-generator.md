---
schema_version: "2.0.0"
id: "tech:openapi-generator"
record_revision: 2
kind: "developer_tool"
name: "OpenAPI Generator"
aliases: ["OpenAPI Generator CLI"]
summary: "Open-source code generator that creates API clients, server stubs, and documentation from OpenAPI descriptions in dozens of languages and frameworks."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source", "cli-first", "open-standard", "compiler", "java"]
maintainer: {name: "OpenAPI Generator contributors", type: "community", url: "https://openapi-generator.tech"}
external_ids: {npm_package: "openapi-generator-cli", github_repo: "OpenAPITools/openapi-generator"}
links: {official_site: "https://openapi-generator.tech", documentation: "https://openapi-generator.tech/docs/generators/openapi/", repository: "https://github.com/OpenAPITools/openapi-generator", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Java"]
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
  latest_stable: "1.0.0"
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": "2025-07-25"}]
fit:
  use_when:
    - {statement: "You have an OpenAPI description and need generated clients or server stubs in one of many languages instead of hand-writing them.", evidence_ids: ["ev-002"]}
    - {statement: "Your build should regenerate typed SDKs and docs from the spec as a CI step with custom templates.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You have no OpenAPI description or prefer hand-written clients for full control.", evidence_ids: ["ev-002"]}
    - {statement: "You need runtime contract validation against a live API rather than generated code.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Generation speed and language breadth, traded against reviewing and maintaining generated code and template customisations.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "resource:openapi-specification", relation: "works_with", status: "verified", conditions: "OpenAPI Generator reads OpenAPI descriptions conforming to the OpenAPI Specification to generate code.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:java", relation: "requires", status: "conditional", conditions: "Running the generator JAR directly requires a Java runtime; Docker and npm wrappers avoid a local JDK.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:typescript", relation: "works_with", status: "conditional", conditions: "Generated TypeScript clients from OpenAPI Generator integrate with TypeScript applications.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_read", "filesystem_write"]
  trust_notes: "Generated code is code: review generator output and custom mustache templates before shipping, and pin generator versions so regeneration stays reproducible."
evidence:
  - {id: "ev-001", claim: "OpenAPI Generator is distributed under the Apache License 2.0 in the OpenAPITools/openapi-generator repository on GitHub.", source_url: "https://github.com/OpenAPITools/openapi-generator/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official OpenAPI Generator documentation describes generating clients, server stubs, and documentation from OpenAPI descriptions for many targets.", source_url: "https://openapi-generator.tech", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official OpenAPITools/openapi-generator releases page lists published generator releases; recorded version 1.0.0 is the npm openapi-generator-cli wrapper version and no matching GitHub tag is asserted.","source_url":"https://github.com/OpenAPITools/openapi-generator/releases","source_tier":"tier1_official_primary","version_scope":null,"observed_at":"2026-12-15"}
  - {"id": "ev-004", "claim": "Official OpenAPI Generator documentation for the openapi generator describes generating clients and servers from OpenAPI descriptions.", "source_url": "https://openapi-generator.tech/docs/generators/openapi/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-15"}
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official OpenAPI Generator releases."
  - "Per-target generator maturity varies and was not pinned target-by-target here."
spec:
  interface: "cli"
  install_methods: ["docker", "jar", "npm"]
  primary_workflows: ["client_generation", "server_stub_generation", "spec_validation"]
  config_files: ["openapi.yaml", "generator-config.yaml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# OpenAPI Generator

## Overview
OpenAPI Generator creates API clients, server stubs, and documentation from OpenAPI descriptions. Given a spec and a target generator such as typescript-fetch, java, python, or go, it renders code through mustache templates, with options for auth, naming, and custom templates.

It is typically run from Docker, a JAR, or the npm wrapper in local builds and CI so SDKs stay in sync with the contract.

## When to use
- Generating typed clients and stubs from versioned OpenAPI descriptions.
- SDK and documentation builds regenerated in CI from a single spec.

## When to avoid
- Hand-written clients where generated code shape would fight existing codebases.
- Runtime validation of live traffic, which is a different tool category.

## Installation and setup
```bash
docker pull openapitools/openapi-generator-cli:latest
```

## Configuration and usage
Generate a TypeScript client from a spec:

```bash
docker run --rm -v "${PWD}:/local" openapitools/openapi-generator-cli generate \
  -i /local/openapi.yaml -g typescript-fetch -o /local/src/client
```

## Limitations and trade-offs
- Generated code quality depends on spec completeness and target-generator maturity.
- Custom templates and options become maintained code in your repository.
- Regeneration can produce large diffs when specs or generator versions change.

## Security and trust
- Review generated code and custom templates before committing them as production source.
- Pin generator versions and images so builds are reproducible and auditable.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- OpenAPI Generator releases frequently with per-target changes; pin the generator version and review regenerated diffs.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | OpenAPI Generator is distributed under the Apache License 2.0 in the OpenAPITools/openapi-generator repository on GitHub. | https://github.com/OpenAPITools/openapi-generator/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official OpenAPI Generator documentation describes generating clients, server stubs, and documentation from OpenAPI descriptions for many targets. | https://openapi-generator.tech | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official OpenAPI Generator releases. Per-target generator maturity varies and was not pinned target-by-target here.
