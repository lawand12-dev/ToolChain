# RFC 0003: Schema v2.1 — Agent Access, Human Fit, Ecosystem Boundaries & Typed Relationship Graph

Date: 2026-12-16
Status: accepted
Authors: @lawand12-dev
Reviewers: @toolchain-maintainers

## Summary

Extend ToolChain's canonical resource schema (`resource.base.schema.json` and
`kinds/mcp_server.schema.json`) with optional, backward-compatible v2.1 fields
covering agent operability (`agent_access`), AI coding ergonomics
(`ai_coding_fit`), human/org decision fit (`human_fit`), strict language
ecosystem boundaries (`target_ecosystems`, `runtime_targets`, `manifest_file`),
extended pricing/lock-in/compliance/supply-chain metadata, MCP reliability and
OWASP MCP03:2025 rug-pull pinning, 3 new startup/company top-level categories,
and 5 new typed relationship edge kinds.

## Motivation

ToolChain v2.0 covers engineering libraries and frameworks well, but coding
agents and human decision-makers repeatedly hit five structural gaps:

1. **Agent operability is invisible:** Choosing between tools like Notion vs
   Obsidian or Linear vs Jira requires knowing whether an official MCP server,
   JSON CLI, OpenAPI spec, granular OAuth scopes, sandbox mode, or idempotency
   keys exist—and what remains human-only.
2. **Ecosystem boundaries leak:** A tool written in Rust (`uv`) serves Python;
   `npm` serves only JavaScript/TypeScript. Without explicit `target_ecosystems`
   and `runtime_targets`, stack planners can cross language or edge/node
   boundaries.
3. **Human buying criteria are missing:** Founders, CTOs, and engineering
   managers weigh team size sweet spot, admin overhead, learning curve, pricing
   traps (`sso_tax`, `seat_tier_cliff`), compliance certifications, and official
   importers alongside technical APIs.
4. **Graph density and symmetry require manual duplication:** Authoring
   `A alternative_to B` or `A incompatible_with B` should surface on both sides
   at build time, and agent-control links (`controlled_by_mcp`,
   `automated_by_cli`, `documented_by_skill`, `migrates_from`,
   `belongs_to_ecosystem`) need first-class edge types.
5. **MCP safety requires live health and rug-pull hashes:** Static descriptions
   miss undeclared auth, destructive tools, privilege rings, and post-approval
   definition drift (OWASP MCP03:2025).

## Goals

- Keep 100% backward compatibility with all existing `schema_version: "2.0.0"`
  records; all new fields are optional.
- Accept both `schema_version: "2.0.0"` and `"2.1.0"` in `validateResourceV2`.
- Never introduce subjective numeric scores or LLM calls in the query path; all
  new fields are factual, enum-typed, or evidence-cited.
- Persist indexed ecosystem and agent-access capabilities in SQLite so queries
  stay deterministic and sub-millisecond.

## Non-goals

- Breaking any existing v2.0 record or requiring bulk migration on day one.
- Replacing Context7 for live per-symbol API documentation.
- Conflating autonomous A2A agents (`agent_card_url`), MCP servers (`mcp:*`),
  and Agent Skills (`skill:*`).

## Proposal

### 1. Additive Top-Level Fields (`resource.base.schema.json`)

- `schema_version`: `"2.0.0" | "2.1.0"`.
- `primary_category`: adds `product-collaboration`, `growth-gtm-support`, and
  `commerce-finance-compliance` (total 12 categories).
- `target_ecosystems`: controlled enum array separating which ecosystem(s) a
  tool serves from what language it is implemented in.
- `runtime_targets`: controlled enum array (`node`, `bun`, `deno`,
  `cloudflare-workers`, `vercel-edge`, `browser`, `wasm`, `aws-lambda`,
  `native-binary`, `jvm`, `cpython`, `cloud-saas`).
- `manifest_file`: primary dependency manifest (`package.json`, `Cargo.toml`,
  `pyproject.toml`, `go.mod`, `pom.xml`, `pubspec.yaml`, `Gemfile`,
  `composer.json`, `none`).
- `agent_access`: official MCP server link, transports, CLI JSON support, API
  style, OpenAPI URL, auth methods, granular scopes, capabilities, webhooks,
  sandbox/dry-run/idempotency safety, rate-limit posture, `llms_txt_url`,
  `skill_ids`, `human_only_gaps`, and optional `agent_card_url` (A2A).
- `human_fit`: `team_sizes`, `target_roles`, `learning_curve`, `setup_time`,
  `workflow_style`, `admin_overhead`, `migration_effort`, `official_importers`,
  `migration_notes`.
- `ai_coding_fit`: `api_stability`, `type_feedback_loop`, `docs_for_agents`,
  `llm_hallucination_traps`, `notes`.
- `ecosystem_health`: `maintainer_bus_factor`, `governance_model`,
  `release_cadence`, `ownership_transfer_flag`, `adoption_signals`.
- `operations`: `uptime_sla_percent`, `status_page_url`, `trust_center_url`,
  `pen_test_public`, `sso_enterprise_gated`, `breach_notification_sla`,
  `compliance_certifications`, `ai_training_opt_out`, `data_residency_regions`,
  `byok_supported`.

### 2. Additive Extensions on Existing Blocks

- `license.license_history[]`: factual COSS/license-change trail with
  `evidence_id`.
- `pricing`: `billing_metric`, `pricing_traps[]`, `scale_cost_warning`.
- `lock_in`: `export_formats[]`, `bulk_export_api`,
  `self_service_export_without_support`, `self_hostable`,
  `self_host_complexity`, `min_ops_dependencies[]`, `local_dev_parity`.
- `security`: `install_scripts_required`, `requires_native_build`,
  `compliance_certifications[]`, `ai_training_opt_out`,
  `data_residency_regions[]`, `byok_supported`.
- `relationships[].relation`: adds `controlled_by_mcp`, `automated_by_cli`,
  `documented_by_skill`, `migrates_from`, `belongs_to_ecosystem`.

### 3. MCP Server Spec Extensions (`kinds/mcp_server.schema.json`)

- `auth_required`, `auth_env_vars[]`, `destructive_tools_present`
- `health_status`, `last_health_check_at`, `verification_method`
- `approved_definition_hash` (SHA-256 over normalized tool schemas)
- `privilege_ring` (`read_only_local` | `read_only_remote` | `write_workspace` |
  `write_external_saas` | `shell_or_secrets_exec`)

### 4. SQLite Indexing (`migrations/sqlite/005_v21_agent_ecosystem.sql`)

- `resource_ecosystems(resource_id, ecosystem)` + indexes
- `resource_capabilities(resource_id, has_official_mcp, mcp_server_id, supports_write, self_hostable, manifest_file)` + indexes

## Impact

- **Users / agents:** One-shot answers for human fit, agent automation safety,
  ecosystem boundaries, and MCP privilege rings.
- **Data / schema:** 100% additive; all 3,226 existing records remain valid.
- **MCP / CLI:** Enables `ecosystem`, `has_official_mcp`, `supports_write`, and
  `self_hostable` filters plus human-formatted decision briefs.

## Decision / outcome

- Plan: [`../plans/archive/agent-readiness-and-relationship-graph.md`](../plans/archive/agent-readiness-and-relationship-graph.md)
- Status: Accepted and implemented across Phases 1–5.
