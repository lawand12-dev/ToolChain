# ToolChain — visual canvas (free)

Drawn by AI agent. Edit free, no account, no paid API:

- **This file** — Mermaid diagram (MIT, open-source/free). Renders on GitHub.
  ToolChain firewall verdict for `mermaid`: **pass** (`tech:mermaid`, MIT).
- **`toolchain-canvas.excalidraw.json`** — open free at <https://excalidraw.com>
  (Open → load file), or self-host Excalidraw. Drag, recolor, export PNG/SVG free.
- **`toolchain-canvas.html`** — open in any browser, print/PDF free.

## Diagram (Mermaid)

```mermaid
flowchart LR
  Agent["User + AI agent<br/>OpenCode / Claude / Cursor"]
  MCP["ToolChain MCP server<br/>core 7 tools · full 24<br/>stdio + HTTP · Rust hook"]
  Core["Catalog core (TypeScript)<br/>firewall · pin_for · never_use_for<br/>SBOM · verify_completion · vet_mcp"]
  Data[("Catalog data<br/>3,094 records<br/>SQLite FTS + JSON")]
  CLI["Catalog CLI<br/>search · check · audit<br/>verify-completion"]
  Ev["Evidence outside<br/>npm/PyPI/GitHub · Context.dev<br/>Context7 (quota exhausted)"]
  Pub["Publish<br/>toolchain.run (Vercel)<br/>GitHub Release catalog-latest"]
  Agent --> MCP --> Core --> Data
  Core --> CLI
  Ev -. fills nulls only .-> Data
  Data --> Pub
```

## Free tool verdicts (checked in ToolChain catalog today)

| Tool                        | In ToolChain catalog?                               | Free?                                                                                                       | AI can draw with it?                                                            | Verdict                             |
| --------------------------- | --------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ----------------------------------- |
| Excalidraw                  | **No** — firewall `unknown` (not in catalog ≠ safe) | Yes — free web app, OSS MCP MIT at `mcp.excalidraw.com`                                                     | Yes — agent writes `.excalidraw.json` (done here)                               | **Best FREE agent canvas**          |
| diagrams.net / draw.io      | **No** record found                                 | Yes — free forever, no sign-up, self-host Docker                                                            | Agent writes `.drawio` XML; no official MCP                                     | **Best FREE human formal diagrams** |
| Mermaid (`tech:mermaid`)    | Yes, MIT, firewall **pass**                         | Yes, open-source                                                                                            | Yes — text diagram, this file                                                   | **Best for repo/docs**              |
| Canva MCP (`mcp:canva-mcp`) | Yes, official remote MCP                            | Free human editor only; Connect API/Autofill needs paid Pro/Business/Enterprise seat (Context.dev research) | No free agent generation found                                                  | Not free for agent use              |
| Figma MCP (`mcp:figma-mcp`) | Yes, official remote MCP                            | **Unknown** in catalog; plan/seat tied                                                                      | Yes, plan permitting                                                            | Not verified free                   |
| tldraw                      | **No** — firewall `unknown`                         | Hosted app free; SDK source-available, production self-host needs license                                   | Official hosted MCP Nov 2026 (`mcp.tldraw.com`); free-plan MCP claim unverified | Catalog gap; verify at sign-up      |

Catalog gaps to add (records missing): Excalidraw, tldraw, diagrams.net/draw.io.

## What ToolChain itself needs (audited 2026-12-12)

No big framework is missing. Ranked needs:

**P0 — trust/publish blockers**

1. **deps.dev enrichment adapter** — the one data product to adopt
   (plan already decided deps.dev+OSV, CC BY 4.0). Zero hits in code today.
   Target top ~200 records: fill version+license nulls with as-of dates.
2. **Publish-prep only** (publish itself still needs explicit approval):
   confirm `@toolchain-run` scope ownership, npm trusted-publisher config,
   `run.toolchain` domain control, brand-logo rights.
3. **Stale dist guard** — MCP dist had 2,100 records, CLI dist had 2,002,
   repo catalog 3,094. Both rebuilt locally today (dist is gitignored).
   Still needed: CI count-parity check so dist can never drift silently.
4. **Rust hook CI + binary release** — hook exists, but no cargo workflow,
   no binary distribution. Plan: cargo-dist, attestations, hyperfine,
   insta snapshots + fuzzing.

**P1 — build next**

5. **Docs count single-sourcing** — live drift found (DocsPage "60
   subcategories" vs actual 81; ROADMAP says 2,002 records vs 3,094).
6. **Static graph first** — generate Mermaid from relationships at build
   time. Interactive canvas library deferred until web unpauses.
7. **Playwright browser E2E** — CI web tests are curl-only today.
8. **Minimal observability** — structured JSON logs + status uptime.
   No cloud user telemetry (repo rule).
9. **Real-agent eval scale-up** — harness built, only n=1 task so far;
   plan target 24 tasks × 2 models.

**Data gaps (unchanged)** — 576 `latest_stable` null, 436 license null,
980 records with zero relationships, 2,648 without tracked majors,
~1,357 library/framework Context7 ids missing (shared quota exhausted).

**Also:** add missing catalog records (Excalidraw, tldraw, draw.io, knip,
mcp-scan). Vercel storage cleanup still needs user dashboard action.

npm publish of `@toolchain-run/catalog-cli` / `@toolchain-run/mcp-server` stays
blocked until explicit approval (repo `AGENTS.md`).
