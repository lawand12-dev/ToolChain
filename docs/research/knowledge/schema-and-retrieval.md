# Schema And Retrieval

## 7. Data model and examples

### Format and storage choice

| Format                      | Advantages                                                             | Limitations                                                                                     | Recommendation                                                                                              |
| --------------------------- | ---------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| YAML                        | Human-editable, supports comments, approachable for contributions      | Implicit typing, parser edge cases, easy schema drift                                           | Accept as authoring format only if validated into typed data.                                               |
| JSON                        | Standard parsers, strict structure, good for APIs and tool interchange | No comments; noisy for human editing                                                            | Canonical serialized release format/API payload.                                                            |
| Markdown + YAML frontmatter | Readable per-resource pages, prose, trade-offs, easy Git review        | Needs strict frontmatter schema and parser; free prose is not a reliable API                    | Canonical authoring format; frontmatter holds typed fields/evidence and the body follows required sections. |
| SQLite                      | Single local file, offline, indexed queries, transactions, portable    | Requires schema migrations and generated artifacts                                              | Recommended local cache/index, not the canonical authoring source.                                          |
| Relational server DB        | Multi-user ingestion, filters, audit and operations                    | Hosting/operations; premature for first release                                                 | Later, only if collaborative API use validates.                                                             |
| Graph DB                    | Traversal, rich relationship queries                                   | Additional operations and query/model complexity; small catalogs can use relational edge tables | Do not use initially. Add only if measured query needs prove SQL inadequate.                                |

**Current decision:** Source-controlled Markdown profiles with schema-validated YAML frontmatter; generate normalized JSON and a versioned SQLite snapshot for offline search. Keep source URLs and observations as first-class data. Do not scrape and redistribute documentation without checking rights.

### Minimal schema (illustrative)

```json
{
  "schema_version": "0.1",
  "id": "frontend.router.react-router",
  "name": "React Router",
  "kind": "framework",
  "category": ["frontend", "routing"],
  "description": "Routing and data APIs for React applications.",
  "canonical_urls": {
    "website": "https://reactrouter.com/",
    "repository": "https://github.com/remix-run/react-router"
  },
  "license": { "spdx": "MIT", "source_id": "src-license-rr" },
  "capabilities": ["routing", "nested-routes", "data-loading"],
  "use_cases": ["client-side React application routing"],
  "avoid_when": [
    "the project requires server rendering and its chosen deployment model is unsupported"
  ],
  "alternatives": ["frontend.framework.nextjs", "frontend.build.vite"],
  "compatibility": [
    {
      "target": "frontend.library.react",
      "relation": "requires",
      "constraint": ">= version verified from official docs",
      "evidence": ["src-rr-docs"]
    }
  ],
  "claims": [
    {
      "field": "capabilities",
      "value": "route loaders/actions",
      "source_id": "src-rr-docs",
      "observed_at": "2026-11-30",
      "confidence": "high"
    }
  ],
  "lifecycle": { "status": "active", "last_checked": "2026-11-30" },
  "security": { "advisory_sources": ["OSV"], "install_exec_risk": "package-code" },
  "evaluation": { "status": "not_evaluated", "suite": null }
}
```

The candidate use/avoid claims above are illustrative and must be filled only from current verified sources. Keep `unknown` distinct from `false`, and store source-level facts separately from editorial recommendations.

### Example records (short form)

