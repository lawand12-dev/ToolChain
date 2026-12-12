# Resource identity and canonical entity resolution

ToolChain identifies every engineering resource with an immutable, category-independent canonical ID (`<namespace>:<slug>`), resolves aliases, legacy IDs, package coordinates, and official domains deterministically through `@toolchain-run/catalog-core` (`resolveEntity`), refuses to silently merge ambiguous matches, and tracks verified visual brand assets from Context.dev (`brand-retrieve-unified`) with full provenance in `knowledge/brand-icons.json`.

## Scope and integration into ToolChain

This specification extends ToolChain's existing v2.0.0 identity layer without creating a parallel database or duplicate resource registry.

| Identity component                                                                      | Status                        | Canonical location                                                                                                        |
| :-------------------------------------------------------------------------------------- | :---------------------------- | :------------------------------------------------------------------------------------------------------------------------ |
| Immutable canonical ID (`<namespace>:<slug>`)                                           | Implemented and verified      | `knowledge/schemas/resource.base.schema.json`                                                                             |
| External identifier bridge (`purl`, `github_repo`, `mcp_registry_name`, `wikidata_qid`) | Implemented and verified      | `knowledge/schemas/resource.base.schema.json`                                                                             |
| Append-only redirect and alias history                                                  | Implemented and verified      | `knowledge/redirects.json`, `migrations/sqlite/002_v2_knowledge.sql`                                                      |
| Deterministic multi-key entity resolver and collision auditor                           | Implemented and verified      | `packages/catalog-core/src/identity.ts`, `apps/catalog-cli/src/index.ts` (`catalog resolve`)                              |
| Brand asset provenance schema and Context.dev extractor                                 | Implemented and verified      | `knowledge/schemas/brand-assets.schema.json`, `knowledge/brand-icons.json`, `packages/source-adapters/src/context-dev.ts` |
| Dedicated company/organization entity kind and formal ownership-history log             | Designed, not yet implemented | Proposed schema v2.1 extension (Section 1.4 below)                                                                        |

## 1.1 Canonical identity model

### Current canonical ID contract (implemented)

Every resource file at `knowledge/resources/<primary_category>/<subcategory>/<slug>.md` carries a stable internal identifier validated by `knowledge/schemas/resource.base.schema.json`:

- Pattern: `^(tech|mcp|skill|plugin|resource):[a-z0-9]+(?:-[a-z0-9]+)*$` (max 100 characters).
- Five namespaces decouple identity from physical category paths and corporate ownership:
  - `tech:` languages, runtimes, frameworks, libraries, databases, AI models, developer tools, cloud services.
  - `mcp:` Model Context Protocol servers, prefixed with publisher/org when needed (`mcp:upstash-context7`, `mcp:microsoft-playwright`).
  - `skill:` portable Agent Skills (`skill:toolchain-catalog-research`, `skill:samber-caveman`).
  - `plugin:` IDE, editor, or agent extensions (`plugin:claude-code-plugins`).
  - `resource:` standards, specifications, starter templates, reference apps, benchmarks (`resource:mcp-specification`, `resource:owasp-asvs`).
- Display metadata (`name`, `aliases[]`), organizational attribution (`maintainer.{name,type,url}`), and cross-system keys (`external_ids.{purl,github_repo,mcp_registry_name,wikidata_qid}`) live in the single YAML frontmatter block.

### Entity separation rules

ToolChain enforces strict entity boundaries so distinct engineering artifacts are never collapsed into one record:

| Boundary pair                                     | Separation rule                                                                                                                                    | Live ToolChain example                                                                                                                                                                                                   |
| :------------------------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Company vs product                                | Store owning company in `maintainer` (or future `org:` record); never replace product name with parent company name.                               | `tech:nextjs` (`name: "Next.js"`, `maintainer.name: "Vercel"`). Context.dev `brand-retrieve-unified` for `nextjs.org` returned `brand.title: "Vercel"`, which `detectContextDevAnomalies` flags rather than overwriting. |
| Product vs repository                             | Repository URL is a link/external coordinate (`external_ids.github_repo`), not the product identity itself.                                        | `tech:postgresql` (`official_site: https://www.postgresql.org`, `github_repo: postgres/postgres`).                                                                                                                       |
| Framework vs official MCP server                  | Protocol interface takes precedence over domain subject; link via typed compatibility edges.                                                       | `tech:playwright` (`developer-tools` / `quality-security`) and `mcp:microsoft-playwright` (`agent-ecosystem/mcp-servers`) remain separate records even though both reference `playwright.dev`.                           |
| Multi-product organization vs individual packages | Distinct packages from one organization keep distinct IDs and share `maintainer` / `org_logo`.                                                     | `tech:ruff` and `tech:uv` (both `docs.astral.sh`); `tech:tanstack-query` and `tech:tanstack-router` (both `tanstack.com`).                                                                                               |
| Project vs fork / successor                       | Fork gets its own canonical ID linked via `alternative_to` or `supersedes`; original record retains `software_status.replaced_by` when superseded. | `tech:redis` and `tech:valkey` (`alternative_to` edge noting Valkey as the Linux Foundation BSD-3-Clause fork of Redis 7.2); `tech:opentofu` as Terraform-compatible fork.                                               |
| Open-source engine vs managed BaaS/cloud          | Separate records linked with `integrates_with`.                                                                                                    | `tech:postgresql` (`database_engine`) vs `tech:supabase` (`cloud_service`).                                                                                                                                              |

