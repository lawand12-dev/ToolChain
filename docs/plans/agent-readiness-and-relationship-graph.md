# Plan: Agent Readiness, Typed Relationship Graph & GTM Tool Ecosystem (Schema v2.1)

Date: 2026-12-16
Status: active
Owner: @lawand12-dev

## Goal

Evolve ToolChain from an engineering-only dependency catalog into the definitive **agent-native tool evaluation, firewall, and relationship graph** covering both full engineering stacks and product/workspace/GTM tools (such as Notion, Linear, HubSpot, PostHog, Attio, Stripe, Resend, and their direct competitors).

For any tool in ToolChain, both **human decision-makers** (founders, CTOs, engineering managers, product leads) and **AI coding agents** should be able to answer in one deterministic, low-token query:

1. **Does this fit our human team, stage, and workflow?** (Team size sweet spot, target roles, learning curve, setup time, admin overhead, and clear _"Choose Linear over Jira when..."_ switch rules.)
2. **Can my AI agents safely connect to and automate this tool?** (Official MCP, CLI, API, OAuth scopes, sandboxing, idempotency, rate limits, human-only gaps.)
3. **Is it safe, current, and compliant for our policies?** (Pinned version, EOL status, SPDX license, CVEs, license-drift history, AI training opt-out, data residency.)
4. **Who are its real competitors, and how hard is switching?** (Symmetric `alternative_to` clusters with explicit switch conditions, migration effort, importers, and `never_use_for` traps.)
5. **How does it connect to the rest of our stack?** (Typed compatibility edges, MCP/CLI/Skill links, breaking upgrade deltas, and production failure playbooks.)

## Scope

- **In scope:**
  - Fixing 4 live MCP server/catalog issues discovered during end-to-end testing on `tech:nextjs`.
  - Designing and shipping Schema v2.1 optional additive fields (`agent_access`, strict `target_ecosystems` boundary, extended `lock_in` portability, pricing/compliance traps, license history).
  - Upgrading the `relationships` graph mechanism (new agent-connectivity edge types, `belongs_to_ecosystem` language-stack edges, build-time symmetric `alternative_to` derivation, prioritized/bounded `get_compatibility` output).
  - Expanding `knowledge/taxonomy/categories.yaml` with missing engineering subcategories (CLI/TUI, validation/serialization, async runtimes) AND a 10th top-level category (`product-gtm-operations`) for workspace, CRM, analytics, email/lifecycle, support, billing, and design tools.
  - Shipping ecosystem-scoped queries (`ecosystem: "rust" | "javascript-typescript" | "python" | "go" | ...`) and a one-shot decision summary (`evaluate_tool` or enriched `get_resource` profile).
- **Out of scope:**
  - Adding arbitrary numeric quality scores or universal "winner" rankings (strictly prohibited by ToolChain principles).
  - Adding an LLM into the query path (must remain 100% deterministic SQLite + FTS5).
  - Publishing npm packages or registering in the official MCP Registry (deferred until all milestones pass).

## Research Findings: Blind Spots Included in This Plan

Research into 2025/2026 AI agent-readiness standards, developer portals, MCP registry reliability (`mcpcanary.com` Q4 2026, Port 2025, Stack Overflow 2025), OWASP MCP03:2025, enterprise procurement checklists, and SaaS/GTM evaluation matrices identified 21 high-impact decision factors that most directories omit:

