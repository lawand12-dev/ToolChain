# Catalog taxonomy

The taxonomy is a controlled, two-level vocabulary defined in **one** file: [`knowledge/taxonomy/categories.yaml`](../../../knowledge/taxonomy/categories.yaml). Tags are a separate controlled vocabulary in [`knowledge/taxonomy/tags.yaml`](../../../knowledge/taxonomy/tags.yaml).

There is no `data/categories/` directory and no `registry.json`; generated JSON lives in `generated/indexes/`.

## Category model

Every canonical record declares exactly one position in the tree plus free tags:

| Field              | Requirement | Meaning                                                                                                 |
| :----------------- | :---------- | :------------------------------------------------------------------------------------------------------ |
| `primary_category` | Required    | One of the 9 top-level category slugs. Drives routing and browse groups.                                |
| `subcategory`      | Required    | A subcategory slug that belongs to `primary_category`.                                                  |
| `tags`             | 1–12 unique | Controlled facets from `knowledge/taxonomy/tags.yaml` (licensing, ecosystem, capability, agent traits). |

`primary_category` is a closed enum in [`resource.base.schema.json`](../../../knowledge/schemas/resource.base.schema.json). `subcategory` is shape-validated and then checked against the taxonomy tree at build time.

## The 9 categories and 85 subcategories

| Category                  | Subcategories                                                                                                                                                                                                                                            |
| :------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `foundations`             | languages, runtimes, compilers-toolchains, package-managers, build-systems, monorepo-task-runners, embedded-iot, formal-verification                                                                                                                     |
| `application-engineering` | frontend-frameworks, ui-styling, state-data-fetching, backend-frameworks, fullstack-frameworks, mobile-frameworks, desktop-frameworks, api-protocols, auth-identity, realtime-communication, game-development, cms-content-platforms, commerce-platforms |
| `data-systems`            | relational-databases, nosql-databases, graph-databases, vector-databases, search-engines, caching-kv, orms-query-builders, messaging-pipelines, stream-processing, lakehouse-formats, data-integration, business-intelligence                            |
| `ai-ml`                   | model-providers, open-weight-models, inference-engines, ai-sdks-frameworks, rag-retrieval, fine-tuning-training, ai-evaluation-observability, computer-vision, speech-audio-ai, mlops-deployment, multimodal-generation                                  |
| `agent-ecosystem`         | mcp-servers, agent-skills, agent-plugins, agent-frameworks, agent-rules-configs, agent-sandboxes-evals, agent-browsers, agent-memory-context                                                                                                             |
| `infrastructure-ops`      | cloud-hosting, containers-orchestration, iac-provisioning, ci-cd, observability-telemetry, networking-edge, secrets-config, feature-flags, bare-metal-provisioning, incident-management                                                                  |
| `quality-security`        | testing-frameworks, browser-e2e-testing, linting-formatting, static-analysis-typing, appsec-scanning, supply-chain-security, accessibility-testing, chaos-engineering, cloud-security-platforms, fuzzing                                                 |
| `developer-tools`         | ides-editors, ai-coding-agents, terminal-shells, git-code-review, debugging-profiling, docs-authoring, api-dev-clients, database-dev-tools                                                                                                               |
| `engineering-resources`   | starter-templates, reference-implementations, open-standards-specs, curated-datasets-benchmarks, learning-references                                                                                                                                     |

Each entry in `categories.yaml` also carries `label`, `description`, `include`, and `exclude` guidance so authors can decide where a record belongs before opening a PR. Read that text before choosing a subcategory.

## Tags

Tags are not categories. They are factual cross-cutting facets grouped as `distribution`, `ecosystem`, `capability`, and `agent`. Tags never encode quality, popularity, or business model judgments that cannot be evidenced.

## Validation rules

`scripts/build-catalog.ts` and `npm run validate` enforce:

1. `primary_category` is one of the 9 slugs.
2. `subcategory` exists under `primary_category` in `categories.yaml`.
3. Every tag exists in `tags.yaml`, and the array has 1–12 unique entries.
4. The record path matches frontmatter: `knowledge/resources/<primary_category>/<subcategory>/<slug>.md`.
5. `id` matches `^(tech|mcp|skill|plugin|resource):<slug>$` and is unique.

## Serving and filtering

### URL state

Filter state lives in URL search parameters, so refresh, back/forward, and sharing preserve it:

```
/browse?category=quality-security&subcategory=supply-chain-security&kind=developer_tool
```

Multiple `tag` params combine with **AND**; multiple values inside one facet use **OR**.

### Surface behavior

| Surface                | Category behavior                                                          |
| :--------------------- | :------------------------------------------------------------------------- |
| Browse                 | Filter by category, then subcategory, then tags; state is URL-encoded.     |
| Record detail          | Breadcrumb `category / subcategory`, with clickable tag facets.            |
| Compare                | Rows grouped by subcategory; no score or ranking is implied.               |
| MCP `search_resources` | Accepts `category`, `subcategory`, `kind`, and `tags` as hard pre-filters. |
| Static indexes         | `generated/indexes/categories.json` and `generated/indexes/tags.json`.     |

## Adding or changing a category

1. Edit [`knowledge/taxonomy/categories.yaml`](../../../knowledge/taxonomy/categories.yaml) (and `tags.yaml` for tags).
2. Run `npm run validate`; it rebuilds and re-validates every record against the tree.
3. Update this table if the category set changes.
4. If records move, add old→new entries to `knowledge/redirects.json` in the same PR so links and MCP IDs keep resolving.

## Related

- [Entry format](entry-format.md) — how a canonical record is authored.
- [Resource serving](resource-serving.md) — how the tree becomes JSON, SQLite, MCP, and web output.
