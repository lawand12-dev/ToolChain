# Plan: ToolChain 100X to 1000X Engineering Strategy

Date: 2026-12-17
Status: proposed
Owner: @lawand12-dev

## 1. Verified 2026 Market Evidence (Context.dev & Monid research)

Live research conducted 2026-12-17 confirms the exact structural pain ToolChain can own:

- **MCP supply-chain crisis (O'Reilly, June 2026):** Analysis of 2,614 MCP servers by Endor Labs found **82% prone to path traversal** and **67% prone to code injection**; security and governance are cited as the primary prototype-to-production gap.
- **Slopsquatting at scale (USENIX Security / Endor Labs, 2026):** Across 576,000 AI-generated code samples, **19.7% of recommended packages did not exist** (205,474 unique fake names), and **43%–58% recurred predictably** across runs.
- **Active AI-targeted bait packages (InfoWorld, May 2026):** Threat actors (including state-sponsored APTs) publish npm/PyPI packages with persuasive descriptions crafted specifically to lure autonomous coding agents.
- **Enterprise budget validated (Endor Labs, Nov 2026):** Enterprise buyers pay for deep application context + coding-agent governance as closed enterprise platforms. No dominant **open-source, local-first, developer-owned** decision source of truth exists (note: ToolChain dropped its install-time firewall surface to stay focused on decision intelligence, org policy, and evidence).
- **Cheap live-signal ingestion (Monid marketplace, 2026):** Live npm, GitHub trending, and Hacker News signals are available via metered APIs (~`$0.00015/call`) for offline catalog build pipelines without adding latency or cost to the offline runtime.

---

## 2. 10X -> 100X: Make Every Existing Core Feature Deeper (Not Wider)

Do not add random new tools. Deepen the four core capabilities ToolChain already ships:

### A. Repo-Aware Stack & Tool Intelligence (biggest 100X leap)

- **Today:** `compare_resources` and `prepare_project_blueprint` return the same generic comparison for every caller.
- **100X:** Automatically inspect the active repo (`package.json`, `pyproject.toml`, `Cargo.toml`, `go.mod`, `tsconfig.json`, `Dockerfile`, `.mcp.json`, runtime targets like Edge/Node/Bun/Cloudflare Workers) **before** ranking or comparing candidates.
- **Result:** Instead of generic pros/cons, ToolChain outputs repo-specific verdicts: _"Your repo runs Cloudflare Workers + Zod v4. Prisma requires a driver adapter; Drizzle runs natively on Edge, and pin `drizzle-orm@X` for Zod v4 compatibility."_

### B. Production Reality Layer (what docs & READMEs hide)

- Scale `knowledge/versions/` from 14 snapshots to the **top 100–150 everyday packages** (exact breaking changes, removed APIs, migration cliffs).
- Add verified **production-cliff fields** to top records: Edge/Bun/Deno/ESM compatibility, pricing cliffs (free tier -> sudden jump), bundle/cold-start class, and maintainer bus-factor / archive risk.

### C. Daily Automated Freshness (Top 500)

- Run a daily zero-human pipeline refreshing the top 500 libraries, AI models, and MCP servers from npm, PyPI, crates.io, GitHub Releases, and OSV (plus optional Monid/Context.dev discovery for breakout repos into `staging/`).
- Publish signed delta snapshots automatically so a release shipped this morning is live in ToolChain today.

### D. Close the Loop: Decision -> Verified Adoption Pack

- After comparing finalists and choosing one, return a single deterministic adoption bundle for that repo: exact pinned install spec, required peer deps, runtime gotchas, Context7 library docs ID for post-choice coding, and a 5-line ADR entry.

### E. Hybrid Live Intelligence Layer via Context.dev OAuth (Breaking News + Day-1 Revenue Share)

Verified from `https://docs.context.dev/oauth-apps` (2026-12-17): Context.dev supports **OAuth public apps** for CLIs/native tools where users connect their own Context.dev account, pay with their own workspace credits (ToolChain never sees their API key), and ToolChain earns **referral revenue share** while staying 100% free and open-source.

- **Architecture (strict 2-tier separation):**
  - **Tier 1 — Offline Deterministic Core (default, always free, <10ms, zero login):** 3,230 verified records, `select_stack`, `compare_resources`, `pin_for`, `never_use_for`, `audit`. Never requires an account or network.
  - **Tier 2 — Opt-in Live Layer (`toolchain login context-dev` / `--live`):** Uses the user's OAuth token to solve the one problem no static catalog can solve alone — **things that broke or launched today** (e.g., a framework rewrite announced on X, a breaking release dropped an hour ago, a sudden pricing change, or a brand-new tool not yet in the offline catalog).
- **Full Context.dev capability map (all powered by the user's OAuth credits):**
  1. **`web-search` + `news` + `scholar`:** Breaking-news & changelog overlay (last 24h–30d releases, X/blog announcements, new AI model benchmarks/papers) merged into `select_stack` and `compare_resources`.
  2. **`web-scrape` (`json` schema + `changes` diff + prebuilt `reddit` / `g2-reviews` parsers):** Extract live pricing tiers into JSON, diff official migration docs, and pull real developer complaints from Reddit/G2 during tool comparisons.
  3. **`web-map` + `web-crawl` + `web-answers`:** Live `unknown` fallback — map and verify official docs/repos for brand-new tools not yet in `catalog.sqlite` and answer targeted compatibility questions with citations.
  4. **`monitors` (auto web monitoring):** Watch every tool in the repo's `toolchain.lock.json` for pricing cliffs, breaking releases, or deprecation notices automatically.
  5. **`company-search` + `brand` + `parse-document`:** Automated vendor & maintainer due diligence (verify the company behind a SaaS/MCP server, pull brand metadata, parse PDF pricing or security/compliance docs).
- **Business win:** Zero API bill for ToolChain + immediate open-source monetization via Context.dev OAuth referral commissions before Phase 4 (Teams SaaS) even launches.

### F. Core Agent Stack-Selection Flow (Keep at the Center)

The default 8-tool `core` MCP profile (`https://toolchain.run/api/mcp`) keeps stack selection front and center:

1. `select_stack` / `search_resources` -> assemble verified candidates from 3,230 records + compatibility graph.
2. `compare_resources` + `get_resource` -> primary-source trade-offs, versions, SPDX licenses, pricing, and explicit unknowns (plus optional `--live` breaking-news overlay via Context.dev OAuth).
3. `never_use_for` + `pin_for` -> catch AI traps/EOL majors and lock exact verified versions.
4. Optional `/api/mcp/architect` (12 tools) -> `prepare_project_blueprint`, `estimate_stack_cost`, `plan_migration`, `generate_adr`.
5. Handoff to Context7 -> exact-version library docs during coding.

---

## 3. 100X -> 1000X: OS-Level Engineering Architecture

To become the default developer infrastructure (like `mise`, `uv`, or `1Password`), move ToolChain from "an MCP server you remember to configure" to **an OS-level local plane** that protects and informs every agent and shell automatically.

> **Engineering boundary:** Do **not** build kernel modules or eBPF/ptrace interceptors (root required, brittle across macOS SIP, Linux distros, and Windows). Use clean userspace OS primitives (Rust daemon + Unix socket + `PATH` shims + local MCP proxy).

### Layer 1: `toolchaind` — Local Rust Daemon (<1ms IPC)

- Runs quietly in user space (`systemd --user` on Linux, `launchd` on macOS), listening on a Unix domain socket (`~/.local/run/toolchaind.sock`).
- Keeps `catalog.sqlite` memory-mapped in RAM -> **sub-millisecond** queries across every CLI call, hook, and MCP request (eliminates cold-start overhead).
- Watches active workspaces (`notify` / `inotify` / `FSEvents`) to keep an always-warm, repo-aware dependency & compatibility index in memory.
- Pulls Ed25519-verified daily delta updates in the background; hot path stays 100% offline.

### Layer 2: OS-Level Package-Manager Shims (`PATH` interception)

- `toolchain shim enable` places lightweight Rust shims in `~/.local/share/toolchain/shims` ahead of `PATH` for `npm`, `pnpm`, `yarn`, `bun`, `pip`, `uv`, `cargo`, and `go`.
- **Why this is 1000X:** Works automatically across **every** coding agent (Claude Code, Cursor, Codex, OpenCode, Windsurf, Devin), shell script, and human command — zero per-agent hook maintenance.
- On install commands (`npm install foo`, `pip install bar`), the shim asks `toolchaind` over the Unix socket in `<1ms`:
  - **Slopsquatting / unknown package** -> warn or block before the package manager touches the network.
  - **EOL / critical CVE / copyleft / ADR-rejected** -> hard-block with the exact safe pin or replacement.
  - **Clean** -> `exec()` the real binary transparently with zero noticeable delay.

### Layer 3: Local MCP Security & Pinning Proxy

- Directly attacks the 82% path-traversal / 67% code-injection MCP gap:
  - Agents point at `toolchaind`'s local MCP router (or stdio wrapper).
  - Hashes `tools/list` schemas on first approval and **hard-blocks rug-pull / tool-poisoning mutations** (OWASP MCP03).
  - Redacts plaintext secrets and enforces per-server path/network boundaries locally.

### Layer 4: Machine-Wide Shared Decision Memory

- One local store (`~/.local/share/toolchain/decisions.sqlite`) + repo-committed `toolchain.lock.json`.
- Claude Code, Cursor, Codex, and OpenCode all share the exact same approved stack decisions, ADRs, pins, and policies on that machine.

---

## 4. Per-Tool 1000X Upgrade Map & Context.dev Gap Matrix

### All 31 ToolChain Tools -> 1000X Deepening

1. **Discovery & Stack Picking** (`select_stack`, `search_resources`, `get_collection`, `get_stack_recipe`, `get_ecosystem`, `resolve_entity`, `list_taxonomy`): auto-read repo manifests/runtime target before ranking + `--live` breaking-news overlay.
2. **Deep Research & Comparison** (`compare_resources`, `get_resource`, `get_resources`, `estimate_stack_cost`, `get_playbook`): add live Reddit/G2 developer pain points, 10k/100k/1M cost curves, and vendor/maintainer health checks.
3. **Compatibility & Migration** (`get_compatibility`, `check_compatibility`, `get_version_delta`, `upgrade_plan`, `plan_migration`, `analyze_stack_health`, `changes_since`): scale `knowledge/versions/` from 14 -> 150+ everyday packages + Edge/Bun/ESM compatibility matrix.
4. **Pinning, Audit & Guarding** (`preflight`, `check_dependencies`, `pin_for`, `never_use_for`, `vet_mcp`, `audit_mcp_configs`, `audit_project_manifest`, `verify_completion`): backed by `toolchaind` (`<1ms` Rust daemon) + opt-in OS `PATH` shims + local MCP rug-pull proxy.
5. **Setup & Handoff** (`prepare_project_blueprint`, `context_pack`, `generate_adr`, `get_docs_handoff`): one-shot Verified Adoption Pack (repo-aware pick -> exact pin -> runtime gotchas -> Context7 docs ID -> ADR -> auto-attached monitor).

### 8 Context.dev Features Mapped to Measured Catalog Gaps (2026-12-17)

| #   | Context.dev Feature                                            | Exact ToolChain Gap Filled                                                                                                                    |
| :-- | :------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `web-scrape` (`formats.json` schema)                           | Closes `pricing_no_tiers` (21), `pricing_unknown` (2), `license_unknown` (42), `version_unpinned` (26), and keeps top-500 pricing structured. |
| 2   | `web-scrape` (`formats.changes` diff)                          | Auto-drafts breaking-change migrations to grow `knowledge/versions/` from 14 -> 150+.                                                         |
| 3   | `web-scrape` (`formats.parse`: `reddit-*`, `g2-reviews`)       | Adds real developer failure modes to `compare_resources` and expands 125 AI trap profiles.                                                    |
| 4   | `web-search` + `get-news-search`                               | Closes the 0-to-30-day freshness gap (breaking X/blog/CVE announcements & newly launched tools).                                              |
| 5   | `scholar-search`                                               | Grounds AI/ML model & RAG records with primary-source papers and benchmarks.                                                                  |
| 6   | `web-map` + `web-crawl` + `web-answers`                        | Live `unknown` fallback: maps official docs for brand-new tools not yet in `catalog.sqlite` and verifies compatibility claims.                |
| 7   | `create-monitor` + `list-monitor-changes`                      | Eliminates silent staleness: auto-watches top-500 changelogs/pricing and users' `toolchain.lock.json` stacks.                                 |
| 8   | `brand-retrieve-unified` + `company-search` + `parse-document` | Scales verified brand logos (258 -> 3,230), adds vendor due diligence, and parses PDF pricing/SOC2 whitepapers.                               |

---

## 5. Phased Execution & Paid Startup Path

| Phase                                 | Goal                                                   | Deliverable                                                                                                                                                                                                                   |
| :------------------------------------ | :----------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Phase 1 — Ship & Distribute**       | Win first real users & agent adoption                  | Land [RFC 0004](../rfcs/0004-elite-source-of-truth-architecture.md) Phase 1 (closed-source Elite parity + MCP persona views), tag `v2.1.0` when approved, publish to Official MCP Registry + `skills.sh` + Glama + `mcp.so`   |
| **Phase 2 — 100X Depth & Live Layer** | Become irreplaceable in daily coding + earn from Day 1 | Repo-aware `compare` & `select_stack`, top-100 breaking-change version deltas, daily Top-500 freshness, Decision -> Adoption Pack, opt-in Context.dev OAuth live layer (`--live` breaking news/docs + referral revenue share) |
| **Phase 3 — 1000X OS Plane**          | Become default local dev infrastructure                | `toolchaind` Rust daemon, `PATH` package-manager shims (`npm`/`pip`/`uv`/`cargo`), local MCP rug-pull proxy                                                                                                                   |
| **Phase 4 — Paid Tier (Teams)**       | Sustainable B2B SaaS on open-source base               | Org-wide policy sync into every engineer's `toolchaind`, private internal package/MCP catalog, fleet agent audit dashboard                                                                                                    |

---

## 6. Product & Moat Multipliers (Added 2026-12-18)

Four product-first multipliers to pair with the 8-layer Elite architecture ([RFC 0004](../rfcs/0004-elite-source-of-truth-architecture.md)). Public benchmark/eval publishing is intentionally deferred until the core product is built.

1. **Instant Founder Stack Audit (`toolchain audit --founder`):** Inspects repo manifests (`package.json`, `docker-compose.yml`, `.env.example`, `.mcp.json`) or a SaaS stack list and outputs a 1-page CTO/founder diagnostic in <3s: 3-stage TCO curve (MVP -> 50K -> 500K MAU), SSO/egress cliffs, 1-way doors lacking escape hatches, tools removable via already-owned capabilities, and license/EOL/bus-factor risks.
2. **Executable Org Policy (`toolchain.policy.yaml`) + CI PR Gate:** Moves company stack rules (banned licenses, required SOC 2 Type II, EU residency, max lock-in, approved MCP servers) out of ignored wikis into a committed policy file enforced by both MCP tools at agent decision time and GitHub Actions on every PR.
3. **Verified Escape & Migration Playbooks:** Pairs `migrates_from` graph edges with step-by-step escape playbooks (e.g., Auth0 -> Better Auth/Clerk, Pinecone -> `pgvector`, Prisma -> Drizzle, Heroku -> Fly/Railway) covering data-export traps, dual-write cutover steps, effort estimates, and rollback plans.
4. **1-Command Evidence Challenge (`toolchain dispute`):** Lets any founder, engineer, or vendor run `toolchain dispute <id> <field> --source <url>` to open an evidence-backed PR when pricing changes, traps are fixed, or licenses shift, auto-verified by CI (`check:trust` + HTTP 200) to build a self-healing data moat.
