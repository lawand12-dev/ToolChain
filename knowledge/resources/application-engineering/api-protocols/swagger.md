---
schema_version: "2.0.0"
id: "tech:swagger"
record_revision: 1
kind: "developer_tool"
name: "Swagger tooling"
aliases: ["Swagger", "Swagger.io tools"]
summary: "Ecosystem of OpenAPI and Swagger tools including Swagger UI, Swagger Editor, and codegen and mocking utilities for designing, documenting, and trying HTTP APIs."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-standard", "api-first", "documentation", "frontend"]
maintainer: {name: "SmartBear and Swagger open-source contributors", type: "company", url: "https://swagger.io"}
external_ids: {github_repo: "swagger-api/swagger-ui"}
links: {official_site: "https://swagger.io", documentation: "https://swagger.io/docs/", repository: "https://github.com/swagger-api/swagger-ui", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Core Swagger open-source tools are free under Apache-2.0; hosted SwaggerHub plans are commercial and were not verified here."
  status: "unknown"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "browser"]
languages: ["JavaScript", "TypeScript", "YAML", "JSON"]
software_status:
  state: "active"
  replaced_by: null
  note: "This record covers the Swagger tooling ecosystem, not the OpenAPI Specification itself; individual tools version separately."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "5.36.0"
  lts: null
  tracked_majors:
    - major: '3'
      status: eol
      released_at: '2019-02-24'
    - major: '4'
      status: unknown
      released_at: '2021-11-03'
    - major: '5'
      status: current
      released_at: '2023-06-12'
fit:
  use_when:
    - {statement: "You publish an OpenAPI description and want Swagger UI rendering with try-it-out requests for consumers.", evidence_ids: ["ev-002"]}
    - {statement: "Your team designs APIs in Swagger Editor and shares interactive documentation instead of static pages.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need the normative API specification text itself; use the OpenAPI Specification record instead.", evidence_ids: ["ev-002"]}
    - {statement: "You need executable contract or property-based tests against a running implementation.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Swagger UI gives instant interactive docs from a spec, traded against exposing try-it-out endpoints and per-tool version sprawl.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "resource:openapi-specification", relation: "works_with", status: "verified", conditions: "Swagger tools render and edit OpenAPI descriptions defined by the OpenAPI Specification; this record is tooling, not the spec.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:openapi-generator", relation: "works_with", status: "conditional", conditions: "OpenAPI Generator produces clients and servers from OpenAPI descriptions in the same ecosystem as Swagger tooling.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:redocly", relation: "alternative_to", status: "conditional", conditions: "Redocly CLI and docs render and lint OpenAPI descriptions; Swagger UI focuses on interactive browser documentation.", evidence_ids: ["ev-002"]}
security:
  execution_model: "remote_api"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["network_access_to_api_under_test", "api_credentials_for_try_it_out"]
  trust_notes: "Swagger UI try-it-out calls live APIs with visitor-supplied credentials: disable it on production docs or gate it, and never embed secrets in published specs."
evidence:
  - {id: "ev-001", claim: "Swagger UI, the flagship Swagger tooling repository swagger-api/swagger-ui, is distributed under the Apache License 2.0 on GitHub.", source_url: "https://github.com/swagger-api/swagger-ui", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Swagger documentation describes Swagger UI, Swagger Editor, and related tools for OpenAPI design, documentation, and interactive API exploration.", source_url: "https://swagger.io/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms swagger-api/swagger-ui latest stable version 5.36.0 (accessed 2026-12-12).","source_url":"https://github.com/swagger-api/swagger-ui/releases/tag/v5.36.0","source_tier":"tier2_registry_advisory","version_scope":"5.36.0","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: Swagger UI repo states SwaggerUI is licensed under the Apache 2.0 license, per official repo page. (accessed 2026-12-12).", "source_url": "https://github.com/swagger-api/swagger-ui", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:swagger: versions.tracked_majors (source: https://github.com/swagger-api/swagger-ui/releases).'
    source_url: https://github.com/swagger-api/swagger-ui/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/swagger-api/swagger-ui/releases?per_page=100&page=1). github releases swagger-api/swagger-ui: major 3 last tag v3.52.5 published 2021-10-14; ma…'
    source_url: https://api.github.com/repos/swagger-api/swagger-ui/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable versions per Swagger tool were not verified in this revision; each tool releases independently."
  - "SwaggerHub hosted plan pricing and feature boundaries were not verified in this revision."
spec:
  interface: "browser"
  install_methods: ["browser", "npm", "docker", "cdn"]
  primary_workflows: ["api_design", "api_documentation", "interactive_api_exploration"]
  config_files: ["openapi.yaml", "openapi.json"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: null
---

# Swagger tooling

## Overview
Swagger tooling is the ecosystem around OpenAPI descriptions.
Swagger UI renders an OpenAPI document as interactive documentation.
Swagger Editor lets authors design and validate descriptions in the browser.
Related tools cover mocking, code generation, and API inspection.
This record covers those tools.
It does not cover the OpenAPI Specification itself.

## When to use
- Publishing interactive OpenAPI documentation with try-it-out requests.
- Designing APIs visually in Swagger Editor before implementation.
- Sharing a browsable contract with frontend and partner developers.
- See the fit evidence IDs in the frontmatter for the documented basis.

## When to avoid
- Fetching the normative specification; use the OpenAPI Specification record.
- Executable contract testing against a running implementation.
- Public production docs where try-it-out would expose live endpoints.
- Teams standardised on a docs portal with custom theming requirements.

## Installation and setup
Serve Swagger UI from npm, Docker, or a CDN build:

```bash
npm install swagger-ui-dist
# or run the official Docker image and mount your spec
docker run -p 8081:8081 -e SWAGGER_JSON=/spec/openapi.yaml \
  -v ./openapi.yaml:/spec/openapi.yaml swaggerapi/swagger-ui
```

## Configuration and usage
Point Swagger UI at your OpenAPI document:

```html
<link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist/swagger-ui.css" />
<div id="swagger-ui"></div>
<script src="https://unpkg.com/swagger-ui-dist/swagger-ui-bundle.js"></script>
<script>
  window.onload = () => {
    window.ui = SwaggerUIBundle({ url: "./openapi.yaml", dom_id: "#swagger-ui" });
  };
</script>
```

## Limitations and trade-offs
- Each Swagger tool versions separately; pin every tool you deploy.
- Try-it-out exposes live APIs unless disabled or gated.
- Commercial hosted features sit outside the open-source tools.
- Rendering quality depends on how complete the OpenAPI document is.

## Security and trust
- Never embed credentials or secrets in published OpenAPI documents.
- Disable or authenticate try-it-out on production documentation.
- Audit custom Swagger UI bundles and plugins as executable code.
- License claims are evidenced by ev-001; product claims by ev-002.

## Version notes
- Swagger UI, Editor, and codegen tools release independently.
- Pin the tool versions matching your OpenAPI document version.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
- Check each tool's changelog before upgrading document rendering.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Swagger UI in swagger-api/swagger-ui is Apache-2.0 licensed. | https://github.com/swagger-api/swagger-ui | 2026-12-11 |
| `ev-002` | Swagger docs describe UI, Editor, and tools for OpenAPI exploration. | https://swagger.io/docs/ | 2026-12-11 |

**Unknowns:** Exact latest stable versions per Swagger tool were not verified in this revision; each tool releases independently. SwaggerHub hosted plan pricing and feature boundaries were not verified in this revision.
