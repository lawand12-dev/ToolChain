# Catalog categories

This document defines how categories are used to organize, filter, and serve catalog entries. Categories are the primary browse taxonomy for the product.

## Category model

Every catalog record has:

- **`categories`** — an array of category slugs. A record may belong to **multiple** categories. This is required (min 1).
- **`primary_category`** — optional. One slug from `categories`. Used for the badge color, default sort group, and UI emphasis.

Categories are defined as **Markdown files** in `data/categories/<group>/<slug>.md`. These Markdown files are the human-editable source of truth. A build script (`scripts/generate-categories.js`) generates `data/categories/registry.json` from them, which is the machine-readable file consumed by schema validation and the frontend filter UI.

Each category Markdown file has YAML frontmatter:

| Field         | Meaning                                                         |
| ------------- | --------------------------------------------------------------- |
| `slug`        | Unique identifier (matches filename)                            |
| `label`       | Human-readable display name                                     |
| `description` | One-sentence definition for editors and users                   |
| `applies_to`  | Which `kind` values this category is valid for                  |
| `group`       | UI filter group (Testing & Quality, Databases & Data, AI, etc.) |
| `color`       | Badge color token from `DESIGN.md`                              |
| `examples`    | Example tool names that fit this category                       |

## Multi-category support

A tool can legitimately belong to more than one category. Examples:

| Record      | `categories`                                                                     | `primary_category`    | Why                                                                      |
| ----------- | -------------------------------------------------------------------------------- | --------------------- | ------------------------------------------------------------------------ |
| Vitest      | `["test-runner", "javascript", "typescript", "open-source"]`                     | `test-runner`         | Core function is testing; language tags aid discovery                    |
| PostgreSQL  | `["relational-database", "open-source", "self-hostable"]`                        | `relational-database` | Core function is a relational DB                                         |
| Firecrawl   | `["web-scraping-api", "startup", "api-first"]`                                   | `web-scraping-api`    | Core function is scraping; startup and API-first are business model tags |
| Ponytail    | `["ai-agent-skill", "code-review-ai", "open-source", "cli-first", "indie-hack"]` | `ai-agent-skill`      | Core function is an agent skill                                          |
| context.dev | `["research-api", "startup", "api-first"]`                                       | `research-api`        | Core function is research; business model tags describe the company      |

### Validation rules

1. `primary_category` must be one of the values in `categories`.
2. Every slug in `categories` must exist in `data/categories/registry.json`.
3. A category's `applies_to` must include the record's `kind`. For example, `llm-wiki` is valid for `agent_skill` and `repository`, but not for `library`.

## Serving and filtering

### URL state

Filter state is kept in URL search parameters so refresh, back/forward, and sharing preserve the selection:

```
/browse?kind=tool&category=test-runner&category=linter
```

Multiple `category` params use **OR** logic within the same kind: a record matches if it has _any_ of the selected categories.

### Frontend rendering

| Surface               | Category behavior                                                                                         |
| --------------------- | --------------------------------------------------------------------------------------------------------- |
| Browse result row     | Show `primary_category` as a colored badge. Hover/tooltip lists all categories.                           |
| Browse filter sidebar | Group pills by `group` (Testing & Quality, Databases & Data, API & Integration, AI/ML/Agents, etc.).      |
| Record detail page    | Show all categories as clickable tags. Clicking a tag re-runs the browse query filtered to that category. |
| Compare table         | Show `primary_category` badge per record; expand to show all categories.                                  |
| MCP server            | `search_resources` accepts `categories: string[]` and applies hard filters before ranking.                |

### Limits

- **Per kind**: maximum 8 categories shown in any single filter group.
- **Total**: maximum 100 categories across the registry.

### No unexplained scores

Categories are factual tags, not quality signals. Never infer a "best" or "score" from a category alone. Per `DESIGN.md`, do not display universal quality scores or unexplained percentages.

## Current groups (18)

1. **Testing & Quality** — test-runner, assertion-library, mocking-library, coverage-tool, linter, formatter, type-checker, security-scanner
2. **Build & Package** — build-tool, task-runner, package-manager, container-tool, code-generator, cli-framework
3. **Databases & Data** — relational-database, vector-database, key-value-store, document-database, graph-database, time-series-database, search-engine, cache, data-warehouse, etl-pipeline, orm, database-client
4. **API & Integration** — web-scraping-api, research-api, search-as-service, http-client, api-gateway, webhook-service, integration-platform
5. **AI, ML & Agents** — ai-agent-skill, llm-wiki, code-review-ai, summarization, prompt-engineering, embedding-model, vector-search, ai-inference-api, data-enrichment
6. **Web Frontend** — web-frontend-framework, ui-component-library, css-framework, state-management
7. **Web Backend** — web-backend-framework, graphql-server, grpc-framework, web-server, reverse-proxy, message-queue, job-scheduler
8. **Full-Stack** — full-stack-framework, baas, edge-framework
9. **Mobile & Desktop** — mobile-framework, desktop-framework
10. **Languages & Runtimes** — compiled-language, interpreted-language, typed-language, scripting-language, systems-language, javascript-runtime
11. **Security & Identity** — authentication, authorization, secrets-management, sso
12. **Payments & Billing** — payment-processor, billing-subscription, tax-compliance
13. **Observability** — logging, metrics-monitoring, tracing, error-tracking, uptime-monitoring
14. **Content & CMS** — cms, headless-cms, static-site-generator
15. **Communication** — email-service, sms-service, push-notification, chat-sdk
16. **DevOps & Infrastructure** — ci-cd, iac, service-mesh, feature-flag, local-development
17. **E-commerce** — ecommerce-platform, headless-ecommerce, subscription-commerce
18. **Business Model** — startup, open-source, api-first, self-hostable, saas-platform, cli-first, enterprise, indie-hack, vc-backed

## Adding a new category

1. Create `data/categories/<group>/<slug>.md` with YAML frontmatter (see `data/categories/README.md` for the template).
2. Run `node scripts/generate-categories.js` to regenerate `data/categories/registry.json`.
3. Update this document if the new group needs UI guidance.
4. Validate existing records still pass schema checks (their `primary_category` must remain in their `categories` array).
5. Keep per-kind groups under 8 categories and total under 100.

## Regenerating the JSON registry

Whenever you add, edit, or delete a category Markdown file, regenerate the JSON:

```bash
node scripts/generate-categories.js
```

Then commit both the Markdown file(s) and the updated `registry.json`.