1. **Mutation Safety (`sandbox_mode`, `dry_run`, `idempotency_keys`):** Agents retry on network timeouts and loop during testing. Tools without isolated sandboxes, dry-run modes, or `Idempotency-Key` headers risk duplicate charges, duplicate CRM records, or corrupted workspaces.
2. **Auth Granularity (`oauth2_pkce`, `granular_scopes`):** Whether an agent can be granted least-privilege scopes (for example `read:pages` without `delete:workspace`) versus requiring a coarse admin API key.
3. **Machine-Readable API Contracts (`openapi_spec_url`, `structured_errors`):** Whether the tool ships strict OpenAPI/GraphQL schemas and actionable machine-readable error codes rather than vague 500s that trigger agent hallucination loops.
4. **Agent Concurrency & Rate Limits (`rate_limit_headers`, `rate_limit_notes`):** Many workspace SaaS tools (such as Notion's 3 req/sec limit) throttle parallel agent workloads; documenting rate-limit posture and `Retry-After` support prevents silent workflow failures.
5. **Local-Dev & CI Parity (`local_dev_parity`):** Whether developers and agents can run a local emulator/container offline in CI versus being forced into paid cloud sandboxes.
6. **AI Data-Training & Sovereignty (`ai_training_opt_out`, `data_residency`, `byok_supported`):** Whether customer/workspace data is excluded from model training by default, whether regional data residency (EU/US) is available, and whether BYOK encryption exists.
7. **Pricing Traps & License-Drift History (`pricing_traps`, `license_history`):** Explicit flags for SSO Tax (SAML gated behind enterprise plans), Seat-Tier Cliffs (forcing all seats onto higher tiers), Usage-Spike/Egress traps, and Commercial Open Source (COSS) license shifts (such as Apache-2.0 to SSPL/BSL/AGPL in Redis, MongoDB, Elasticsearch, or Terraform).
8. **Runtime Target & Native Addon Compatibility (`runtime_targets`, `requires_native_build`):** Even inside one language ecosystem (such as JavaScript/TypeScript), agents routinely install Node-only (`fs`/`net`) or native `node-gyp`/C++ packages (`sharp`, `better-sqlite3`, `bcrypt`) into Cloudflare Workers, Vercel Edge, Wasm, or Alpine/musl containers where they fail at build or runtime.
9. **Supply-Chain & Bus-Factor Signals (`install_scripts_required`, `maintainer_bus_factor`, `ownership_transfer_flag`):** Factual, non-subjective risk flags for npm `postinstall` / `build.rs` execution vectors (AI-targeted supply-chain poisoning), single-maintainer risk, and sudden repo ownership transfers.
10. **Project-Local Policy-as-Code (`.toolchain.json`):** Git-versioned team allowlists, blocklists, ecosystem/runtime locks, license rules, and recorded architectural decisions (`decisions[]`) so agents cannot violate org standards or undo earlier choices after context compaction (context rot).
11. **Pairwise Stack Conflict Auditing (`check_stack_conflicts`):** Auditing 5 tools individually can return 5 `PASS` verdicts while missing conflicts _between_ them (such as `Prisma` on Edge without a driver adapter, `Next.js` + `Vite`, or mismatched React major peer constraints).
12. **Hard CI Enforcement (Confirmed by `ROADMAP.md` Wave E):** ToolChain's own `trap-eval-real-2026-12-13.md` showed agents still obeyed prompt-mandated EOL versions (`Apollo 4.x`, `Pydantic 1.x`) despite MCP tool warnings, proving advice alone is insufficient without hard CI/hook enforcement backed by `.toolchain.json`.
13. **Human & Organizational Decision Ergonomics (`human_fit`, `admin_overhead`, `migration_effort`):** Humans deciding between tools like **Linear vs Jira** or **Notion vs Obsidian** do not only evaluate APIs; they fail when a tool mismatches team size, requires a dedicated admin (Jira sprawl), locks non-technical stakeholders out, or lacks an official importer when migrating off an incumbent.
14. **MCP Undeclared Auth & Live Health Decay (`auth_required`, `health_status`, `verification_method`):** Q4 2026 inspection of 30,516 official MCP registry remote endpoints found 10.9% broken, 40% of 6-month-old entries broken, and 78% of auth-gated servers failing to declare they require a key. Handshake success does not prove a real tool call works.
15. **MCP Rug-Pull & OWASP MCP03:2025 Tool-Poisoning Defense (`approved_definition_hash`, `destructive_tools_present`):** Attackers mutate approved MCP tool descriptions or schemas after initial vetting. Pinning a SHA-256 hash over normalized tool names, descriptions, and input/output schemas in `.toolchain.json` and failing closed on drift blocks rug-pulls deterministically.
16. **Enterprise Procurement & Regulatory Blockers (`compliance_posture`):** Verifiable, trust-center-sourced status for `SOC 2 Type II`, `ISO 27001`, `HIPAA BAA`, `PCI DSS`, `GDPR DPA`, public pen-test reports, SSO/MFA availability, and breach-notification SLA.
17. **Self-Service Exit Without Support Gate (`self_service_export_without_support`):** Whether a team can export all records and relationships via API/CSV/JSON on their own without contacting vendor support or paying reactivation fees.
18. **Self-Hosting Operational Burden & SaaS SLAs (`self_host_complexity`, `min_ops_dependencies`, `uptime_sla_percent`, `status_page_url`):** Distinguishes single-binary self-hosting (`SQLite`, `PocketBase`) from multi-service clusters (`PostHog` needing ClickHouse + Kafka + Redis + Postgres) and exposes uptime SLA tiers for managed SaaS.
19. **Commercial Growth Predictability (`billing_metric`, `scale_cost_warning`):** Sticker price hides 2x and 5x scale cliffs (per-contact marketing jumps, per-seat colleague taxes, storage/API overages, mandatory plan upgrades).
20. **Emerging Agent Discovery Standards (`A2A Agent Cards`, `SEP-2127 /.well-known/ai-catalog.json`):** Keep autonomous A2A agents distinct from MCP servers and Agent Skills (`SKILL.md`), and publish `/.well-known/ai-catalog.json` + `/server-card` alongside `server.json`.
21. **Radical Provenance & Anti-Bias Correction Loop:** Only 3% of engineers fully trust internal portal metadata (Port 2025), and 46% distrust AI-tool accuracy (Stack Overflow 2025). Every assertion must carry `verification_method` (`static_only`, `handshake_only`, `live_tool_call`, `official_doc`), `observed_at`, zero sponsorship, and a fast error-correction loop.

## Milestones

| Milestone                                                        | Status  | Target     | Notes                                                                                                                                   |
| ---------------------------------------------------------------- | ------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| M0: Fix live MCP bugs caught in testing                          | done    | 2026-12-20 | Fix `get_version_delta` direction, `never_use_for` query filtering, OSV advisory hydration, and `get_compatibility` edge ranking        |
| M1: RFC & Schema v2.1 (`agent_access` + SaaS/GTM fields)         | pending | 2026-12-27 | Additive, backward-compatible JSON Schema update + Ajv validators + TypeScript types                                                    |
| M2: Typed & Symmetric Relationship Graph Engine                  | pending | 2027-01-05 | Add `controlled_by_mcp`, `automated_by_cli`, `documented_by_skill`, symmetric `alternative_to`, and prioritized query output            |
| M3: `product-gtm-operations` Taxonomy & Seed Cluster             | pending | 2027-01-15 | Add 10th category + 8 subcategories; author flagship workspace & GTM clusters with competitors and MCP links                            |
| M4: One-Shot Tool Evaluation, `.toolchain.json` Policy & CI Gate | pending | 2027-01-22 | Add/enrich decision tool, `.toolchain.json` policy-as-code, pairwise stack conflict audit, retrieval evals, and token budget benchmarks |

## Tasks

### Phase 0 — Fix Live MCP Bugs & Data Gaps (Immediate)

- [x] Fix `get_version_delta` direction calculation when `tracked_majors` is ordered newest-first (`from: "14.2.0"` to `"16"` currently reports `"direction": "downgrade"` instead of `"upgrade"`). Add regression unit tests in `packages/catalog-core`.
- [x] Fix `never_use_for` query filtering so passing `query` / `category` / `subcategory` scopes results to matching domains instead of returning unrelated alphabetical deprecated records. Add regression tests.
- [x] Verify and wire live OSV advisory data (`npm run build:firewall-db` / SQLite join) so `max_cvss` and `advisories` populate accurately instead of returning `null` on active npm/PyPI/Cargo packages.
- [x] Bound and prioritize `get_compatibility` output: return grouped sections (`controlled_by_mcp`, `alternative_to`, `requires`, `incompatible_with`, then top `works_with`) with a strict default limit so high-degree nodes like `tech:nextjs` or `tech:postgresql` stay under ~500 tokens.
- [x] Audit minor version drift where evidence cites a newer patch than `latest_stable` (such as `tech:nextjs` `ev-005` citing `16.5.1` while `latest_stable` is `16.4.6`).

### Phase 1 — Schema v2.1: `agent_access` & Real-World Decision Fields

- [ ] Draft RFC `docs/rfcs/0003-agent-access-and-ecosystem-graph.md` documenting all additive Schema v2.1 fields.
- [ ] Add optional `agent_access` block to `knowledge/schemas/resource.base.schema.json`:
  - `mcp_server_id` (`string | null`), `mcp_official` (`boolean | null`), `mcp_transports` (`["stdio", "streamable_http", "sse"]`)
  - `cli_command` (`string | null`), `cli_json_output` (`boolean | null`)
  - `api_style` (`"rest" | "graphql" | "rpc" | "sdk_only" | "none" | "unknown"`), `openapi_spec_url` (`httpsUrl | null`), `structured_errors` (`boolean | null`)
  - `auth_methods` (`["oauth2_pkce", "api_key", "pat", "service_account", "none"]`), `granular_scopes` (`boolean | null`)
  - `agent_capabilities` (`["read", "write", "search", "webhook_trigger", "admin"]`)
  - `webhooks` (`boolean | null`), `sandbox_mode` (`boolean | null`), `dry_run_supported` (`boolean | null`), `idempotency_keys` (`boolean | null`)
  - `rate_limit_headers` (`boolean | null`), `rate_limit_notes` (`string | null`)
  - `llms_txt_url` (`httpsUrl | null`), `skill_ids` (`string[]`)
  - `human_only_gaps` (`string[]`)
- [ ] Extend `lock_in` and `pricing` in `resource.base.schema.json`:
  - `lock_in.export_formats` (`string[]`), `lock_in.bulk_export_api` (`boolean | null`), `lock_in.self_service_export_without_support` (`boolean | null`), `lock_in.self_hostable` (`boolean | null`), `lock_in.self_host_complexity` (`"single_binary" | "docker_compose" | "kubernetes_cluster" | "not_applicable" | "unknown"`), `lock_in.min_ops_dependencies` (`string[]`), `lock_in.local_dev_parity` (`"full" | "partial" | "cloud_only" | "unknown"`)
  - `pricing.billing_metric` (`"per_seat" | "per_active_user" | "per_record" | "per_gb" | "per_api_call" | "flat" | "free" | "unknown"`), `pricing.pricing_traps` (`["sso_tax", "seat_tier_cliff", "usage_spike_risk", "egress_fees", "api_gated_by_tier"]`), `pricing.scale_cost_warning` (`string | null`)
  - `license.license_history` (`array` of `{ date, from_spdx, to_spdx, note, evidence_id }`)
- [ ] Extend `security` and `operations` for SaaS/enterprise, MCP rug-pull, and supply-chain evaluation:
  - `compliance_certifications`: sourced array (`"soc2_type2"`, `"iso27001"`, `"hipaa_baa"`, `"pci_dss"`, `"gdpr_dpa"`) + `trust_center_url` + `pen_test_public` (`boolean | null`) + `sso_enterprise_gated` (`boolean | null`) + `breach_notification_sla` (`string | null`)
  - `uptime_sla_percent` (`number | null`), `status_page_url` (`httpsUrl | null`)
  - `ai_training_opt_out` (`"default_off" | "opt_out_available" | "enterprise_only" | "trains_by_default" | "unknown"`)
  - `data_residency_regions` (`string[]`), `byok_supported` (`boolean | null`)
  - `install_scripts_required` (`boolean | null` — flags npm `postinstall` / native build scripts), `requires_native_build` (`boolean | null`), `maintainer_bus_factor` (`"single_maintainer" | "small_team" | "foundation_or_org" | "unknown"`), `ownership_transfer_flag` (`boolean | null`)
- [ ] Extend `mcp_server` kind schema (`knowledge/schemas/kinds/mcp_server.schema.json`) for live reliability and OWASP MCP03:2025 defense:
  - `auth_required` (`boolean | null`), `auth_env_vars` (`string[]`), `destructive_tools_present` (`boolean | null`)
  - `health_status` (`"healthy" | "degraded" | "broken" | "auth_gated_untested" | "unknown"`), `last_health_check_at` (ISO date), `verification_method` (`"static_only" | "handshake_only" | "live_tool_call"`)
  - `approved_definition_hash` (SHA-256 over normalized tool names, descriptions, and JSON schemas) to detect post-approval rug-pulls in `vet_mcp` and `audit_mcp_configs`
- [ ] Plan future entity & discovery support for **A2A Agent Cards** (`a2a_agent` kind or `agent_card_url`) and **SEP-2127** (`/.well-known/ai-catalog.json` + `/server-card`) without conflating agents, MCP servers, and Agent Skills.
- [ ] Add `runtime_targets` controlled array enum (`"node"`, `"bun"`, `"deno"`, `"cloudflare-workers"`, `"vercel-edge"`, `"browser"`, `"wasm"`, `"aws-lambda"`, `"native-binary"`, `"jvm"`, `"cpython"`, `"cloud-saas"`) so Edge/Serverless/Wasm incompatibilities are caught deterministically.
- [ ] Add optional `human_fit` block for human buyers, founders, CTOs, and engineering managers choosing between products (such as Linear vs Jira, Notion vs Coda, HubSpot vs Attio):
  - `team_sizes`: `["solo", "startup_2_20", "growth_20_200", "enterprise_200_plus"]`
  - `target_roles`: `["engineers", "product_managers", "designers", "gtm_sales", "non_technical_ops"]`
  - `learning_curve`: `"low" | "medium" | "high" | "unknown"`
  - `setup_time`: `"minutes" | "hours" | "days_to_weeks" | "unknown"`
  - `workflow_style`: `"opinionated" | "balanced" | "highly_configurable" | "unknown"` (for example Linear's fast opinionated flow vs Jira's enterprise configurability)
  - `admin_overhead`: `"none" | "part_time" | "dedicated_admin" | "unknown"`
  - `migration_notes`: official importer availability and switching effort (`"trivial" | "moderate" | "high"`)
- [ ] Update `packages/catalog-schema` types, validators, and SQLite build/index columns to persist and filter on `agent_access` (for example `has_official_mcp=true`, `supports_write=true`, `self_hostable=true`).

### Phase 2 — Upgraded Typed, Symmetric & Ecosystem-Scoped Relationship Graph

- [ ] Add strict ecosystem boundary fields to `knowledge/schemas/resource.base.schema.json` (separating _what language a tool is written in_ from _which ecosystem it serves_):
  - `target_ecosystems`: controlled array enum (`"javascript-typescript"`, `"rust"`, `"python"`, `"go"`, `"jvm"`, `"dotnet"`, `"swift"`, `"kotlin"`, `"dart-flutter"`, `"php"`, `"ruby"`, `"c-cpp"`, `"polyglot"`). Example: `uv` is written in Rust (`languages: ["Rust"]`) but serves Python (`target_ecosystems: ["python"]`); `npm` serves only `["javascript-typescript"]` and is hard-blocked from Rust stack suggestions; `postgresql` and `docker` serve `["polyglot"]`.
  - `manifest_file`: `"package.json" | "Cargo.toml" | "pyproject.toml" | "go.mod" | "pom.xml" | "pubspec.yaml" | "Gemfile" | "composer.json" | "none"`.
- [ ] Expand `relationships[].relation` enum in `resource.base.schema.json`:
  - Keep: `requires`, `works_with`, `integrates_with`, `alternative_to`, `supersedes`, `incompatible_with`
  - Add: `controlled_by_mcp`, `automated_by_cli`, `documented_by_skill`, `migrates_from`, `belongs_to_ecosystem`
- [ ] Add hard ecosystem enforcement in `search_resources`, `select_stack`, `check_dependencies`, and `prepare_project_blueprint` (plus a dedicated `get_ecosystem` query):
  - Filtering by `ecosystem: "rust"` returns only `rust` + `polyglot` tools grouped by layer (web frameworks, async runtimes, ORMs/SQL, serialization, CLI/TUI, package manager `cargo`, linters) and never leaks JS/Python tools like `npm` or `pytest`.
- [ ] Update `scripts/build-sqlite.mjs` and `scripts/build-catalog.ts` to auto-materialize symmetric reverse edges for `alternative_to` and `incompatible_with` (so authoring `A alternative_to B` with switch conditions automatically surfaces on both `A` and `B` without duplicate hand-editing) and index `target_ecosystems` in SQLite.
- [ ] Add referential integrity validation in `scripts/validate-references.ts` ensuring every `controlled_by_mcp` target is a valid `mcp:*` record, every `agent_access.mcp_server_id` mirrors a `controlled_by_mcp` edge, and `target_ecosystems` matches `external_ids` (`crates_crate` implies `rust`, `npm_package` implies `javascript-typescript`, `pypi_package` implies `python`).
- [ ] Add `evaluate_tool` (or extend `get_resource` with `detail: "decision"`) and a human-readable CLI/Markdown decision brief (`catalog compare tech:linear tech:jira --format human`):
  - For **agents:** compact JSON dossier with core facts, `agent_access`, `target_ecosystems`, linked MCP/CLI/Skills, competitors, `avoid_when`, and playbooks.
  - For **humans:** clean executive/team brief contrasting team-size fit, admin overhead, learning curve, pricing traps (`sso_tax`, `seat_tier_cliff`), bidirectional _"Choose A over B when... / Choose B over A when..."_ switch rules, official importers, and explicit unknowns.

### Phase 3 — Taxonomy Upgrade (9 -> 12 Top-Level Categories + 10 Engineering Subcategories)

- [ ] Add 10 missing engineering subcategories inside the existing 9 categories in `knowledge/taxonomy/categories.yaml` (closing Rust, Go, Python, infra, and API blind spots):
  - Under `application-engineering`: `cli-tui-frameworks` (Clap, Ratatui, Bubble Tea, Cobra, Commander, Ink), `validation-serialization` (Serde, Zod, Pydantic, Valibot, Protobuf), `async-concurrency` (Tokio, Rayon, Asyncio), `media-document-apis` (Mux, Cloudinary, Typst, Sharp, React-PDF), `maps-geospatial` (Mapbox, MapLibre, PostGIS), `i18n-localization` (i18next, Paraglide, Tolgee, Crowdin).
  - Under `data-systems`: `object-file-storage` (Cloudflare R2, AWS S3, MinIO, Tigris, UploadThing), `background-jobs-queues` (Trigger.dev, Inngest, BullMQ, Celery, River, Sidekiq).
  - Under `infrastructure-ops`: `dns-domains-email-infra` (Cloudflare DNS, Route53, SES, Porkbun), `internal-tools-admin` (Retool, Appsmith, Refine, Directus).
  - Audit and backfill core ecosystem libraries per major language (Rust, Go, Python, TypeScript/JS, Java/JVM) so `get_ecosystem("rust")` returns complete coverage across package manager, web, async, DB/ORM, serialization, CLI/TUI, testing, and linting.
- [ ] Add 3 new top-level categories (17 subcategories) to `knowledge/taxonomy/categories.yaml` and `resource.base.schema.json` covering the full startup and company stack:
  - **10. `product-collaboration`** (6 subcategories): `issue-project-tracking` (Linear, Jira, Plane, Shortcut, GitHub Projects), `docs-knowledge-workspaces` (Notion, Obsidian, Coda, Affine, Outline, Confluence), `design-prototyping-media` (Figma, Penpot, Framer, Excalidraw, Rive, Loom), `team-communication-async` (Slack, Discord, Mattermost, Zulip), `product-analytics-feedback` (PostHog, Amplitude, Mixpanel, Statsig, Canny), `workflow-automation-nocode` (n8n, Zapier, Make, Windmill, Pipedream).
  - **11. `growth-gtm-support`** (6 subcategories): `crm-revenue-ops` (HubSpot, Attio, Twenty, Salesforce, Pipedrive, Clay), `email-messaging-notifications` (Resend, Postmark, Loops, Customer.io, Brevo, Knock, Twilio), `customer-support-helpdesk` (Intercom, Plain, Zendesk, Crisp, Chatwoot), `web-analytics-seo` (Plausible, Umami, Fathom, Ahrefs, Cloudflare Analytics), `forms-surveys-scheduling` (Cal.com, Calendly, Tally, Typeform, Formbricks), `links-attribution-cdp` (Dub.co, Segment, RudderStack, Rewardful).
  - **12. `commerce-finance-compliance`** (5 subcategories): `payments-billing-mor` (Stripe, Polar, Paddle, Lemon Squeezy, Lago, Adyen), `compliance-grc-trust` (Vanta, Drata, Secureframe, Sprinto, OneTrust), `fraud-kyc-bot-protection` (Cloudflare Turnstile, Arcjet, Persona, Fingerprint, Stripe Identity), `accounting-treasury-equity` (Mercury, Ramp, Puzzle, Carta, Pulley, Xero), `esignature-legal-ops` (Documenso, DocuSign, PandaDoc).
- [ ] Author and verify the first flagship connected cluster (`Notion` + `Obsidian` + `Linear` + `Jira` + `Coda` + `Affine` + their official/community MCP servers) against the 10-pillar Elite v2.1 standard in `docs/system/operations/source-trust-and-data-rules.md`.
- [ ] Backfill `controlled_by_mcp` and `agent_access` links for existing MCP servers already in `knowledge/resources/agent-ecosystem/mcp-servers/` (such as GitHub, Stripe, HubSpot, Figma, Intercom, Miro, Airtable, Vercel, Supabase).
- [ ] Close the existing `ROADMAP.md` graph-density gap (`relationships_lt_3: 2245`, `no_relationships: 498`) by backfilling `belongs_to_ecosystem`, `controlled_by_mcp`, and symmetric `alternative_to` edges via staging draft lanes.

### Phase 0.5 — Source Trustworthiness & Elite Completeness Rules (Enforceable Gate)

- [x] Codify authoritative rules in `docs/system/operations/source-trust-and-data-rules.md` (ST-01 through ST-07, claim-to-source matrix, v2.0 + 10-pillar v2.1 `elite` definitions) and upgrade `docs/system/catalog/record-authoring.md` from v1 to v2.
- [x] Implement deterministic rules engine in `packages/catalog-schema/src/source-trust.ts` + Vitest suite (`source-trust.test.ts`) and CLI gate `scripts/check-source-trust.ts` (`npm run check:trust`, `--diff`, `--strict`).
- [ ] Wire `npm run check:trust -- --diff` into CI pull-request checks so no new or edited record can introduce directories/blogs (`ycombinator.com`, `medium.com`, `g2.com`), registries mislabeled as Tier 1, duplicate evidence padding, or `verified` records lacking a valid Tier 1 source.
- [ ] Run a targeted cleanup pass on existing legacy violations flagged by `npm run check:trust` (re-sourcing `ycombinator.com` startup directory citations to official sites, fixing `verified_without_tier1` records, and reclassifying Tier 1 registry links to `tier2_registry_advisory`), then flip CI to `--strict` and integrate zero-trust-error checks into `packages/catalog-core/src/perfect.ts` (`elite` tier).

### Phase 4 — Team Policy-as-Code (`.toolchain.json`), Pairwise Stack Conflicts & Anti-Context-Rot

- [ ] Define `.toolchain.json` repo policy schema (`ecosystem`, `runtime_target`, `license_policy`, `max_cvss_block`, `require_official_mcp`, `block_ai_training_default`, `allowlist`, `blocklist`, and `decisions[]` locking past stack ADRs against agent context rot).
- [ ] Wire `check_dependencies`, `audit_project_manifest`, `select_stack`, `verify_completion`, and CLI `catalog audit` to auto-read `.toolchain.json` when present in the project root.
- [ ] Add pairwise stack conflict auditing (`check_stack_conflicts` or enhanced `check_compatibility`) checking a full proposed set of tools against each other AND against the declared `runtime_target` (catching Node-only packages on Cloudflare Workers, native addons on edge, or conflicting frameworks).
- [ ] Pair `.toolchain.json` with the existing `toolchain-hook` and CI composite GitHub Action so policy violations (including prompt-mandated EOL versions proven in `trap-eval-real-2026-12-13.md`) fail closed automatically rather than relying on LLM compliance.

### Phase 5 — High-Impact Decision Intelligence & Founder/CTO Upgrades

- [ ] **AI-Coding-Ergonomics Signal (`ai_coding_fit`):** Add structured schema fields capturing how well coding agents actually write code in a framework/language — API stability vs churn, compile-time/type-checker feedback loop, `llms.txt`/MCP docs coverage, and concrete `llm_hallucination_traps[]` (e.g. Next.js Pages vs App Router, Tailwind v3 vs v4, Pydantic v1 vs v2).
- [ ] **Stack Cost & Scale TCO Estimator (`estimate_stack_cost` / `catalog cost`):** Deterministic calculator over `pricing.tiers[]` and `pricing_traps[]` taking `(tools[], seats, mau/traffic)` to forecast monthly cost at Solo/MVP, Seed (10 seats), and Growth (50 seats) and flag which tool hits a pricing cliff (`sso_tax`, `seat_tier_cliff`, `bandwidth_egress_cliff`) first.
- [ ] **Cross-Tool Migration & Exit Planner (`plan_migration` / `catalog migrate`):** Answer _"How do I move from A to B?"_ (e.g. Jira -> Linear, Prisma -> Drizzle, Redis -> Valkey, Supabase -> Neon + Better Auth) using `migrates_from` edges, `lock_in` portability, official importers, incremental vs big-bang risk, and dual-run traps.
- [ ] **One-Command ADR Generator (`generate_adr` / `catalog adr`):** Emit a ready-to-commit `docs/adr/YYYYMMDD-choose-<a>-over-<b>.md` pre-filled with candidates, evidence-backed decision, pricing/lock-in trade-offs, exit triggers, and cited URLs, while writing the locked choice into `.toolchain.json`.
- [ ] **Stage-Aware End-to-End Stack Recipes (`get_stack_recipe`):** Curated full-company blueprints (e.g. _Solo SaaS MVP <$50/mo_, _AI Agent Startup Seed_, _SOC 2 B2B Enterprise_, _Zero-Lock-in Self-Hosted_, _Rust Backend + CLI_) spanning both code and product/GTM/billing tools with verified compatibility and total estimated cost.
- [ ] **MCP Privilege-Ring & Tool-Poisoning Audit (upgraded `vet_mcp`):** Grade every `mcp:*` record by privilege ring (`read_only_local`, `read_only_remote`, `write_workspace`, `write_external_saas`, `shell_or_secrets_exec`), tool-description injection check, publisher match, and least-privilege scopes.
- [ ] **Stack Health & Concentration Report (`catalog health`):** Scan repo manifests + `.toolchain.json` + MCP configs for EOL majors, CVEs, copyleft conflicts, rug-pull/relicense risk, unpinned MCP servers, and single-vendor concentration / lock-in score.
- [ ] **Stack Watchlist / Radar (`catalog watch` on `changes_since`):** Diff a project's `toolchain.lock.json` / `.toolchain.json` against the latest catalog to report only newly relevant changes: major releases, new EOL dates, CVEs, license/pricing changes, or newly launched official MCP servers for tools already in the stack.
- [ ] **Ecosystem Health & Bus-Factor Signals (`ecosystem_health`):** Objective, verifiable longevity metadata (`bus_factor_risk`, foundation/company backing, governance model, release cadence, public survey adoption signals) without synthetic scores.
- [ ] **Shareable `STACK.md` Generator (`catalog export --format markdown|json|adr`):** Export any repo's verified stack as a clean, evidence-cited `STACK.md` table (tool, pinned version, license, tier, official MCP status, exit path) kept synced in Git for onboarding, investors, and coding agents.

## Risks / dependencies

- **Schema bloat vs authoring friction:** Keep all v2.1 fields optional on existing records so all 3,226 existing Markdown files stay valid on day one, then enforce richer completeness checks progressively on flagship and `product-gtm-operations` records.
- **Stale SaaS pricing/rate-limit claims:** Pricing tiers, SSO taxes, and API limits change faster than open-source licenses. Every `pricing_traps` and `agent_access` claim must attach a primary-source `evidence_id` and `observed_at` date, defaulting to `"unknown"` when unverified.
- **Token budget growth:** Adding `agent_access` and competitors must never inflate default MCP responses beyond ~900 tokens; keep slim projections in `search_resources` and progressive detail levels in `get_resource`.

## Verification

- [ ] All Phase 0 MCP bug fixes covered by Vitest regression tests (`npm test`).
- [ ] `npm run validate`, `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly after Schema v2.1 updates.
- [ ] New retrieval and decision evals added to `evals/` testing queries like _"Notion alternative with official MCP, read+write API, and Markdown export"_ and _"Permissive-only cache alternative to Redis"_.
- [ ] `npm run report:tokens` confirms decision queries remain within target token budgets.
- [ ] `docs/plans/ROADMAP.md` and `docs/rfcs/0001-rfc-index.md` updated to link the RFC and completed milestones.

## Outcome

Pending execution.
