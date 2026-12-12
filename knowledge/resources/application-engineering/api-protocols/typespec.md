---
schema_version: "2.0.0"
id: "tech:typespec"
record_revision: 1
kind: "developer_tool"
name: "TypeSpec"
aliases: []
summary: "Microsoft language and compiler for designing APIs and generating OpenAPI, JSON Schema, and other protocol bindings from typed, model-driven specifications."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source", "compiler", "typed", "api-first", "open-standard", "cli-first", "typescript"]
maintainer: {name: "Microsoft", type: "company", url: "https://typespec.io"}
external_ids: {npm_package: "@typespec/compiler", purl: "pkg:npm/%40typespec/compiler", github_repo: "microsoft/typespec"}
links: {official_site: "https://typespec.io", documentation: "https://typespec.io/docs/", repository: "https://github.com/microsoft/typespec", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project from Microsoft."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["TypeSpec", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.19.0"
  lts: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "Designing APIs model-first in TypeSpec and generating OpenAPI/JSON Schema and client/server bindings for multiple languages.", evidence_ids: ["ev-002"]}
    - {statement: "Teams that want reusable models, versioning, and library-based API patterns compiled into contracts and docs.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Projects that only need to hand-edit a small OpenAPI file; TypeSpec adds a language/compiler step you must adopt.", evidence_ids: ["ev-002"]}
    - {statement: "Runtime server frameworks themselves; TypeSpec designs contracts and generated bindings, not your request handlers.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "TypeSpec gives typed, compositional API design, traded against emitter/version alignment and learning its libraries instead of YAML alone.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "resource:openapi-specification", relation: "works_with", status: "verified", conditions: "TypeSpec compiles model-driven designs to OpenAPI descriptions conforming to the OpenAPI Specification.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:spectral", relation: "works_with", status: "conditional", conditions: "Generated OpenAPI from TypeSpec can be linted and governed with Spectral rulesets in CI.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["filesystem_read"]
  trust_notes: "TypeSpec runs locally as a compiler: audit emitters/libraries you install as code, pin @typespec packages, and compile generated contracts in CI."
evidence:
  - {id: "ev-001", claim: "TypeSpec is distributed under the MIT License in the microsoft/typespec repository on GitHub.", source_url: "https://github.com/microsoft/typespec/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official TypeSpec documentation covers the language, compiler, libraries, emitters for OpenAPI/JSON Schema, versioning, and tooling.", source_url: "https://typespec.io/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms @typespec/compiler latest stable version 1.19.0 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/@typespec%2fcompiler","source_tier":"tier2_registry_advisory","version_scope":"1.19.0","observed_at":"2026-12-12"}
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official TypeSpec releases."
  - "TypeSpec library/emitter major alignment specifics were not pinned here."
spec:
  interface: "cli"
  install_methods: ["npm"]
  primary_workflows: ["api_design", "openapi_generation", "schema_generation"]
  config_files: ["tspconfig.yaml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# TypeSpec

## Overview
TypeSpec is Microsoft's language and compiler for API design. You model resources, operations, and shared types once in TypeSpec, then compile them with emitters/libraries to OpenAPI, JSON Schema, and other protocol bindings and SDK contracts, keeping designs compositional and versioned.

## When to use
- Design-first APIs generating OpenAPI and bindings.
- Multi-language service contracts from shared typed models.

## When to avoid
- One-off hand-written OpenAPI files with no generation needs.
- Teams expecting a runtime web framework rather than a contract compiler.

## Installation and setup
Install the TypeSpec compiler from npm:
```bash
npm install -g @typespec/compiler
```

## Configuration and usage
Model a small REST resource and compile it to OpenAPI:

```tsp
model Widget { id: string; name: string; }

@route("/widgets")
interface Widgets {
  list(): Widget[];
  get(...WidgetId: string): Widget;
}
```

## Limitations and trade-offs
- Emitter and library versions must align with the compiler in tspconfig.yaml.
- TypeSpec semantics/libraries are a new design surface beside OpenAPI YAML.
- Generated contracts still need runtime implementation, tests, and governance.

## Security and trust
- Treat third-party TypeSpec libraries/emitters as build-time code: pin and review them.
- Generate contracts in CI from version-controlled .tsp sources; do not hand-edit outputs.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- TypeSpec versions semantically with library/emitter alignment; pin compiler and emitter package versions together.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | TypeSpec is distributed under the MIT License in the microsoft/typespec repository on GitHub. | https://github.com/microsoft/typespec/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official TypeSpec documentation covers the language, compiler, libraries, emitters for OpenAPI/JSON Schema, versioning, and tooling. | https://typespec.io/docs/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official TypeSpec releases. TypeSpec library/emitter major alignment specifics were not pinned here.
