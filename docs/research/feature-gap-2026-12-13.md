# Feature gap analysis 2026-12-13: what others ship that ToolChain lacks

Date: 2026-12-13
Scope: research only. Basis: `docs/system/overview.md` (product boundary),
`docs/plans/competitor-analysis-agent-gate.md` (2026-12-12, carried claims
labelled), `docs/plans/ROADMAP.md` competitor table (verified 2026-12-01),
`prompt.md` product direction (points 49-57), and live web research this pass.

## Boundary used for every fit verdict

From `docs/system/overview.md` and `prompt.md` points 49-53:

- Deterministic, offline query path. No LLM in the query path, no outbound
  calls during a user query, no query-time crawler.
- No execution or installation of third-party cataloged code inside ToolChain.
  The calling agent/human decides and executes.
- Preserve unknowns as unknowns; no unexplained aggregate quality scores;
  no universal "best".
- `ROADMAP.md` "Explicitly out of scope" adds: no accounts/login walls, no
  cloud-synced telemetry, no LLM query path.

Fit labels: **fits** (buildable inside boundary) / **needs boundary change**
(possible only by revising an owner doc) / **conflicts** (violates boundary;
compose or hand off instead).

## Method and evidence labels

10 Context.dev `web-search` requests on 2026-12-13 (compact mode, highlights
on), request IDs `3d701c05`, `ea3abd42`, `ddf88fc5`, `4f2af903`, `d1767f48`,
`a44e0d1d`, `9884a859`, `de0e66d6`, `c61cac21`, `8855e83d`. No `web-scrape`
calls were spent; feature claims below rest on search highlights from primary
pages where marked, otherwise secondary comparisons. Labels:

- **P13** primary page, re-verified 2026-12-13 (via search highlight).
- **S13** secondary source, 2026-12-13. Treat figures as unverified.
- **C12** carried from `competitor-analysis-agent-gate.md` (verified
  2026-12-12 there; not re-run this pass due to the request budget).
- **U** unverified this pass.

Local asset state was checked in code, not dist: `firewall.ts` already accepts
`install_scripts`, `age_days`, `published_at` and a `RepoPolicy`
(`packages/catalog-core/src/firewall.ts:13-42`); `vet_mcp` is static-only,
caller-supplied definitions, with `LockToolPin` defined but lock emission
deferred (`packages/catalog-core/src/vet-mcp.ts:1-29`); the delta engine
returns explicit unknowns for missing snapshots
(`packages/catalog-core/src/version.ts:188-224`); perfect tiers measured
2026-12-13: schema-valid 3226, core 1340, strict 1002, strict+tracked 285,
elite 149 (`docs/plans/perfect-record-factory.md`, `ROADMAP.md:71-79`).

## Ranked feature-gap table

Ranked by build value inside the boundary, not by competitor size. Effort:
S <= 2 weeks, M 3-6 weeks, L 2-3 months (one developer, incl. tests).

