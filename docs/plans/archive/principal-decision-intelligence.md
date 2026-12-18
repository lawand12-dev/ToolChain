# Plan: Principal-Engineer Decision Intelligence & Feature Capability Ledger

Date: 2026-12-17
Status: proposed
Owner: @lawand12-dev

## Why this exists

Tools ship major new capabilities every week (e.g., Postgres adding `pgvector`, Node 22 adding `node:sqlite` + `node:test`, Context.dev adding OAuth BYOC + Monitors + Reddit/G2 parsers). A single new feature in a tool you already use often lets you **abandon** another standalone tool — or makes you switch stacks.

Static catalogs treat each tool as a flat summary. Principal engineers and AI agents need **feature-level truth** plus the **6 decision checks** most catalogs forget.

---

## 1. Feature-Level Capability Ledger (the breakthrough)

Instead of listing a tool only as a single category blob, major records carry a verified `capabilities[]` list where **every capability links directly to its official feature doc URL** and declares what standalone tools or categories it can replace:

```yaml
capabilities:
  - slug: oauth-public-apps
    name: "OAuth Public Apps (BYOC + referral revenue share)"
    docs_url: "https://docs.context.dev/oauth-apps"
    launched_at: "2026-12"
    can_replace: []
    evidence_id: "ev-004"
  - slug: web-monitors
    name: "Automated Web Change Monitors"
    docs_url: "https://docs.context.dev/monitors/overview"
    launched_at: "2026-10"
    can_replace: ["tech:changedetection-io"]
    evidence_id: "ev-005"
```

### What this unlocks in ToolChain

1. **Direct deep links to the exact feature:** Agents and humans get the exact doc URL for _that_ capability, not just the root homepage.
2. **"You already own this" (Stack Consolidation / Boring Default check):**
   - When a repo already uses `tech:postgresql` and an agent proposes adding a standalone vector DB or job queue, ToolChain surfaces Postgres's verified capabilities (`pgvector`, `SKIP LOCKED`, `LISTEN/NOTIFY`) with doc links and trade-offs _before_ adding a new moving part.
   - When `toolchain audit` runs on a repo whose existing tools overlap (e.g., Node 22+ `node:sqlite` vs native addon, or two overlapping SaaS tools after a feature launch), it flags **consolidation opportunities**.
3. **Weekly feature-launch tracking:** Automated changelog/release watchers (RSS/GitHub Releases/changelogs -> staging drafts) append newly launched features with `launched_at` dates so `changes_since` and `compare_resources` highlight **what shipped recently that changes the decision**.

---

## 2. All 6 Principal-Engineer Decision Gaps to Close

Audited against 2026 principal-engineer architecture checklists (O'Reilly, AWS Prescriptive Guidance, database & AI-agent reviews) and `knowledge/schemas/resource.base.schema.json`:

| #   | Decision Check                                   | What Top Engineers Ask                                                                                               | How ToolChain Closes It                                                                                                                                                         |
| :-- | :----------------------------------------------- | :------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | **Feature Capability Ledger (`capabilities[]`)** | _"What exact features did this tool ship recently, where are the docs, and what existing tool can it replace?"_      | Optional `capabilities[]` array on canonical records (`slug`, `name`, `docs_url`, `launched_at`, `can_replace[]`, `evidence_id`) + consolidation hints in `compare`/`audit`.    |
| 2   | **Keep-Current / Boring Default Check**          | _"Can a tool already in our repo solve this without adding a new service?"_                                          | Repo-aware `select_stack` & `compare` check installed tools' `capabilities[]` first and surface a zero-new-service baseline alongside new candidates.                           |
| 3   | **Reversibility (1-Way vs 2-Way Door) + Spike**  | _"If this choice is wrong in 6 months, does rollback take 1 day or 6 months? What 30-minute spike proves it works?"_ | Derive `reversibility` (`two_way` vs `one_way`) from `kind` + `lock_in.level` in `adopt` and `compare`; include a short validation spike checklist on `one_way` doors.          |
| 4   | **Data Privacy, Residency & Compliance**         | _"Where does customer data go? Does it support self-hosting, Zero Data Retention (ZDR), EU residency, SOC2, HIPAA?"_ | Structured `compliance` block (`self_hostable`, `zero_data_retention`, `certifications[]`, `data_residency[]`, `evidence_ids`) for cloud services, AI models, and MCP servers.  |
| 5   | **Day-2 Operability & Demo-vs-Prod Cliff**       | _"How many nodes/services do I have to back up, monitor, and get paged for at 3am? What breaks at 10x traffic?"_     | Structured `operability` hints (`deployment_footprint`, `local_dev_friction`, `backup_story`, `prod_cliffs[]`) surfaced in `compare` and `adopt`.                               |
| 6   | **Footprint & Maintenance Momentum**             | _"How heavy is the bundle/cold-start, and is this maintained by a foundation or 1 burned-out dev?"_                  | Surface `ecosystem_health.maintainer_bus_factor` (already in schema!) + `footprint` (`cold_start_class`, `native_addon`) + pricing-cliff notes directly in `compare` & `adopt`. |

---

## 3. Clean Implementation Order (No Bloat)

1. **Phase A (Zero schema break — instant value):** Add `reversibility` (`one_way` / `two_way` door) + validation spike checklist + `maintainer_bus_factor` surfacing directly into `buildAdoptionPack()` and `compareResourcesTool()`.
2. **Phase B (Schema v2.2 additive fields):** Add optional `capabilities[]`, `compliance`, and `operability` fields to `resource.base.schema.json` and seed them on the top 50 high-impact platforms (Postgres, SQLite, Node.js, Next.js, Drizzle, Prisma, Supabase, Cloudflare Workers, Redis, Context.dev, etc.).
3. **Phase C (Stack Consolidation Engine):** Wire `can_replace` + repo-installed capabilities into `evaluateRepoFit()` and `audit` so ToolChain automatically tells developers when a feature they already own can replace a proposed or existing dependency.
