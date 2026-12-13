---
schema_version: "2.0.0"
id: "tech:ajv"
record_revision: 1
kind: "library"
name: "Ajv"
aliases: ["ajv"]
summary: "JSON Schema validator for JavaScript that compiles schemas into fast validation functions, with support for drafts 6, 7, 2019-09, and 2020-12."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source", "javascript", "typescript", "typed", "open-standard"]
maintainer: {name: "Ajv contributors (Evgeny Poberezkin)", type: "community", url: "https://github.com/ajv-validator/ajv"}
external_ids: {context7_id: "/ajv-validator/ajv", npm_package: "ajv", purl: "pkg:npm/ajv", github_repo: "ajv-validator/ajv"}
links: {official_site: "https://ajv.js.org", documentation: "https://ajv.js.org/json-schema.html", repository: "https://github.com/ajv-validator/ajv", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser", "linux", "macos", "windows", "edge"]
languages: ["JavaScript", "TypeScript"]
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
  latest_stable: "8.20.0"
  lts: null
  tracked_majors: [{"major": "8", "status": "current", "released_at": "2021-03-27"}]
fit:
  use_when:
    - {statement: "Your contract is a JSON Schema document (for example generated from OpenAPI) that must be validated identically across services and languages.", evidence_ids: ["ev-002"]}
    - {statement: "You need high-throughput validation and want schemas compiled once into optimised validation functions.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You author validation rules imperatively in TypeScript and want the static type inferred from one schema (Zod territory).", evidence_ids: ["ev-002"]}
    - {statement: "You need form-oriented chained schemas and casting (Yup or Joi territory) rather than standard JSON Schema.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Ajv validates standard JSON Schema at compiled speed, traded against verbose schema documents and draft-version pitfalls.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:zod", relation: "alternative_to", status: "conditional", conditions: "Both validate runtime values; Ajv consumes standard JSON Schema documents, Zod declares TypeScript-first schemas with inferred types.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:typescript", relation: "works_with", status: "conditional", conditions: "TypeScript projects consume Ajv with its bundled types when compiling JSON Schema validators.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:nodejs", relation: "works_with", status: "conditional", conditions: "Ajv is an npm library used in Node.js services and browsers to validate payloads against JSON Schema.", evidence_ids: ["ev-002"]}
  - target_id: tech:fast-deep-equal
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:json-schema-traverse
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Ajv compiles schemas into functions in-process; only compile trusted schemas, validate untrusted data at boundaries, and avoid unsafe options such as allowUnionTypes surprises or code generation overrides."
evidence:
  - {id: "ev-001", claim: "Ajv is distributed under the MIT License in the ajv-validator/ajv repository LICENSE file on GitHub.", source_url: "https://github.com/ajv-validator/ajv/blob/master/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Ajv site describes compiling JSON Schemas into validation functions and documents supported JSON Schema drafts and options.", source_url: "https://ajv.js.org/json-schema.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms ajv latest stable version 8.20.0 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/ajv","source_tier":"tier2_registry_advisory","version_scope":"8.20.0","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (8) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/ajv", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:fast-deep-equal for tech:ajv: npm registry dependencies of ajv@8.20.0: ^3.1.3 (source: https://registry.npmjs.org/ajv).'
    source_url: https://registry.npmjs.org/ajv
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:json-schema-traverse for tech:ajv: npm registry dependencies of ajv@8.20.0: ^1.0.0 (source: https://registry.npmjs.org/ajv).'
    source_url: https://registry.npmjs.org/ajv
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Ajv releases."
  - "The adopted JSON Schema draft (6, 7, 2019-09, or 2020-12) and its entry point (ajv, ajv/dist/2019, ajv/dist/2020) must be pinned per project."
spec:
  package_ecosystem: "npm"
  package_name: "ajv"
  install_command: "npm install ajv"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# Ajv

## Overview
Ajv is a JSON Schema validator for JavaScript. It compiles JSON Schema documents into optimised validation functions, supports drafts 6, 7, 2019-09, and 2020-12 through dedicated entry points, and reports structured validation errors for JSON data in browsers and Node.js.

## When to use
- Contracts expressed as JSON Schema documents shared across services or languages.
- High-throughput payload validation where schemas are compiled once and reused.

## When to avoid
- TypeScript-first authoring where one schema should infer the static type (Zod).
- Form-oriented chained schemas with casting (Yup or Joi).

## Installation and setup
```bash
npm install ajv
```

## Configuration and usage
```typescript
import Ajv from "ajv";

const ajv = new Ajv({ allErrors: true });
const schema = {
  type: "object",
  properties: {
    name: { type: "string", minLength: 1 },
    age: { type: "integer", minimum: 0 },
  },
  required: ["name", "age"],
  additionalProperties: false,
};
const validate = ajv.compile(schema);
const data = { name: "Ada", age: 36 };
if (!validate(data)) throw new Error(JSON.stringify(validate.errors));
```

## Limitations and trade-offs
- Ajv validates standard JSON Schema at compiled speed, traded against verbose schema documents.
- Draft differences (vocabulary, `contains`, unevaluated properties) bite when mixing versions.
- Schemas are data, not types; TypeScript types must be generated or maintained separately.

## Security and trust
- Ajv compiles schemas into functions in-process; only compile trusted schema documents.
- Validate untrusted data at every boundary and reject with `additionalProperties: false` where payloads are closed.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Ajv 8.x is the current major line supporting newer JSON Schema drafts.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Ajv is distributed under the MIT License in the ajv-validator/ajv repository LICENSE file on GitHub. | https://github.com/ajv-validator/ajv/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | Official Ajv site describes compiling JSON Schemas into validation functions and documents supported JSON Schema drafts and options. | https://ajv.js.org/json-schema.html | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Ajv releases. The adopted JSON Schema draft (6, 7, 2019-09, or 2020-12) and its entry point (ajv, ajv/dist/2019, ajv/dist/2020) must be pinned per project.
