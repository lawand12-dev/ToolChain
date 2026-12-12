# Technical demonstrations

All eight technical demonstrations (A through H) were executed live on `2026-12-02` against ToolChain's real 107-record `generated/catalog.sqlite`, `knowledge/brand-icons.json`, and `apps/catalog-cli` using the reproducible runner `scripts/demo-engineering-intelligence.ts` (`npx tsx scripts/demo-engineering-intelligence.ts`) and CLI commands (`npm run catalog -- ...`). Simulated change events in Demonstration F are explicitly labeled as simulated.

## Reproducing all demonstrations

```bash
npm run build:packages
npm run build:catalog
npm run build --workspace=@toolchain-run/catalog-cli
npx tsx scripts/demo-engineering-intelligence.ts
```

---

## Demonstration A: Resource identity, disambiguation, and Context.dev brand provenance

**Commands verified:** `npx tsx scripts/demo-engineering-intelligence.ts` (section `demoA`) and `npm run catalog -- resolve <query>`.

### Observed live outputs

1. **Alias resolution (`"Postgres"`):** resolved to canonical ID `tech:postgresql` (`match_kind: "exact_name_or_alias"`), official site `https://www.postgresql.org`, repository `https://github.com/postgres/postgres`, docs `https://www.postgresql.org/docs/current/`, maintainer `PostgreSQL Global Development Group`, and verified Context.dev icon `https://media.brand.dev/d6509430-1bff-42ba-85f3-9d3cf1c673b2.png` (`request_id: 5bde23ef-a635-4737-9d2f-4caaae92278d`, `144x144`, anomaly flagged for upstream address metadata).
2. **Legacy redirect resolution (`npm run catalog -- resolve lib-postgresql`):** resolved via `knowledge/redirects.json` to `canonical_id: "tech:postgresql"`, `redirected_from: "lib-postgresql"`, `match_kind: "redirect_alias"`, `confidence: "high"`.
3. **External package ID resolution (`"pkg:npm/next"`):** resolved to `tech:nextjs` (`match_kind: "external_id"`) with Context.dev icon (`request_id: ce3f3e4f-65f6-460b-af03-63dd57dcb5ca`) and explicit anomaly `brand_title_differs_from_resource_name: observed "Vercel" for "Next.js"`.
4. **Ambiguous multi-product domain refusal (`npm run catalog -- resolve tanstack.com`):** returned `status: "ambiguous"` with reason `"Domain \"tanstack.com\" hosts multiple distinct products; refusing to merge."` and both candidates: `tech:tanstack-query` and `tech:tanstack-router`.
5. **Catalog-wide collision & brand coverage audit (107 records):**
   - Verified icons: **91 / 107 (85.0%)**; full Context.dev `request_id` provenance: **46**; upstream anomalies flagged: **5** (`tech:postgresql`, `tech:nextjs`, `tech:better-auth`, `tech:turborepo`, `tech:pydantic-ai`).
   - Identity collisions: **0** name/alias collisions; **4** safe multi-product shared domains (`docs.astral.sh`, `opentelemetry.io`, `playwright.dev`, `tanstack.com`).
   - Link audit: **0** invalid URL errors; **16** duplicate-canonical-URL warnings (repo-only records repeating repo URL in `official_site`).

---

## Demonstration B: Deep resource profiles across 4 specialized kinds

**Observed live outputs from `demoB` (`generated/catalog.sqlite`):**

| Canonical ID       | Kind              | Category / Subcategory                         | Latest stable | Specialized `spec` fields populated                                                                                                                                 |
| :----------------- | :---------------- | :--------------------------------------------- | :------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `tech:typescript`  | `language`        | `foundations/languages`                        | `7.0.2`       | `paradigms`, `typing_discipline`, `memory_model`, `execution_modes`, `standard_body`, `package_ecosystems`, `interop_targets`, `edition_or_spec`                    |
| `tech:nextjs`      | `framework`       | `application-engineering/fullstack-frameworks` | `16.4.6`      | `domain`, `primary_languages`, `rendering_or_execution_model`, `install_command`, `routing_model`, `deployment_targets`, `built_in_capabilities`                    |
| `tech:drizzle-orm` | `library`         | `data-systems/orms-query-builders`             | `0.45.4`      | `package_ecosystem`, `package_name`, `install_command`, `module_formats`, `runtime_requirements`, `tree_shakeable`, `typescript_types`, `zero_dependencies`         |
| `tech:postgresql`  | `database_engine` | `data-systems/relational-databases`            | `19.x`        | `data_model`, `query_languages`, `acid_support`, `deployment_modes`, `indexing_engines`, `replication_modes`, `wire_protocol`, `extension_ecosystem`, `backup_pitr` |