### Proposed schema extension for organizations and former identities (v2.1 design)

To cover companies, foundations, and formal rebrand history without breaking existing v2.0.0 records:

1. Add optional namespace `org:` and kind `organization` (schema `knowledge/schemas/kinds/organization.schema.json`) with fields `entity_type` (`company` | `foundation` | `standards_body` | `community_group`), `parent_org_id`, `owned_resource_ids`, `official_domains`, and `verified_press_kit_url`.
2. Add optional `identity` block on `resource.base.schema.json`:
   - `official_name` (when distinct from short `name`), `abbreviations[]`, `former_names[]` (`{ name, until_date, reason, evidence_ids }`), `parent_org_id` (reference to `org:<slug>`), and `identity_confidence` (`verified` | `probable` | `disputed`).

## 1.2 Duplicate detection and canonical entity resolution

### Implemented resolution precedence (`packages/catalog-core/src/identity.ts`)

`resolveEntity(records, redirects, query)` evaluates candidate matches in strict deterministic order and never silently merges uncertain hits:

1. `canonical_id`: exact match against `record.id` (`confidence: "high"`).
2. `redirect_alias`: exact match against `knowledge/redirects.json` (`from_id -> to_id`), returning `redirected_from` (`confidence: "high"`).
3. `external_id`: exact match against `purl`, `github_repo`, `mcp_registry_name`, or `wikidata_qid` (`confidence: "high"` if unique; `status: "ambiguous"` if >1).
4. `official_domain`: normalized host match against `links.official_site` (`confidence: "high"` if unique; `status: "ambiguous"` when an organization domain hosts multiple distinct products).
5. `exact_name_or_alias`: exact case-insensitive match on `name`, slug, or `aliases[]` (`confidence: "medium"` if unique; `status: "ambiguous"` if >1).
6. `partial_candidate`: substring fallback returning `status: "ambiguous"` when multiple records match or `status: "not_found"` with suggestions.

### Implemented duplicate and collision checks

Two deterministic gates run across the catalog:

- **Hard CI uniqueness checks (`scripts/validate-references.ts`):** fails build on duplicate `id`, duplicate `external_ids.purl`, duplicate `external_ids.mcp_registry_name`, duplicate `links.repository` (exempting multi-skill monorepos under `skill:`), or `redirects.json` `from_id` colliding with an active canonical ID.
- **Catalog collision audit (`detectIdentityCollisions`):** scans all 107 records and separates colliding display names/aliases from legitimate multi-product shared domains. Live audit on `2026-12-02` found **0** name/alias collisions and **4** safe multi-product shared domains:
  - `docs.astral.sh` (`tech:ruff`, `tech:uv`)
  - `opentelemetry.io` (`resource:opentelemetry-demo`, `tech:opentelemetry`)
  - `playwright.dev` (`mcp:microsoft-playwright`, `tech:playwright`)
  - `tanstack.com` (`tech:tanstack-query`, `tech:tanstack-router`)

### Ambiguous match review workflow

When an ingestion adapter encounters a renamed project, transferred repository, unofficial clone, or name collision:

1. Adapter writes an untrusted `SourceObservation` (`verification: "unknown"`, `confidence: "low"`) into `staging/<adapter>/`.
2. Automated checks flag the collision or mismatch (`anomalies[]` or `status: "ambiguous"`).
3. A human reviewer decides via Git PR whether to keep separate records, append a `merge` or `path_move` entry to `knowledge/redirects.json`, or reject the unofficial candidate.

## 1.3 Resource identity assets and Context.dev provenance

