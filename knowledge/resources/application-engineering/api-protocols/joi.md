---
schema_version: "2.0.0"
id: "tech:joi"
record_revision: 2
kind: "library"
name: "Joi"
aliases: ["joi"]
summary: "JavaScript data validation library using a schema description language with coercion, alternatives, and detailed error reporting for objects and other values."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source", "javascript", "typed"]
maintainer: {name: "Joi contributors (hapijs)", type: "community", url: "https://github.com/hapijs/joi"}
external_ids: {npm_package: "joi", purl: "pkg:npm/joi", github_repo: "hapijs/joi"}
links: {official_site: "https://joi.dev", documentation: "https://joi.dev/api/", repository: "https://github.com/hapijs/joi", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser", "linux", "macos", "windows"]
languages: ["JavaScript"]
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
  latest_stable: "18.3.2"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2012-09-16'
    - major: '1'
      status: eol
      released_at: '2013-08-16'
      snapshot_path: "knowledge/versions/tech-joi/1.md"
      migration_url: "https://registry.npmjs.org/joi"
    - major: '2'
      status: eol
      released_at: '2013-11-06'
      snapshot_path: "knowledge/versions/tech-joi/2.md"
      migration_url: "https://registry.npmjs.org/joi"
    - major: '3'
      status: eol
      released_at: '2014-04-08'
      snapshot_path: "knowledge/versions/tech-joi/3.md"
      migration_url: "https://registry.npmjs.org/joi"
    - major: '4'
      status: eol
      released_at: '2014-04-23'
      snapshot_path: "knowledge/versions/tech-joi/4.md"
      migration_url: "https://registry.npmjs.org/joi"
    - major: '5'
      status: eol
      released_at: '2014-11-30'
      snapshot_path: "knowledge/versions/tech-joi/5.md"
      migration_url: "https://registry.npmjs.org/joi"
    - major: '6'
      status: eol
      released_at: '2015-03-02'
      snapshot_path: "knowledge/versions/tech-joi/6.md"
      migration_url: "https://registry.npmjs.org/joi"
    - major: '7'
      status: eol
      released_at: '2015-11-01'
      snapshot_path: "knowledge/versions/tech-joi/7.md"
      migration_url: "https://registry.npmjs.org/joi"
    - major: '8'
      status: eol
      released_at: '2016-02-14'
      snapshot_path: "knowledge/versions/tech-joi/8.md"
      migration_url: "https://registry.npmjs.org/joi"
    - major: '9'
      status: eol
      released_at: '2016-07-09'
      snapshot_path: "knowledge/versions/tech-joi/9.md"
      migration_url: "https://registry.npmjs.org/joi"
    - major: '10'
      status: eol
      released_at: '2016-11-17'
      snapshot_path: "knowledge/versions/tech-joi/10.md"
      migration_url: "https://registry.npmjs.org/joi"
    - major: '11'
      status: eol
      released_at: '2017-09-14'
      snapshot_path: "knowledge/versions/tech-joi/11.md"
      migration_url: "https://registry.npmjs.org/joi"
    - major: '12'
      status: unknown
      released_at: '2017-10-14'
    - major: '13'
      status: eol
      released_at: '2017-10-14'
      snapshot_path: "knowledge/versions/tech-joi/13.md"
      migration_url: "https://registry.npmjs.org/joi"
    - major: '14'
      status: eol
      released_at: '2018-10-14'
      snapshot_path: "knowledge/versions/tech-joi/14.md"
      migration_url: "https://registry.npmjs.org/joi"
    - major: '17'
      status: unknown
      released_at: '2020-07-16'
    - major: '18'
      status: current
      released_at: '2025-08-03'
fit:
  use_when:
    - {statement: "You validate API payloads, config, or options with a rich schema language covering coercion, alternatives, and conditional rules.", evidence_ids: ["ev-002"]}
    - {statement: "You maintain Node.js or browser code already built on Joi schemas and need its detailed validation errors.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need the static TypeScript type inferred from the runtime schema as the primary guarantee (Zod territory).", evidence_ids: ["ev-002"]}
    - {statement: "Your contract is a standard JSON Schema document compiled for speed across languages (Ajv territory).", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Joi offers a very expressive schema language, traded against a larger API surface and default coercion behaviour to pin down explicitly.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:zod", relation: "alternative_to", status: "conditional", conditions: "Both validate runtime values from declared schemas; Zod centres on inferred TypeScript types, Joi on a standalone schema description language.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:nodejs", relation: "works_with", status: "conditional", conditions: "Joi is an npm validation library used in Node.js services and browsers; server code validates payloads before handling.", evidence_ids: ["ev-002"]}
  - target_id: "tech:npm"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Joi is installed with npm install joi."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Joi runs in-process; validate every untrusted boundary with explicit options, beware default coercion and unknown-key handling, and do not echo raw input in errors."
evidence:
  - {id: "ev-001", claim: "Joi is distributed under the BSD-3-Clause terms in the hapijs/joi repository LICENSE.md file on GitHub.", source_url: "https://github.com/hapijs/joi/blob/master/LICENSE.md", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official hapijs/joi README presents Joi as a data validation library driven by a schema description language with alternatives and error reporting.", source_url: "https://github.com/hapijs/joi#readme", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official hapijs/joi release v18.3.2 confirms latest stable version 18.3.2.", source_url: "https://github.com/hapijs/joi/releases/tag/v18.3.2", source_tier: "tier1_official_primary", version_scope: "18.3.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official hapijs/joi releases page publishes the 18.x release history used for tracked majors."
    source_url: "https://github.com/hapijs/joi/releases"
    source_tier: "tier1_official_primary"
    version_scope: "18.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official hapijs/joi tags page lists tagged releases used for tracked-major lifecycle classification."
    source_url: "https://github.com/hapijs/joi/tags"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official hapijs/joi README shows npm install joi as the installation command."
    source_url: "https://github.com/hapijs/joi/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Joi releases."
spec:
  package_ecosystem: "npm"
  package_name: "joi"
  install_command: "npm install joi"
  module_formats: ["cjs"]
  typescript_types: "bundled"
---

# Joi

## Overview
Joi is a JavaScript data validation library driven by a schema description language. Schemas describe objects, primitives, arrays, alternatives, and conditional rules, and validation returns coerced values plus detailed errors, for use in Node.js services and browsers.

## When to use
- API payload, config, and options validation needing coercion, alternatives, or conditional rules.
- Existing codebases already standardised on Joi schemas and error shapes.

## When to avoid
- TypeScript-first projects wanting inferred static types from the schema (Zod).
- Contracts published as standard JSON Schema documents shared across languages (Ajv).

## Installation and setup
```bash
npm install joi
```

## Configuration and usage
```javascript
const Joi = require("joi");

const schema = Joi.object({
  name: Joi.string().required(),
  age: Joi.number().integer().min(0).required(),
  role: Joi.string().valid("admin", "member").default("member"),
});

const { value, error } = schema.validate(
  { name: "Ada", age: 36 },
  { abortEarly: false, stripUnknown: true },
);
if (error) throw error;
```

Set validation options explicitly; defaults around coercion and unknown keys decide strictness.

## Limitations and trade-offs
- Joi offers a very expressive schema language, traded against a large API surface to learn.
- Default coercion and unknown-key handling vary by schema; pin options at every boundary.
- Type inference from schemas is weaker than in TypeScript-first validators.

## Security and trust
- Joi runs in-process; validate every untrusted boundary and reject on validation failure.
- Beware default coercion and unknown-key handling on security-sensitive payloads; do not echo raw input in errors.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Joi 17.x/18.x lines are in wide use; check release notes for schema and option behaviour changes.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Joi is distributed under the BSD-3-Clause terms in the hapijs/joi repository LICENSE.md file on GitHub. | https://github.com/hapijs/joi/blob/master/LICENSE.md | 2026-12-11 |
| `ev-002` | Official hapijs/joi README presents Joi as a data validation library driven by a schema description language with alternatives and error reporting. | https://github.com/hapijs/joi#readme | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Joi releases.