| #   | Feature others ship                                                                                                                                                                       | Who ships it                                                                               | Evidence (accessed 2026-12-13 unless noted)                                                                                                                                                                                                                           | Fit                                                                                                                                                                                             | Effort       | Moat value                                                                                                                         |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Offline vulnerability DB mode: scan against a locally downloaded DB, zero egress, plus transitive resolution and call analysis kept separate (`--offline` vs `--offline-vulnerabilities`) | OSV-Scanner v2                                                                             | P13 https://google.github.io/osv-scanner/usage/offline-mode/ (`de0e66d6`)                                                                                                                                                                                             | **fits** — deterministic, local-snapshot; DB download is an explicit update step, not query path                                                                                                | M            | High — matches ToolChain's downloadable-SQLite model; nobody else ships offline vuln matching composed with a curated compat graph |
| 2   | Deterministic tool-definition quality scoring: per-dimension grades over exactly what `tools/list` shows (name, description, params, outputSchema, annotations)                           | Glama TDQS; Smithery quality score (pre-shutdown)                                          | P13 https://tdqs.dev/spec/1.0 and https://glama.ai/blog/2026-04-03-tool-definition-quality-score-tdqs (`c61cac21`); S13 Smithery score composition https://tanod.dev/learn/how-mcp-directories-score-servers.html                                                     | **fits with care** — run inside `vet_mcp` on caller-supplied definitions; publish per-dimension evidence, never a single unexplained aggregate (boundary rule)                                  | S-M          | High — `vet_mcp` is the only static, no-execution vetting core found; Glama/Smithery scores are directory-side and opaque          |
| 3   | Per-version release-age cooldown + install-script blocking + metadata filtering (hide blocked versions so resolution picks an allowed one)                                                | Socket Firewall Registry mode; GitHub Package Firewall                                     | P13 https://docs.socket.dev/docs/sfw-block-installs (`ea3abd42`); C12 GitHub Package Firewall per prior plan                                                                                                                                                          | **fits** — `firewall.ts` policy inputs exist; gap is enrichment data (publish date, install-script presence, maintainer changes per version), not logic                                         | S-M (data)   | High — fresh-release attacks are the documented blind spot; offline per-version facts in a local snapshot is a distinct position   |
| 4   | Rug-pull pinning: hash tool definitions, detect added/removed/changed tools against a lock                                                                                                | Invariant `mcp-scan`                                                                       | C12 https://invariantlabs-ai.github.io/docs/mcp-scan/ per prior plan (2026-12-12)                                                                                                                                                                                     | **fits** — `LockToolPin` type already defined in `vet-mcp.ts:52-56`; header states lock emission is deferred pending consented handshake records                                                | M            | High — closes the loop Smithery/Glama cannot: drift vs the project's own recorded stack, offline                                   |
| 5   | SBOM completeness: unresolved components, direct/transitive graph edges, vuln components, SPDX option                                                                                     | OSV-Scanner (SBOM input); CRA driver per prior plan R3                                     | P13 OSV offline docs above; C12 ENISA/CRA demand evidence in prior plan                                                                                                                                                                                               | **fits** — audit output only, no execution                                                                                                                                                      | M            | Medium-high — commodity SBOM, but resolved-only CycloneDX is an auditable honesty gap today                                        |
| 6   | Multi-scanner verdict aggregation for skills (three independent scanners shown side-by-side per skill)                                                                                    | skills.sh                                                                                  | P13 https://www.skills.sh/audits (`4f2af903`)                                                                                                                                                                                                                         | **fits as composition** — ToolChain verdict stays evidence/inventory-based; display external scanner results as attributed observed signals, never as ToolChain's own scan                      | S            | Medium — aggregation UI is copied easily; value is in the bundled-file inventory + publisher-match verdict underneath              |
| 7   | Auto-discovery of installed agent components (MCP configs, skills across Claude/Cursor/Copilot/Windsurf/Gemini CLI/…) with 14-risk static taxonomy                                        | Snyk Agent Scan; Invariant `mcp-scan` config scan                                          | P13 https://github.com/snyk/agent-scan (`4f2af903`); C12 Invariant                                                                                                                                                                                                    | **needs boundary change** — silent home-directory discovery conflicts with "no implicit repo scanner" (`overview.md:52`); a consented, agent-supplied path list **fits**                        | M            | Medium — discovery is table stakes for security tools; consented-path inventory is the boundary-safe subset                        |
| 8   | Skill content scanning: prompt-injection/malware/secret detection in SKILL.md and bundled files (static + LLM-judged variants)                                                            | Snyk Agent Scan Skill Inspector; skills.sh scanners                                        | P13 https://github.com/snyk/agent-scan, https://snyk.io/blog/toxicskills-malicious-ai-agent-skills-clawhub/ (`4f2af903`): 13.4% of 3,984 skills with >=1 critical issue (vendor study, treat as vendor claim)                                                         | **fits (static subset)** — hidden-char scan, executable flags, secret-pattern shapes, bundled-file inventory on a supplied skill dir; LLM-judged semantic detection **conflicts** (LLM in path) | M            | Medium — scanners were bypassed in published research (C12); honest "cannot verify" static checklist differentiates                |
| 9   | Autonomous remediation: triage by reachability/breakability, generate+verify fix, open PR (Evo Remediation Agent open preview; Agent Fix agentic upgrade May 2026)                        | Snyk Evo / Agent Fix                                                                       | P13 https://snyk.io/blog/evo-remediation-agent-open-preview/ and https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-code/manage-code-vulnerabilities/fix-code-vulnerabilities-automatically (`a44e0d1d`, dated May 2026 in highlights)                     | **conflicts** if ToolChain writes code/opens PRs; **fits subset** — emit text-only upgrade plan + manifest diff snippet from the delta engine                                                   | L (subset M) | Low as subset (Renovate owns delivery); high only if paired with evidence ids competitors lack                                     |
| 10  | Automated upgrade PRs at scale (grouping, scheduling, auto-merge policies)                                                                                                                | Renovate, Dependabot                                                                       | C12 long-established; S13 2026 "AI agent" claims from low-quality secondary blogs (`9884a859`) — **2026-specific claims U**                                                                                                                                           | **conflicts** (delivery/execution); compose: emit Renovate-friendly pin diffs                                                                                                                   | —            | Low — commodity; do not build                                                                                                      |
| 11  | Install-time registry proxy: intercept every package download, block before execution, free no-key tier (`sfw`), registry-mode container with SIEM feed                                   | Socket Firewall (`sfw` + Registry); Sonatype Nexus Repository Pro+; Endor Package Firewall | P13 https://socket.dev/features/firewall, https://docs.socket.dev/docs/socket-firewall-free (`ea3abd42`); C12 Sonatype/Endor                                                                                                                                          | **conflicts** — live network proxy + real-time threat intel cannot be offline/deterministic; compose via setup packs (prior plan P3)                                                            | XL           | None to build; medium as documented composition                                                                                    |
| 12  | Runtime MCP gateway guardrails: scan `tools/list` and every call before serving, block/mask poisoned descriptions, PII/secret filtering, per-role tool curation, kill switches            | LiteLLM MCP guardrails; Mintive; Invariant proxy; Docker MCP Gateway (C12)                 | P13 https://docs.litellm.ai/docs/mcp_guardrail (`d1767f48`); C12 Docker gateway per prior plan                                                                                                                                                                        | **conflicts** — runtime interception sits in the execution path ToolChain explicitly does not occupy                                                                                            | XL           | None inside boundary; the record-level permission/blast-radius facts in `vet_mcp` are the boundary-safe contribution               |
| 13  | Dynamic MCP probing: connect, execute server, generate test payloads, LLM-judge behaviour (A.I.G dynamic, MCP-Scanner, MCPSafetyScanner in literature)                                    | Research tools surveyed in 2026 papers                                                     | S13 https://arxiv.org/abs/2607.11086v1, https://arxiv.org/abs/2604.07551v1 (`d1767f48`)                                                                                                                                                                               | **conflicts** — executes cataloged code; scanner-reliability paper itself questions vendor claims                                                                                               | L            | None; cite as why static-only verdicts stay humble                                                                                 |
| 14  | Hosted MCP registry + managed proxy/identity + one-click install (the Smithery model)                                                                                                     | Smithery (until 2026-10-31); Glama hosted connectors; mcp.so marketplace                   | **P13 https://www.smithery.ai/future (`8855e83d`): proxy/API/CLI/accounts shut down 2026-10-31 after Arcade acquisition; site remains as public non-proxied directory.** S13 hosting/gateway claims for Glama https://mcpize.com/alternatives (`ddf88fc5`)            | **conflicts** (hosting/execution) — and now empirically fragile: the category leader's hosting died within a quarter of acquisition                                                             | XL           | None; validates ToolChain's downloadable-snapshot model. Directory _listing_ (not hosting) remains the right distribution play     |
| 15  | Versioned/private-repo docs retrieval with auto-updates, PR-review and code-watch agents, AI-visibility analytics                                                                         | Context7 / Docs7                                                                           | P13 https://context7.com/docs/docs7/plans (Docs7: private repos Pro-only, Code Watch/PR Review agents, AI Visibility analytics) and S13 https://deepwiki.com/upstash/context7/18-plans-and-pricing (`3d701c05`) — pricing figures S13 only, do not reuse in marketing | **conflicts** (online corpus, LLM agents, accounts); **fits subset** — store exact-version docs URLs/IDs per record (delta engine already carries `docs_url`/`migration_url`) and hand off      | M (subset S) | Low — handoff is already the documented strategy (prior plan)                                                                      |
| 16  | Directory scale via auto-indexing GitHub/npm/PyPI/Rust crates; usage-based ranking                                                                                                        | Glama, mcp.so, Unyly, PulseMCP                                                             | S13 (`ddf88fc5`): counts conflict across secondary sources (Glama 67,600+ vs 136k; Unyly 130,096+) — **counts U**                                                                                                                                                     | **conflicts** for usage ranking (telemetry banned); auto-indexing **fits only as staging discovery** feeding human promotion (existing adapter model)                                           | L            | Low — scale without evidence is the anti-position; prior plan verdict stands                                                       |
| 17  | Fast offline docs browser (keyboard-driven, no MCP)                                                                                                                                       | DevDocs                                                                                    | C12/ROADMAP 2026-12-01 table; **not re-fetched this pass (budget)** — U this pass                                                                                                                                                                                     | **fits** trivially (local UI + SQLite already); website paused per repo instructions                                                                                                            | S            | Low — distribution surface, not a moat                                                                                             |
| 18  | Signed container images with SBOM signatures + runtime signature verification                                                                                                             | Docker MCP Catalog                                                                         | C12 per prior plan (2026-12-12)                                                                                                                                                                                                                                       | **needs boundary change** for runtime verification; **fits subset** — record provenance/attestation presence as an attributed signal, never proof (SLSA verification caveat, `prompt.md:666`)   | M            | Medium as evidence field; none as pipeline                                                                                         |