Every record shares the validated v2.0.0 base envelope (`maintainer`, `license`, `versions`, `fit`, `relationships`, `security`, `evidence[]`, `unknowns[]`, 9 H2 sections) while validating strictly different `spec` contracts under `knowledge/schemas/kinds/*.schema.json`.

---

## Demonstration C: Version-aware compatibility graph

**Observed live outputs from `demoC` on `tech:nextjs`:**

1. **Installed-version audit (`checkVersionStatus(nextjs, "15.1.0")`):**
   - `latest_stable: "16.4.6"`, `installed_major: "15"`, `installed_status: "maintenance"`, `upgrade_recommended: true`, `migration_url: "https://nextjs.org/docs/app/guides/upgrading/version-16"`, attached `version_snapshot` (`knowledge/versions/tech-nextjs/15.md`).
2. **2-hop compatibility traversal (`traverseCompatibilityGraph(records, "tech:nextjs", { maxDepth: 2 })`):**
   - Returned **94** typed edges with direction, `source_version_range`, `target_version_range`, `conditions`, `status`, and `evidence_ids`.
   - Example verified direct edges: `tech:nextjs (>=14) --[works_with]--> tech:drizzle-orm (>=0.30)` (`ev-002`) and `tech:nextjs (>=14) --[works_with]--> tech:vitest (>=2)` (`ev-002`).
3. **Shortest typed dependency path (`findDependencyPath(records, "tech:nextjs", "tech:supabase")`):**
   - Hop 1: `tech:nextjs --[works_with]--> tech:drizzle-orm`
   - Hop 2: `tech:drizzle-orm --[works_with]--> tech:supabase`

---

## Demonstration D: Engineering decision and stack conflict detection

**Observed live outputs from `demoD` and `npm run catalog -- conflicts`:**

1. **Side-by-side factual database comparison (`compareResources` on `tech:postgresql`, `tech:sqlite`, `tech:clickhouse`):**
   - Surfaces `data_model`, `acid_support`, `license.spdx`, `latest_stable`, `use_when`, and `avoid_when` without awarding a universal winner.
   - Explains why `tech:postgresql` fits multi-tenant ACID SaaS, while `tech:sqlite` targets embedded local-first apps and `tech:clickhouse` targets columnar OLAP analytics.
2. **Constraint-filtered project blueprint (`prepareProjectBlueprint` for multi-tenant TypeScript B2B SaaS with `constraints: ["open-source-only"]`):**
   - Evaluates 9 architecture layers (`frontend_fullstack`, `routing_state_ui`, `backend_api`, `database_storage`, `orm_data_access`, `auth_identity`, `payments_billing`, `testing_quality`, `infrastructure_ops`), surfacing `why_matched[]`, `tradeoffs[]`, `evidence_references[]`, and `unresolved_decisions[]`.
3. **Stack conflict audit (`npm run catalog -- conflicts tech:nextjs tech:drizzle-orm tech:prisma tech:postgresql`):**
   - Detected `conflict_count: 1`: warning `duplicate_subcategory_capability` flagging `["tech:drizzle-orm", "tech:prisma"]` in `orms-query-builders` (`"confirm whether dual adoption is intentional"`).

---

## Demonstration E: MCP server and Agent Skill matching

**Observed live outputs from `demoE` (matched against the TypeScript SaaS blueprint request):**

- **Matched MCP servers (4):** `mcp:upstash-context7` (`read_only: true`, `network: allowlisted_api`), `mcp:microsoft-playwright` (`read_only: false`, `filesystem: workspace_write`, `network: arbitrary_outbound`), `mcp:oraios-serena` (`read_only: false`, `filesystem: workspace_write`, `network: none`), `mcp:github-mcp-server` (`read_only: false`, `external_mutations: true`).
- **Matched Agent Skills (3):** `skill:samber-caveman`, `skill:samber-ponytail`, `skill:toolchain-catalog-research` (all `agentskills.io`, `has_executable_scripts: false`).
- Each match carries `why_matched[]`, `permissions_required[]`, `security_notes`, and triggers the mandatory unresolved decision reminder to review token scopes and blast radius before enabling write-capable MCP servers.

