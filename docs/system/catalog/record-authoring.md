# Record authoring

## One Markdown file per resource

Each tool, framework, language, MCP server, skill, plugin, or repository gets one file under `catalog/entries/<kind>/`. For example:

```text
catalog/entries/languages/python.md
catalog/entries/frameworks/fastapi.md
catalog/entries/libraries/sqlalchemy.md
catalog/entries/testing/pytest.md
```

The file has two parts:

1. **YAML frontmatter** contains the stable ID, type, aliases, searchable fields, links, claim evidence, and compatibility data. The build parses this and validates it against the published JSON Schema.
2. **Markdown body** explains the resource in plain language. The website renders it; search indexes it; the MCP can return relevant passages with the structured profile.

The Markdown file is the source contributors edit. The build produces normalized JSON, SQLite/FTS5, and website pages. Never hand-edit generated records or the database.

## Required body sections

```markdown
## What it is

One short, original explanation. Do not copy vendor documentation.

## When it fits

Explain the situations where the documented capabilities match a project's needs.

## Trade-offs and limits

State concrete drawbacks and things the record cannot verify.

## Setup

Link to official setup instructions and explain only verified, useful steps.

## Related options

Link to other catalog IDs and explain the condition under which each is an alternative.
```

The frontmatter carries exact facts; body sections explain them for people. Use evidence IDs in body notes where a factual statement depends on a specific source. Do not use prose as a substitute for a structured compatibility, license, price, permission, or freshness field.

## Frontmatter shape

The [resource JSON Schema](../../../packages/catalog-schema/resource.schema.json) is authoritative. This abbreviated example illustrates the format; replace all example values and add fields required by the resource kind.

```yaml
---
schema_version: "1.0.0"
id: framework.python.example
kind: framework
name: Example Framework
aliases: []
summary: "A short, source-backed description of the framework."
categories: [python, web]
links:
  official_site: "https://example.invalid/"
  documentation: "https://example.invalid/docs"
  repository: "https://example.invalid/source"
evidence:
  - id: ev-example-capability
    claim: "The project documentation describes the listed capability."
    source_url: "https://example.invalid/docs"
    source_type: official_documentation
    scope:
      versions: ["replace-with-verified-version-scope"]
    observed_at: "2026-01-01"
    verification: verified_from_official_source
    confidence: high
license:
  spdx: null
  evidence_id: null
  status: unknown
lifecycle:
  status: active
  checked_at: "2026-01-01"
profile:
  runtime: []
  capabilities:
    - statement: "replace-with-capability"
      evidence_ids: [ev-example-capability]
  use_when: []
  avoid_when: []
  unknowns: []
  compatibility: []
---

## What it is

Write an original explanation here.

## When it fits

Describe the conditions for fit and cite the evidence IDs.

## Trade-offs and limits

State known limits and unresolved questions.

## Setup

Link to the official setup guide.

## Related options

Use stable catalog IDs and explain the comparison condition.
```

Use `unknown` when a value has not been verified. Do not invent a value just to make a field look complete. Each changing claim should reference evidence with its source URL, version scope, verification state, and check date. Price and software license are separate fields. See [trust and governance](../operations/trust-and-governance.md) for allowed evidence states.

## Build pipeline

For each pull request and release:

1. Parse Markdown frontmatter and body.
2. Validate frontmatter against the JSON Schema and check required section headings.
3. Check stable IDs, references, duplicates, and source URLs.
4. Generate normalized JSON and rebuild the SQLite FTS5 index.
5. Generate public pages from the same Markdown and structured profile.
6. Verify generated artifacts are reproducible and the MCP can return the structured profile plus evidence links.

Link checks show whether a URL responds; they do not prove that it supports a claim. Human review remains responsible for interpretation, fit, compatibility, price/licensing, and security judgments.