## What the 2026-12-13 pass changed vs the 2026-12-12 plan

1. **Smithery hosting is dead.** Primary page confirms proxy, API, CLI, SDKs,
   accounts ended 2026-10-31; Arcade-owned public directory remains
   (item 14). This removes the prior plan's open "verify current state" note
   and strengthens the offline-snapshot position.
2. **Snyk's remediation and skill scanning moved.** Evo Remediation Agent is
   in open preview (backlog-to-PR campaigns); Agent Fix got an agentic
   upgrade in May 2026; Agent Scan auto-discovers components across 8+
   agent harnesses (items 7-9). ToolChain's gap is unchanged in kind —
   delivery-side — but the static skill-checklist subset is now clearly
   behind Snyk's shipped scanner.
3. **Runtime guardrails productized.** LiteLLM now ships pre-call
   `tools/list` scanning with block/mask semantics (item 12). This widens
   the runtime-security field ToolChain deliberately does not enter; it
   raises the value of record-level permission facts instead.
4. **TDQS is a named open spec** (tdqs.dev/spec/1.0), not just a Glama
   internal score (item 2). A deterministic implementation inside
   `vet_mcp` can cite a public spec — stronger evidence posture than
   inventing a score.
5. **OSV-Scanner offline mode is now an official, documented feature**
   (item 1), giving ToolChain a ready-made pattern and data source for an
   offline vuln snapshot instead of a research project.
