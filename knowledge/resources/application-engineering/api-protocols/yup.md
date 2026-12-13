---
schema_version: "2.0.0"
id: "tech:yup"
record_revision: 1
kind: "library"
name: "Yup"
aliases: ["yup"]
summary: "JavaScript schema builder for parsing and validating values with chained string, number, boolean, date, array, and object schemas."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source", "javascript", "typescript", "typed"]
maintainer: {name: "Jason Quense (jquense)", type: "individual", url: "https://github.com/jquense/yup"}
external_ids: {npm_package: "yup", purl: "pkg:npm/yup", github_repo: "jquense/yup"}
links: {official_site: null, documentation: null, repository: "https://github.com/jquense/yup", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser", "linux", "macos", "windows"]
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
  latest_stable: "1.7.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2014-10-18"
    - major: '1'
      status: current
      released_at: "2023-02-08"
fit:
  use_when:
    - {statement: "You validate form fields, request bodies, or config objects with a small chainable schema API and per-field error messages.", evidence_ids: ["ev-002"]}
    - {statement: "You maintain a JavaScript codebase already built on Yup schemas and want consistent casting and validation semantics.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need inferred static types from one runtime schema as the primary guarantee (Zod territory) rather than runtime validation alone.", evidence_ids: ["ev-002"]}
    - {statement: "Your contract is a published JSON Schema document shared across languages, where Ajv-style compilation fits better.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Yup is compact and form-friendly, traded against a smaller ecosystem and async validate() flow compared with newer validators.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:zod", relation: "alternative_to", status: "conditional", conditions: "Both validate runtime values from declared schemas; Zod centres on inferred TypeScript types, Yup on chainable casting and field errors.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:typescript", relation: "works_with", status: "conditional", conditions: "TypeScript projects consume the type definitions Yup ships alongside the JavaScript runtime.", evidence_ids: ["ev-002"]}
  - target_id: tech:type-fest
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Yup runs in-process; validate every untrusted boundary, do not relax schemas with implicit casts on security-sensitive fields, and surface errors without leaking input."
evidence:
  - {id: "ev-001", claim: "Yup is distributed under the MIT License in the jquense/yup repository LICENSE.md file on GitHub.", source_url: "https://github.com/jquense/yup/blob/master/LICENSE.md", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official jquense/yup README describes a schema builder for value parsing and validation supporting boolean, number, string, date, array, and object schemas.", source_url: "https://github.com/jquense/yup#readme", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms yup latest stable version 1.7.1 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/yup","source_tier":"tier2_registry_advisory","version_scope":"1.7.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:yup: versions.tracked_majors (source: https://registry.npmjs.org/yup).'
    source_url: https://registry.npmjs.org/yup
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:type-fest for tech:yup: npm registry dependencies of yup@1.7.1: ^2.19.0 (source: https://registry.npmjs.org/yup).'
    source_url: https://registry.npmjs.org/yup
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Yup releases."
  - "Official site is the GitHub repository itself, so official_site and documentation are null to avoid duplicate link labels."
spec:
  package_ecosystem: "npm"
  package_name: "yup"
  install_command: "npm install yup"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# Yup

## Overview
Yup is a JavaScript schema builder for parsing and validating values. It supports boolean, number, string, date, array, and object schemas, chained tests such as `required()` and `min()`, casting before validation, and detailed per-field error reporting, in browsers and Node.js.

## When to use
- Form and request validation needing chained rules and field-level error messages.
- Existing JavaScript codebases already standardised on Yup schemas.

## When to avoid
- TypeScript-first projects wanting the static type inferred from the runtime schema (Zod).
- Cross-language contracts expressed as standalone JSON Schema documents (Ajv).

## Installation and setup
```bash
npm install yup
```

## Configuration and usage
```typescript
import * as yup from "yup";

const userSchema = yup
  .object({
    name: yup.string().required(),
    age: yup.number().min(0).integer().required(),
    email: yup.string().email().required(),
  })
  .required();

const user = await userSchema.validate({ name: "Ada", age: 36, email: "ada@example.com" });
```

Call `validate` at trust boundaries and branch on the thrown `ValidationError` for invalid input.

## Limitations and trade-offs
- Yup is compact and form-friendly, traded against a smaller ecosystem than Zod or Joi.
- `validate()` is async and casting can silently coerce values; disable casts on strict boundaries.
- Type inference from schemas is weaker than in TypeScript-first validators.

## Security and trust
- Yup runs in-process; validate every untrusted boundary and reject on validation failure.
- Do not relax schemas with implicit casts on security-sensitive fields, and surface errors without leaking raw input.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Yup 1.x is the current major line; check release notes for schema and casting behaviour changes.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Yup is distributed under the MIT License in the jquense/yup repository LICENSE.md file on GitHub. | https://github.com/jquense/yup/blob/master/LICENSE.md | 2026-12-11 |
| `ev-002` | Official jquense/yup README describes a schema builder for value parsing and validation supporting boolean, number, string, date, array, and object schemas. | https://github.com/jquense/yup#readme | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Yup releases. Official site is the GitHub repository itself, so official_site and documentation are null to avoid duplicate link labels.
