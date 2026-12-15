---
schema_version: "2.0.0"
id: "resource:json-schema-specification"
record_revision: 2
kind: "engineering_resource"
name: "JSON Schema Specification"
aliases: ["json schema", "json-schema-spec"]
summary: "Open standard defining JSON Schema, a vocabulary for describing and validating the structure and types of JSON documents."
primary_category: "engineering-resources"
subcategory: "open-standards-specs"
tags: ["open-standard", "reference"]
maintainer:
  name: "JSON Schema community"
  type: "community"
  url: "https://github.com/json-schema-org"
external_ids:
  github_repo: "json-schema-org/json-schema-spec"
links:
  official_site: "https://json-schema.org/"
  documentation: "https://json-schema.org/specification"
  repository: "https://github.com/json-schema-org/json-schema-spec"
  changelog: "https://github.com/json-schema-org/json-schema-spec/releases"
license:
  spdx: "BSD-3-Clause"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Open specification under a BSD-style redistribution license in the official json-schema-org/json-schema-spec repository."
  status: "unknown"
  evidence_ids: ["ev-006"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: BSD-style licensed specification text; reading and implementing JSON Schema is free.
platforms: ["cross-platform"]
languages: ["JSON"]
software_status:
  state: "active"
  note: "Widely implemented JSON validation standard; core/output vocabularies evolve across numbered drafts/releases."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2020-12"
  tracked_majors:
  - major: "2020"
    status: "current"
    released_at: null
fit:
  use_when:
    - {statement: "You validate JSON instance structure (types, required fields, ranges, formats) against a declared schema at runtime.", evidence_ids: ["ev-002"]}
    - {statement: "You publish a data contract so producers/consumers across languages share one machine-checkable shape.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need relational constraints across documents; JSON Schema validates single JSON instances, not foreign keys.", evidence_ids: ["ev-002"]}
    - {statement: "Your data is not JSON; use the native validation of your format instead of translating through JSON Schema.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Language-neutral validation vocabulary implemented everywhere, traded against draft/version skew between validators.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - target_id: tech:ajv
    relation: works_with
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:zod
    relation: works_with
    conditions: "Both validate structured data at runtime; JSON Schema uses declarative schemas while Zod defines TypeScript-first schemas in code."
    status: conditional
    evidence_ids: ["ev-002"]
  - target_id: resource:openapi-specification
    relation: works_with
    conditions: "JSON Schema vocabularies are used to describe data structures in OpenAPI documents and related schemas."
    status: conditional
    evidence_ids: ["ev-002"]
security:
  execution_model: "static_reference"
  permissions_required: []
  trust_notes: "Validate untrusted JSON against a trusted schema before use; a schema alone does not authenticate the data it describes."
evidence:
  - {id: "ev-001", claim: "The official json-schema-org/json-schema-spec repository publishes the JSON Schema specification documents.", source_url: "https://github.com/json-schema-org/json-schema-spec", source_tier: "tier1_official_primary", version_scope: "current spec", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official JSON Schema specification page describes JSON Schema as a vocabulary for validating JSON document structure.", source_url: "https://json-schema.org/specification", source_tier: "tier1_official_primary", version_scope: "current spec", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official json-schema-org/json-schema-spec LICENSE file states BSD-3-Clause redistribution terms.", "source_url": "https://raw.githubusercontent.com/json-schema-org/json-schema-spec/HEAD/LICENSE", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-15"}
  - {"id": "ev-004", "claim": "Latest stable version 2020-12 confirmed via Official JSON Schema specification page: 'The current version is 2020-12' (previous version 2019-09). (accessed 2026-12-12).", "source_url": "https://json-schema.org/specification", "source_tier": "tier1_official_primary", "version_scope": "2020-12", "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official JSON Schema tools page lists ajv in its validator tooling table."
    source_url: "https://json-schema.org/tools"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://github.com/json-schema-org/json-schema-spec). json-schema-org/json-schema-spec LICENSE permits redistribution and use in source and binary forms under…'
    source_url: https://github.com/json-schema-org/json-schema-spec
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact licence expression of the specification repository was not verified for this record on 2026-12-11; confirm in the repository before redistributing spec text."
  - "Latest stable spec version/draft number was not pinned for this record; declare the $schema draft your validators implement."
spec:
  resource_subtype: "open_standard"
  format: "Specification documents (Markdown/HTML) defining core and validation vocabularies, with schemas identified by $schema"
  intended_audience: "API/data engineers, tool and validator authors, platform engineers"
  standard_body: "JSON Schema community"
  spec_version: null
  last_major_update: null
---

# JSON Schema Specification
## Overview
JSON Schema is an open standard that defines a vocabulary for describing the structure of JSON data: types, required properties, numeric/string constraints, array shapes, composition (`allOf`/`anyOf`/`oneOf`), and references between subschemas. A schema is itself expressed as JSON and declares its dialect via `$schema`; validators in every major language check instances against it. It underpins config validation, API payload contracts, and tooling metadata across ecosystems.

## When to use
- You validate JSON instance structure (types, required fields, ranges, formats) against a declared schema at runtime.
- You publish a data contract so producers/consumers across languages share one machine-checkable shape.

## When to avoid
- You need relational constraints across documents; JSON Schema validates single JSON instances, not foreign keys.
- Your data is not JSON; use the native validation of your format instead of translating through JSON Schema.

## Installation and setup
Nothing to install for the specification itself; validate with a library in your language, for example Python:

```bash
pip install jsonschema
python -c "from jsonschema import validate; validate({'name':'x'}, {'type':'object','required':['name']})"
```

## Configuration and usage
Declare the dialect explicitly and validate instances before other processing:

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "required": ["name"],
  "properties": {
    "name": { "type": "string", "minLength": 1 },
    "count": { "type": "integer", "minimum": 0 }
  }
}
```

Pin the draft your validators implement; keywords and behaviour differ between drafts, so record the `$schema` value with every contract.

## Limitations and trade-offs
- Single-document scope: no joins, uniqueness across stores, or stateful workflow rules.
- Draft skew is real: a schema valid under one draft may behave differently under another validator.
- `format` assertions are annotation-only in some drafts/validators; do not assume email/uri checks are enforced.

## Security and trust
- Treat schemas as contracts, not sanitizers: validate first, then apply your own output encoding.
- Bound instance size/depth before validation of untrusted JSON to avoid pathological schema evaluation costs.

## Version notes
- No numbered latest_stable spec version is recorded; pin the `$schema` draft your tooling implements.
- Licence expression was not pinned in this record; verify against the repository LICENSE.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official JSON Schema specification repository | github.com | 2026-12-11 |
| `ev-002` | Official JSON Schema specification page | json-schema.org | 2026-12-11 |

**Unknowns:** Exact licence expression of the specification repository was not verified for this record on 2026-12-11; confirm in the repository before redistributing spec text. Latest stable spec version/draft number was not pinned for this record; declare the $schema draft your validators implement.