6. **Context7 monetized the agent layer** (Docs7 agents/analytics, private
   repos paid). Pricing numbers seen this pass are secondary (S13) — the
   prior plan already flagged Context7 pricing as a tracked secondary
   figure; do not promote these numbers without a primary scrape.

## Explicitly not gaps (boundary-confirmed)

- No competitor found ships the combination: cross-kind catalog +
  compatibility graph + per-claim evidence/unknowns + offline local
  audit/firewall + decision lock (prior plan verdict, unchanged).
- Install-time malware blocking, runtime MCP guardrails, autonomous fix
  PRs, hosted execution: all **conflict**. Correct posture is composition
  (setup packs recommend `sfw`, `mcp-scan`, Context7) per prior plan P3,
  not construction.

## Top 5 build-next recommendations (tied to existing assets)

1. **`vet_mcp` description-quality dimensions (TDQS-style, per-dimension
   evidence).** Extend `vet-mcp.ts` with deterministic checks over
   caller-supplied tool definitions: description presence/clarity signals,
   parameter descriptions, `outputSchema` presence, annotation honesty vs
   record permissions. No aggregate score. Uses the existing canonical-JSON
   fingerprint code. (Table #2; asset: `vet_mcp`.)
2. **Wire `LockToolPin` into StackLock v2 + drift.** `vet-mcp.ts:26-29`
   already designs this; emit per-tool fingerprints from consented
   handshake records and check drift in `audit --lock`. (Table #4; asset:
   `vet_mcp` + lock.)
3. **Per-version enrichment: publish date, install-script presence,
   maintainer/publisher change diff for the top-500 target set.** Feeds
   existing `firewall.ts` policy inputs (`age_days`, `published_at`,
   `install_scripts`) that currently starve for data. Add per-field as-of
   dates so stale fields downgrade verdicts honestly. (Table #3; assets:
   firewall + perfect tiers — make these fields tier predicates so tier
   movement measures the work.)
4. **Optional offline OSV snapshot distribution.** Bundle a dated OSV
   ecosystem DB alongside the catalog SQLite (same signed-delta channel),
   so `audit` can match advisories with zero egress — mirroring
   OSV-Scanner's `--offline` semantics. (Table #1/#5; assets: firewall +
   audit/SBOM.)