| ID                               | Example record content                                                                                                                                                                                                               | Evidence and status                                                                                                            |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| `frontend.library.react`         | UI library; supported language TypeScript/JavaScript; use for component-based web UI; alternatives include Vue/Svelte; relate to Vite, Next.js, React Router.                                                                        | Official docs: [react.dev](https://react.dev/). Compatibility/version statements need versioned docs evidence.                 |
| `frontend.build.vite`            | Dev server/build tool; commonly complements React/Vue/Svelte; not itself a full application framework; alternatives include framework-specific toolchains.                                                                           | [vite.dev](https://vite.dev/guide/) and framework integration docs. Relationship is “complements,” not “competes,” with React. |
| `frontend.framework.nextjs`      | React framework including routing/rendering/data/deployment conventions; compare when server rendering, server functions, or integrated conventions are requirements; avoid imposing it for a static/client-only app without a need. | [Next.js docs](https://nextjs.org/docs). Avoid-when claim must be validated against concrete deployment constraints.           |
| `frontend.router.react-router`   | Router/data APIs for React; compare to Next.js routing only after rendering/runtime requirements are known.                                                                                                                          | [React Router docs](https://reactrouter.com/). Versions and framework mode belong in compatibility edges.                      |
| `database.relational.postgresql` | Relational database; constraints include operational model, hosting, extensions, durability/consistency and team skill; compare with SQLite/MySQL/document DB by requirements.                                                       | [PostgreSQL docs](https://www.postgresql.org/docs/). Do not claim universal default superiority.                               |
| `agent.repo.serena`              | MCP codebase toolkit with LSP-backed semantic operations; useful where symbol-aware retrieval/editing/refactoring is needed; adds local runtime and language-server setup.                                                           | [Serena repo](https://github.com/oraios/serena); code/project capabilities and license must be re-checked at current commit.   |
| `agent.docs.context7`            | Current library documentation lookup via MCP/CLI/API; use for “how does this API work?”; not a stack recommender.                                                                                                                    | [Context7 docs](https://context7.com/docs/overview); hosted terms and quotas are dynamic.                                      |
| `agent.skill.frontend-review`    | Procedural skill with `SKILL.md`, compatibility targets, tool requirements, permissions, license, test/evaluation results, and source links.                                                                                         | Skill format: [Agent Skills](https://agentskills.io/); each individual skill requires its own evidence/security review.        |

### Required record fields

Use a small required core: stable ID, name/kind/category, canonical source links, short summary, lifecycle/check timestamp, one or more evidence records, license status/source, and provenance. Put optional attributes in typed, schema-versioned sections: capabilities; use/avoid conditions; alternatives; dependencies; platform/language/framework/version compatibility; integration methods; installation/configuration pointers; security risks; maintainer/project health; evaluation results. Never copy opaque popularity into a “quality” field.

## 8. Technical architecture alternatives

| Approach                       | Strengths                                                                                      | Weaknesses / risk                                                                      | Role                                                                                                                          |
| ------------------------------ | ---------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| A. Static knowledge repository | Auditable diffs, offline, easy contributions, no runtime service, agent-neutral                | Search quality and updates depend on snapshots; manually curated breadth scales poorly | Necessary source of truth; not sufficient as the only UX.                                                                     |
| B. Downloadable local package  | Fast/offline/private; predictable tool behavior                                                | Update/version drift and package size                                                  | Strong delivery artifact; use a compact database snapshot.                                                                    |
| C. CLI                         | Natural for local search, CI, and debugging; easy to emit JSON/Markdown                        | Installation/update friction; an agent must know when/how to invoke it                 | Optional local interface for repeatability and offline lookup.                                                                |
| D. MCP server                  | Common agent interface; structured query and on-demand retrieval                               | Tool/schema bloat if poorly designed; transport/security/config variability            | Primary agent interface; expose a few catalog-shaped tools only.                                                              |
| E. Agent Skill                 | Teaches an agent when to query the catalog and how to interpret results                        | Static and agent-dependent; can go stale; not itself a data API                        | Optional thin entry point, not the knowledge engine.                                                                          |
| F. Remote API                  | Shared fresh data, central update/telemetry, multi-client reuse                                | Hosting, privacy, latency, uptime, abuse, commercial governance                        | Defer until contribution/usage proves a hosted service is needed.                                                             |
| G. Hybrid                      | Keeps data independent from delivery; supports public browsing, agent queries, and offline use | More release/compatibility surfaces and maintenance                                    | Recommended: repository + public catalog + read-only MCP; add downloadable snapshot/CLI for offline use. Remote API can wait. |

### Recommended architecture

```mermaid
flowchart LR
  Sources[Official docs, package registries, GitHub, advisories] --> Ingest[Versioned ingestion and evidence checks]
  Ingest --> Records[Source-controlled records + provenance]
  Records --> Build[Schema validation and index build]
  Build --> Snapshot[Versioned SQLite/offline snapshot]
  Snapshot --> Site[Public searchable catalog]
  Snapshot --> MCP[Read-only catalog MCP]
  Snapshot --> CLI[CLI]
  Agent[User's existing agent] -->|focused query + task constraints| MCP
  MCP -->|compact profiles, comparisons, setup links, sources| Agent
  Agent -->|chooses and connects tools using user's client| Tools[Third-party tools and MCPs]
```

Keep the catalog query core independent from delivery protocols. The public site, MCP, and optional CLI call the same search/profile/comparison interfaces. The agent can provide a short task description or constraints, but this service does not inspect repositories, decide on the agent's behalf, configure clients, or connect to listed tools. It returns concise records with evidence and setup links.

### Core components: what is necessary?

- **Required early:** schema, curated records, evidence/provenance, freshness states, searchable public catalog, read-only MCP with a few query tools, frozen evaluation set for retrieval quality and agent outcomes.
- **Useful next:** compact local SQLite index and optional CLI; ingestion/monitoring adapters; optional minimal skill explaining how agents query the service.
- **Optional/later:** compatibility graph as a relational edge table; automated source freshness jobs; registry ingestion; human review UI.
- **Not justified initially:** graph database, remote multi-tenant API, autonomous installer, full code semantic indexing, universal framework coverage, LLM-generated numeric scores, live crawling every query.

## 9. Knowledge retrieval and agent decision support

This product does **not** own the final recommendation engine. The agent already in use understands the user's project, asks any needed questions, applies preferences, and decides. Our responsibility is to provide accurate, relevant, compact knowledge that makes that reasoning better informed.

### What the knowledge service returns

For an MCP, skill, plugin, or engineering tool, the agent should be able to retrieve:

- What it does, with capabilities stated at the feature/action level where possible.
- Good-fit and poor-fit situations, limitations, alternatives, and compatibility notes.
- Free/paid status, license, pricing or limits, hosting model, required account/model/API, and last-checked date.
- What data it can read or change, required credentials/scopes, and security/trust signals.
- Official repository, documentation, installation/configuration, and getting-started links.
- Evidence sources, freshness state, confidence/provenance, and notable changes.

The record should say `unknown` when a claim is not verified. Search can narrow a request such as “read-only Supabase project inspection for a local coding agent” to a few candidates. Comparison queries return the differences relevant to the stated need, not a universal winner. The agent decides which option fits and can explain its choice using both its project context and our evidence.

### Example: React Router + Vite vs Next.js

If a user asks their coding agent to build a SaaS product, our MCP should not inspect the project and prescribe a stack. It supplies concise, current profiles and source links for candidate frameworks when asked. The agent considers whether the project needs server rendering, route-level server functions, SEO-sensitive pages, static-only hosting, existing React conventions, team experience, and budget. It may keep the existing Vite setup, choose React Router, choose Next.js, ask one question, or conclude evidence is insufficient. Our service makes the comparison informed; it does not make that decision.

### Keep context use small

Never inject the catalog or tool list wholesale. Expose a few stable queries such as `search_tools`, `get_tool_profile`, `compare_tools`, and `get_setup_guidance`. Search returns a small candidate set with short summaries and evidence pointers; the agent asks for a full profile or selected source details only when useful. Cache against a versioned snapshot where appropriate. This is a knowledge retrieval product, not another always-loaded library of instructions.