### Asset provenance contract (implemented)

Visual identity metadata is centralized in `knowledge/brand-icons.json` and validated by `knowledge/schemas/brand-assets.schema.json` during both `scripts/build-catalog.ts` and `scripts/validate-references.ts` (including orphan-key checks against canonical IDs).

Every enriched asset record captures:

- `url` (HTTPS only), `mode` (`light` | `dark` | `opaque`), and `asset_type` (`icon` | `logo` | `favicon` | `org_logo` | `repo_avatar` | `screenshot`).
- `source_domain`, `source_url`, `source_provider` (`context.dev brand-retrieve-unified`), and `source_organization`.
- `source_classification` (`official_primary` | `official_domain_extracted` | `community_supplied` | `unverified`) and `verification_status` (`verified` | `extracted_pending_review` | `unverified` | `disputed`).
- `resolution` (`width`, `height`, `aspect_ratio`), `retrieved_at`, `verified_at`, `attribution`, `license_notes`, `context_dev_request_id`, `observed_brand_title`, and `anomalies[]`.

### Live Context.dev brand asset audit (2026-12-02)

Using live `context-dev` `brand-retrieve-unified` calls across official product domains, coverage expanded from 48 to **91 of 107 resources (85.0%)**, with **46** entries carrying full `context_dev_request_id` provenance and explicit anomaly flags. The remaining 16 resources without a verified brand domain (for example `skill:samber-caveman`, `tech:ripgrep`, `tech:jujutsu`, `resource:agents-md`) intentionally omit icons and render ToolChain's deterministic monogram fallback in `apps/catalog-web/src/components/ResourceIcon.tsx`.

Real upstream anomalies detected during live Context.dev extraction and captured by `packages/source-adapters/src/context-dev.ts`:

| Resource           | Domain queried    | Context.dev `request_id`               | Observed anomaly                                             | Handling                                                   |
| :----------------- | :---------------- | :------------------------------------- | :----------------------------------------------------------- | :--------------------------------------------------------- |
| `tech:nextjs`      | `nextjs.org`      | `ce3f3e4f-65f6-460b-af03-63dd57dcb5ca` | `brand.title` returned `"Vercel"` instead of `"Next.js"`     | Recorded in `anomalies[]`; kept canonical name `"Next.js"` |
| `tech:postgresql`  | `postgresql.org`  | `5bde23ef-a635-4737-9d2f-4caaae92278d` | `address` mixed `country_code: "TR"` with `state_code: "PA"` | Flagged by `detectContextDevAnomalies`; address ignored    |
| `tech:better-auth` | `better-auth.com` | `e449f01e-202c-46a0-aa14-26e8b12641c9` | Placeholder phone `"0102030405"` in brand payload            | Flagged by `detectContextDevAnomalies`; phone ignored      |
| `tech:turborepo`   | `turborepo.dev`   | `a9cc479c-ebe5-4971-bd10-daa861d2bdd9` | `socials` X link pointed to third-party testimonial handle   | Flagged in `anomalies[]`; social link not ingested         |
| `tech:pydantic-ai` | `pydantic.dev`    | `74e82966-985d-4e5b-8ba6-628b976b8fa9` | `address` mixed `city: "London"` with `country_code: "US"`   | Flagged by `detectContextDevAnomalies`; address ignored    |

These live findings demonstrate why Context.dev outputs must pass through deterministic anomaly checks and human review rather than auto-promoting to verified ground truth.

## 1.4 Identity history

- **Implemented:** Append-only `knowledge/redirects.json` records `type` (`path_move` | `id_alias` | `merge`), `from_id`, `from_path`, `to_id`, `to_path`, `moved_at`, and `reason`. Currently holds 8 v0.1-to-v2.0 migration entries, indexed into the SQLite `redirects` table and resolved transparently by CLI, MCP, and Web UI.
- **Implemented:** `software_status` tracks `state` (`active` | `maintenance` | `experimental` | `deprecated` | `archived` | `discontinued`), `replaced_by`, and `note`.
- **Designed (next schema milestone):** Add an append-only `identity_history[]` array on `resource.base.schema.json` (fields: `event_type` in `rename` | `ownership_transfer` | `repo_transfer` | `rebrand` | `discontinuation` | `succession` | `governance_change`, `effective_date`, `previous_value`, `new_value`, `evidence_ids`) so ownership transfers (for example, signals like Better Auth's blog post `better-auth-joins-vercel` surfaced during Context.dev research, which requires primary-source verification before recording) never overwrite prior history.