5. **Delta-engine upgrade tripwires.** In `upgrade_plan`/`get_version_delta`
   output, flag licence tightening, EOL-major crossing, and
   deprecation/rename along the tracked-major path, with evidence ids —
   text-only diff snippet, no PR creation. (Table #9 subset; asset: delta
   engine, `version.ts`.)

## Sources

Web (20: 17 re-verified or secondary 2026-12-13, 3 carried C12):

1. https://www.smithery.ai/future — P13, Smithery shutdown notice (`8855e83d`)
2. https://socket.dev/features/firewall — P13 (`ea3abd42`)
3. https://docs.socket.dev/docs/socket-firewall-free — P13 (`ea3abd42`)
4. https://docs.socket.dev/docs/sfw-block-installs — P13 (`ea3abd42`)
5. https://google.github.io/osv-scanner/usage/offline-mode/ — P13 (`de0e66d6`)
6. https://tdqs.dev/spec/1.0 — P13 (`c61cac21`)
7. https://glama.ai/blog/2026-04-03-tool-definition-quality-score-tdqs — P13 (`c61cac21`)
8. https://www.skills.sh/audits — P13 (`4f2af903`)
9. https://github.com/snyk/agent-scan — P13 (`4f2af903`)
10. https://snyk.io/blog/toxicskills-malicious-ai-agent-skills-clawhub/ — P13-vendor (`4f2af903`)
11. https://snyk.io/blog/evo-remediation-agent-open-preview/ — P13 (`a44e0d1d`)
12. https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-code/manage-code-vulnerabilities/fix-code-vulnerabilities-automatically — P13 (`a44e0d1d`)
13. https://docs.litellm.ai/docs/mcp_guardrail — P13 (`d1767f48`)
14. https://context7.com/docs/docs7/plans — P13 (`3d701c05`)
15. https://deepwiki.com/upstash/context7/18-plans-and-pricing — S13 (`3d701c05`)
16. https://mcpize.com/alternatives — S13 (`ddf88fc5`)
17. https://tanod.dev/learn/how-mcp-directories-score-servers.html — S13 (`c61cac21`)
18. https://www.sonatype.com/products/sonatype-guide/agentic-dependency-management — C12 (prior plan, 2026-12-12)
19. https://invariantlabs-ai.github.io/docs/mcp-scan/ — C12 (prior plan, 2026-12-12)
20. https://docs.deps.dev/ — C12 (prior plan, 2026-12-12)

Local (8):

21. `docs/system/overview.md` — boundary
22. `docs/plans/competitor-analysis-agent-gate.md` — prior matrix/plan
23. `docs/plans/ROADMAP.md` — competitor table, tiers, out-of-scope
24. `prompt.md` lines 38-42 and 616-707 — product direction
25. `docs/plans/perfect-record-factory.md` — tier definitions/counts
26. `packages/catalog-core/src/firewall.ts` — firewall inputs/policy
27. `packages/catalog-core/src/vet-mcp.ts` — vetting core, `LockToolPin`
28. `packages/catalog-core/src/version.ts` — delta engine

Total: 28 sources (20 web + 8 local). Unverified items are labelled U/S13
inline; vendor study figures (Snyk ToxicSkills percentages, directory
server counts, Context7 pricing) must not be reused in marketing without a
primary re-check.