---

## Demonstration F: Simulated change impact propagation

**Note:** Both events below are **explicitly simulated** to verify propagation logic (`analyzeChangeImpact` / `npm run catalog -- impact`).

1. **Simulated Next.js major upgrade (`tech:nextjs`, `15.5.0 -> 16.4.6`):**
   - Affected resources within 2 hops: **35**.
   - Affected curated stack recipes: **8** (`analytics-and-search-data-stack`, `ci-quality-and-supply-chain-gate`, `local-first-developer-toolkit`, `modern-edge-and-api-stack`, `multi-tenant-saas-blueprint`, `python-ai-agent-backend`, `self-hosted-infra-and-observability`, `typescript-postgres-web-stack`).
   - Affected simulated local project choices: `web-app-tech:nextjs` (`customer-portal`).
2. **Simulated PostgreSQL security advisory (`tech:postgresql`, `SIMULATED-ADVISORY-2026-0001`):**
   - Affected resources within 2 hops: **36** (including hop-1 high-risk dependents `tech:drizzle-orm`, `tech:supabase`, `tech:fastapi`, `tech:docker`).
   - Connected compatibility edges flagged for audit: **76**.
   - Affected stack recipes: **8**; affected engineering problem playbooks: **6** (`auth-session-security`, `multi-tenant-rls`, `rag-hybrid-retrieval`, `serverless-postgres-pooling`, `stripe-webhook-idempotency`, `zero-downtime-migrations`); affected simulated local choice: `billing-api-tech:postgresql`.

---

## Demonstration G: Token-efficient progressive agent retrieval

**Measured live payload sizes from `demoG` (`generated/catalog.sqlite` vs `generated/catalog.json`):**

| Step                           | Query                                                                                   | Measured size (bytes) | Approx. tokens (~4 chars/token) |
| :----------------------------- | :-------------------------------------------------------------------------------------- | :-------------------: | :-----------------------------: |
| Baseline (naive dump)          | Full `generated/catalog.json` (107 records)                                             |       1,682,888       |             420,722             |
| Layer 0                        | `list_taxonomy` summary                                                                 |          444          |               111               |
| Layer 1                        | `search_resources(query="relational ACID postgres", kind=["database_engine"], limit=3)` |          720          |               180               |
| Layer 2                        | `get_resource("tech:postgresql", detail="summary")`                                     |         1,389         |               347               |
| Layer 3                        | `get_resource("tech:postgresql", detail="section", section="security-and-trust")`       |          231          |               58                |
| **Total progressive workflow** | **L0 + L1 + L2 + L3**                                                                   |       **2,784**       |             **696**             |

- **Measured payload reduction:** **99.83%** while preserving canonical ID, verified latest version (`19.x`), SPDX license (`PostgreSQL`), security posture, evidence references, and explicit unknowns.

---

## Demonstration H: Human exploration workflow

**Verified navigation graph from `demoH` starting at `/resources/tech%3Apostgresql` (`apps/catalog-web/src/pages/DetailPage.tsx`):**

1. **Identity & brand:** renders `PostgreSQL` (`tech:postgresql`) with verified Context.dev icon (`postgresql.org`), maintainer (`PostgreSQL Global Development Group`), SPDX license, and `DetailVersionSection.tsx` installed-version checker (`19.x`, `18.x`, `17.x`).
2. **Compatibility & dependencies:** surfaces **14** direct outgoing and incoming verified edges (`tech:drizzle-orm`, `tech:supabase`, `tech:clickhouse`, `tech:docker`, `tech:fastapi`, `tech:valkey`, etc.) with version ranges and evidence IDs, each clickable to navigate directly to the connected resource.
3. **Documentation, security & evidence:** `DetailSidebar.tsx` links to official site, docs, repository, release notes, and security advisories; main pane renders `## Security and trust` and the primary-source evidence table (3 Tier-1 entries + explicit unknowns).
4. **Related stacks & problem playbooks:** cross-links to **5** direct reference stacks (`analytics-and-search-data-stack`, `modern-edge-and-api-stack`, `multi-tenant-saas-blueprint`, `python-ai-agent-backend`, `typescript-postgres-web-stack`) and **5** operational playbooks (`multi-tenant-rls`, `rag-hybrid-retrieval`, `serverless-postgres-pooling`, `stripe-webhook-idempotency`, `zero-downtime-migrations`).
