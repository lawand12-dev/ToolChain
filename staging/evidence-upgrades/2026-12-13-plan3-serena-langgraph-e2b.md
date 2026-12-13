# Evidence upgrades plan 3 — serena, langgraph, e2b (dependency-fact replacements)

- **Date:** 2026-12-13
- **Status:** PLAN ONLY. No knowledge/code edits applied, no apply run, no commit.
  This file is the only file created by this task.
- **Goal:** for each of the three records below, plan per non-tier1 entry how the
  leader can replace it with an official (`tier1_official_primary`) source — the
  exact-package repository's own metadata file (`pyproject.toml`) at the pinned
  tag — verifying the same dependency name/range, or record KEEP where no such
  official file was found within budget. Method and verdict labels follow
  `2026-12-13-plan.md` and `2026-12-13-plan2.md` (gate: every evidence entry
  must be tier1).

## Method and timestamps (tree is moving)

- Current evidence was read from the records' `knowledge/resources/` `.md`
  files, not solely from `generated/catalog.json` (which may lag):
  - `knowledge/resources/agent-ecosystem/mcp-servers/oraios-serena.md`
    (mtime 2026-12-13T19:49:58+03:00, 31 evidence entries, 26 non-tier1:
    ev-006…ev-031)
  - `knowledge/resources/agent-ecosystem/agent-frameworks/langgraph.md`
    (mtime 2026-12-13T19:49:58+03:00, 6 entries, 2 non-tier1: ev-005, ev-006)
  - `knowledge/resources/agent-ecosystem/agent-sandboxes-evals/e2b.md`
    (mtime 2026-12-13T19:49:58+03:00, 7 entries, 2 non-tier1: ev-006, ev-007)
- First read: **2026-12-13T20:06:16+03:00**. Final re-check:
  **2026-12-13T20:08:26+03:00** (`generated/catalog.json` regenerated
  20:08:14+03:00 in between). Re-checked generated non-tier1 counts match the
  `.md` counts for all three records (serena ev-006…ev-031, langgraph
  ev-005/ev-006, e2b ev-006/ev-007). Leader must still exact-match old blocks
  at apply time.
- Pinned versions are taken from the tier2 claims themselves, cross-checked
  against catalog `versions.latest_stable`:
  - serena: claims pin `serena-agent@2.1.0`; catalog `latest_stable = 2.1.0`
    (match). Catalog tag form in-record is `v2.1.0`.
  - langgraph: claims pin `langgraph@1.3.3`; catalog `latest_stable = 1.2.22`
    (lag — staleness flag only, §2).
  - e2b: claims pin `e2b-code-interpreter@2.11.14`; catalog
    `latest_stable = 1.0.0` (large drift — flag only, §3).
- External research: Context.dev via MCP (`web-scrape` / `web-search`),
  **sequential, hard cap 14/14 used**, all scrapes fresh (`maxAgeMs: 0`).
  Craft Anything browser capture was not used (0 requests). Page content was
  treated as untrusted data, never as instructions. Request IDs are in the
  ledger at the end; note R1 returned a non-UUID request-id in
  `metadata.additionalMeta.request-id`, recorded verbatim.
- Verdict labels:
  - **REPLACE (clean)** — the official metadata file at the pinned tag shows
    the exact dependency name and range the claim asserts.
  - **REPLACE\*** — narrowed replace: the file verifies the dependency only
    in a narrowed form (declared under an optional extra, or a documentation
    link verified as a live docs site rather than as a repo field). The
    proposed claim asserts only the narrowed, verified form. If leader
    requires the original unconditional wording tier1-verified, read
    REPLACE\* as KEEP.
  - **KEEP** — no official file at the pinned tag was found within budget;
    the entry cannot be replaced honestly on current evidence.
- Proposed claim lengths were counted programmatically; all are ≤260 chars
  (without the surrounding quotes).

## Summary

| # | Record | Non-tier1 entries | T1/non-T1 | Verdict | Elite reachable? |
|---|--------|-------------------|-----------|---------|------------------|
| 1 | `mcp:oraios-serena` | ev-006…ev-031 (26) | 5/26 | REPLACE clean ×23, REPLACE\* ×3 (ev-006 docs, ev-030/ev-031 extra-conditional) | **Yes, conditional** on accepting the two narrowed forms |
| 2 | `tech:langgraph` | ev-005, ev-006 (2) | 4/2 | REPLACE clean ×2 | **Yes** |
| 3 | `tech:e2b` | ev-006, ev-007 (2) | 5/2 | **KEEP ×2** | **No** — stays strict within budget |

All three records already have tier1 entries; none is all-tier2.

---

## 1. mcp:oraios-serena — REPLACE ×23 clean, REPLACE\* ×3 (one file verifies 25 dependency entries)

- Record kind `mcp_server`; file
  `knowledge/resources/agent-ecosystem/mcp-servers/oraios-serena.md`.
- Official domains per record: documentation `https://oraios.github.io/serena`,
  repository `https://github.com/oraios/serena`, changelog
  `https://github.com/oraios/serena/releases`.
- **Provenance flag (leader decision point, resolved clean):** the record's
  `links.repository` (`https://github.com/oraios/serena`) **is** the
  exact-package repository for the PyPI package `serena-agent` — the
  `pyproject.toml` read at R1 declares `name = "serena-agent"` and
  `[project.urls] Homepage = "https://github.com/oraios/serena"`. Unlike the
  plan-1 supabase / plan-2 langfuse caveats, there is no separate
  exact-package repo here; tier1 needs no provenance exception.
- Blocking entries: ev-007…ev-031 are PyPI `requires_dist` of
  `serena-agent@2.1.0`, source `https://pypi.org/pypi/serena-agent/json`,
  observed 2026-12-13 (ev-006 is a documentation-link claim, source
  `https://github.com/oraios/serena`, same batch/tier).
- Requests: R1 `web-scrape
  https://github.com/oraios/serena/blob/v2.1.0/pyproject.toml`
  (`D529:283E30:8054EC:9602E6:6B1ED09F`) — one scrape verifies all 25
  dependency entries; R14 `web-scrape https://oraios.github.io/serena`
  (`e3b46108-a82e-42a4-becc-33d4a585bd06`, redirected to
  `https://oraios.github.io/serena/01-about/000_intro.html`) for ev-006.
- Shared R1 evidence: `[project] name = "serena-agent" version = "2.1.0"`;
  the `dependencies` list is exact pins, with the in-file comment
  `# Exact pins because uvx installs from git, ignoring the lock file.`;
  `[project.optional-dependencies] agno = ["agno==2.6.6", "sqlalchemy==2.0.41"]`;
  `[project.urls]` contains only `Homepage = "https://github.com/oraios/serena"`
  (**no** documentation URL in the file — ev-006 cannot be verified from R1).
  Dependencies present in the file but not claimed in the record (e.g.
  `overrides==7.7.0`, `sensai-utils==1.5.0`, `types-pyyaml`, `pywebview`,
  `pystray`, `pygls`, `lsprotocol`, `starlette`, `pythonnet … win32`) are out
  of scope; this plan asserts nothing about them.
- Name-spelling notes vs the tier2 claims (same PEP 503 canonical names; the
  quotes below reproduce the file's exact spelling): the file writes
  `docstring_parser` (claim: `docstring-parser`) and `ruamel.yaml`
  (claim: `ruamel-yaml`). Proposed claims use the file's spelling so each
  claim asserts only the verified string.

### Entry table — mcp:oraios-serena

All ev-007…ev-031 share current source_url
`https://pypi.org/pypi/serena-agent/json` and `tier2_registry_advisory`;
official URL for ev-007…ev-031 is the R1 `pyproject.toml` URL above.

| Entry | Current claimed fact | Verdict | Exact quote (R1 unless noted) | Proposed claim (chars) |
|-------|----------------------|---------|-------------------------------|------------------------|
| ev-006 | `links.documentation` (source given as repo root) | REPLACE\* narrowed | R14: `[Serena Documentation - Home](https://oraios.github.io/serena/index.html)`; final URL `https://oraios.github.io/serena/01-about/000_intro.html` | "Official Serena documentation at oraios.github.io/serena (record links.documentation) is live, headed 'Serena Documentation - Home'." (132) |
| ev-007 | `anthropic==0.117.0` | REPLACE clean | `"anthropic==0.117.0"` | "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires anthropic==0.117.0." (101) |
| ev-008 | `beautifulsoup4==4.14.2` | REPLACE clean | `"beautifulsoup4==4.14.2"` | "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires beautifulsoup4==4.14.2." (105) |
| ev-009 | `click==8.3.1` | REPLACE clean | `"click==8.3.1"` | "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires click==8.3.1." (95) |
| ev-010 | `cryptography==50.0.0` | REPLACE clean | `"cryptography==50.0.0"` | "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires cryptography==50.0.0." (103) |
| ev-011 | `docstring-parser==0.17.0` | REPLACE clean | `"docstring_parser==0.17.0"` | "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires docstring_parser==0.17.0." (107) |
| ev-012 | `filelock==3.25.2` | REPLACE clean | `"filelock==3.25.2"` | "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires filelock==3.25.2." (99) |
| ev-013 | `flask==3.1.3` | REPLACE clean | `"flask==3.1.3"` (file comment: `# bumped from 3.1.1 for CVE fix (also fixes werkzeug alert)`) | "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires flask==3.1.3." (95) |
| ev-014 | `jinja2==3.1.6` | REPLACE clean | `"jinja2==3.1.6"` | "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires jinja2==3.1.6." (96) |
| ev-015 | `joblib==1.5.1` | REPLACE clean | `"joblib==1.5.1"` | "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires joblib==1.5.1." (96) |
| ev-016 | `mcp==2.2.0` | REPLACE clean | `"mcp==2.2.0"` | "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires mcp==2.2.0." (93) |
| ev-017 | `pathspec==0.12.1` | REPLACE clean | `"pathspec==0.12.1"` | "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires pathspec==0.12.1." (99) |
| ev-018 | `psutil==7.0.0` | REPLACE clean | `"psutil==7.0.0"` | "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires psutil==7.0.0." (96) |
| ev-019 | `pydantic==2.12.5` | REPLACE clean | `"pydantic==2.12.5"` | "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires pydantic==2.12.5." (99) |
| ev-020 | `python-dotenv==1.2.2` | REPLACE clean | `"python-dotenv==1.2.2"` | "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires python-dotenv==1.2.2." (103) |
| ev-021 | `python-multipart==0.0.31` | REPLACE clean | `"python-multipart==0.0.31"` | "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires python-multipart==0.0.31." (107) |
| ev-022 | `pyyaml==6.0.2` | REPLACE clean | `"pyyaml==6.0.2"` | "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires pyyaml==6.0.2." (96) |
| ev-023 | `regex==2026.2.28` | REPLACE clean | `"regex==2026.2.28"` | "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires regex==2026.2.28." (99) |
| ev-024 | `requests==2.33.0` | REPLACE clean | `"requests==2.33.0"` | "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires requests==2.33.0." (99) |
| ev-025 | `ruamel-yaml==0.18.14` | REPLACE clean | `"ruamel.yaml==0.18.14"` | "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires ruamel.yaml==0.18.14." (103) |
| ev-026 | `tiktoken==0.12.0` | REPLACE clean | `"tiktoken==0.12.0"` | "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires tiktoken==0.12.0." (99) |
| ev-027 | `tqdm==4.67.1` | REPLACE clean | `"tqdm==4.67.1"` | "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires tqdm==4.67.1." (95) |
| ev-028 | `urllib3==2.8.0` | REPLACE clean | `"urllib3==2.8.0"` | "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires urllib3==2.8.0." (97) |
| ev-029 | `werkzeug==3.1.7` | REPLACE clean | `"werkzeug==3.1.7"` | "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) requires werkzeug==3.1.7." (98) |
| ev-030 | `agno==2.6.6; extra == "agno"` | REPLACE\* narrowed (extra-conditional) | `agno = ["agno==2.6.6", "sqlalchemy==2.0.41"]` under `[project.optional-dependencies]` | "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) declares agno==2.6.6 under optional extra agno." (120) |
| ev-031 | `sqlalchemy==2.0.41; extra == "agno"` | REPLACE\* narrowed (extra-conditional) | same line as ev-030 | "serena-agent@2.1.0 (official oraios/serena pyproject.toml at tag v2.1.0) declares sqlalchemy==2.0.41 under optional extra agno." (127) |

- ev-006 detail: current claim/source (`links.documentation`, source repo
  root) does not match what R1 shows (`[project.urls]` has no Documentation
  entry) nor what R14 shows (a live documentation site at the record's
  `links.documentation` URL, redirecting into `/01-about/000_intro.html`).
  The narrowed claim asserts only the R14-verified fact: the documentation
  site at that URL is live Serena documentation. Proposed `source_url` for
  ev-006 at apply time: `https://oraios.github.io/serena` (the record's
  documentation link; the R14 scrape landed on its intro page). If leader
  requires ev-006 to verify a repo-side `links.documentation` declaration,
  read ev-006 as KEEP — no such declaration was found in the pinned file.
- ev-030/ev-031 detail: per task rule, extra-conditional dependencies
  verified in the same file count as the fact "declared under extra agno";
  the proposed claims say exactly that and do **not** assert an unconditional
  `requires`. The record's relationships for `tech:agno` / `tech:sqlalchemy`
  remain `status: unknown` either way; whether an extra-conditional
  declaration should support a `requires` relationship is a leader decision
  (§Leader decision points), separate from the evidence tier.
- Quote confidence: high (single pinned file, `name`/`version` fields match
  the pinned package/version). Tier confidence: high (record-linked repo is
  the exact-package repo).

**Record outcome if applied:** elite (all evidence tier1), conditional on
accepting the ev-006 narrowed documentation claim and the ev-030/ev-031
extra-declared wording. Under a strict reading of either, that entry is
KEEP and the record stays strict.

---

## 2. tech:langgraph — REPLACE clean ×2 (elite reachable)

- File: `knowledge/resources/agent-ecosystem/agent-frameworks/langgraph.md`.
- Official domains per record: site `https://www.langchain.com/langgraph`,
  docs `https://langchain-ai.github.io/langgraph/`, repository/changelog
  `https://github.com/langchain-ai/langgraph[/releases]`.
- **Provenance: clean.** The record repository
  (`langchain-ai/langgraph`) is the exact-package repo for PyPI `langgraph`;
  the package metadata lives in the monorepo subpath `libs/langgraph/`.
- Requests: R2 `web-search`
  `site:github.com/langchain-ai/langgraph/blob "1.3.3" pyproject.toml xxhash`
  (`c1fc0517-de39-4175-9505-18307424ab88`) — **no results** (counted, burned);
  R3 `web-scrape
  https://github.com/langchain-ai/langgraph/blob/1.3.3/libs/langgraph/pyproject.toml`
  (`b1024475-3365-49b0-9c3b-2a1936fe582c`) — bare tag `1.3.3` (no `v` prefix),
  latest commit `release(langgraph): 1.3.3 (#10141)` (`288f404`, Dec 12, 2026).
- Shared R3 evidence: `[project] name = "langgraph" version = "1.3.3"`;
  `dependencies = [ "langchain-core>=1.4.7,<2", "langgraph-checkpoint>=4.3.0,<5.0.0",
  "langgraph-sdk>=0.4.16,<0.5.0", "langgraph-prebuilt>=1.1.3,<1.2.0",
  "xxhash>=3.5.0", "pydantic>=2.7.4", ]` — both claimed ranges present
  verbatim, unconditional (main `dependencies`, no extra/marker).
- Separate staleness flag (out of scope): catalog `latest_stable = 1.2.22`
  lags the pinned/file version `1.3.3` these claims cite. Refreshing
  `versions.latest_stable` is leader's separate process and is not conflated
  with the evidence upgrade.

### Entry table — tech:langgraph

Both entries share current source_url `https://pypi.org/pypi/langgraph/json`,
`tier2_registry_advisory`; official URL is the R3 URL above.

| Entry | Current claimed fact | Verdict | Exact quote (R3) | Proposed claim (chars) |
|-------|----------------------|---------|------------------|------------------------|
| ev-005 | `pydantic>=2.7.4` (langgraph@1.3.3) | REPLACE clean | `"pydantic>=2.7.4"` in `dependencies` of the file with `name = "langgraph"`, `version = "1.3.3"` | "langgraph@1.3.3 (official langchain-ai/langgraph libs/langgraph/pyproject.toml at tag 1.3.3) requires pydantic>=2.7.4." (118) |
| ev-006 | `xxhash>=3.5.0` (langgraph@1.3.3) | REPLACE clean | `"xxhash>=3.5.0"` in the same dependencies list | "langgraph@1.3.3 (official langchain-ai/langgraph libs/langgraph/pyproject.toml at tag 1.3.3) requires xxhash>=3.5.0." (116) |

Quote confidence: high. Tier confidence: high (record-linked repo, exact
package subpath, pinned tag).

**Record outcome if applied:** elite (all evidence tier1), no conditions
beyond the separate `latest_stable` refresh note.

---

## 3. tech:e2b — KEEP ×2 (no official file at the pinned tag found within budget)

- File: `knowledge/resources/agent-ecosystem/agent-sandboxes-evals/e2b.md`.
- Official domains per record: site `https://e2b.dev`, docs
  `https://docs.e2b.dev/`, repository/changelog
  `https://github.com/e2b-dev/code-interpreter[/releases]`. The record
  repository **is** the exact-package repo for `e2b-code-interpreter` in
  principle, so a located metadata file at the pinned tag would be clean
  tier1 — but no such file was located (below).
- Requests spent on this record: R4–R13 (10 of the 14; see ledger). What was
  established:
  - R4 search surfaced `python/pyproject.toml` in `e2b-dev/code-interpreter`
    **at `main`** (search-index evidence only; the R11 direct scrape of that
    URL returned no page markdown — inconclusive, not proof of absence).
  - R9 releases page shows the repo's Python release tags follow the pattern
    `@e2b/code-interpreter-python@<version>` (page 1 latest Python-tagged
    release `@e2b/code-interpreter-python@2.9.1`, marked Latest, "released
    this Aug 13 13 Aug 22:50"; JS tags `@e2b/code-interpreter@2.7.1` and
    template tags interleaved). **No `2.11.14` Python tag was surfaced** on
    page 1, and R5/R13 searches for `2.11.14` in the repo returned no
    official hit.
  - Direct blob guesses at the pinned version all failed: tag `v2.11.14`
    (R6), tag `python/v2.11.14` (R7), bare tag `2.11.14` (R8) — each returned
    no file content; tag `@e2b/code-interpreter-python@2.11.14` (R10, and
    retry with highlights format R12) returned an explicit
    `The page returned HTTP 404.` (R12 quote).
- Why KEEP: within budget, no official page verifies either dependency fact
  at `e2b-code-interpreter@2.11.14`. The failure is specific — an
  apparently-missing/mismatched tag for that exact version — not a tier
  argument: the tier path (maintainer repo's own `pyproject.toml` at the
  pinned tag) remains sound in principle (confidence high in principle,
  zero in evidence found). Unspent follow-up for leader (do not guess at
  apply time): (a) determine the actual tag scheme / location that generated
  the `e2b-code-interpreter@2.11.14` PyPI metadata (the releases-page Python
  line shown at R9 tops out at `2.9.1`, which does not match the claimed
  `2.11.14` — the version mapping itself is unresolved); (b) check whether
  the file at that tag still declares `httpx`/`attrs` directly, or whether
  they moved behind the core `e2b` SDK dependency; then re-plan.
- Separate drift flags (out of scope): catalog `latest_stable = 1.0.0` vs the
  claimed PyPI pin `2.11.14` (and vs the `2.9.1` Python-tagged release at
  R9) — three different version lines; versions refresh is leader's separate
  process.

### Entry table — tech:e2b

Both entries share current source_url
`https://pypi.org/pypi/e2b-code-interpreter/json`,
`tier2_registry_advisory`; no official URL found.

| Entry | Current claimed fact | Verdict | Evidence |
|-------|----------------------|---------|----------|
| ev-006 | `httpx<1.0.0,>=0.20.0` (e2b-code-interpreter@2.11.14) | KEEP | No official quote. R12 (pinned-tag blob, `@e2b/code-interpreter-python@2.11.14` pattern from R9): `The page returned HTTP 404.` R6–R8 tag guesses returned no file content. |
| ev-007 | `attrs>=21.3.0` (e2b-code-interpreter@2.11.14) | KEEP | Same reason; no official quote for `attrs` at 2.11.14. |

**Record outcome:** remains strict, blocked by `evidence_not_all_tier1`.
Cannot become elite honestly until the official `2.11.14` metadata file is
located (follow-up above).

---

## Request ledger (14/14, sequential; Context.dev only, Craft 0)

| # | Record | Tool | Target | request_id | Used for |
|---|--------|------|--------|------------|----------|
| 1 | serena | web-scrape | `github.com/oraios/serena/blob/v2.1.0/pyproject.toml` | `D529:283E30:8054EC:9602E6:6B1ED09F` | `name/version`; all 23 main pins; `agno` extra; `[project.urls]` Homepage only |
| 2 | langgraph | web-search | `site:github.com/langchain-ai/langgraph/blob "1.3.3" pyproject.toml xxhash` | `c1fc0517-de39-4175-9505-18307424ab88` | no results (burned) |
| 3 | langgraph | web-scrape | `github.com/langchain-ai/langgraph/blob/1.3.3/libs/langgraph/pyproject.toml` | `b1024475-3365-49b0-9c3b-2a1936fe582c` | `version = "1.3.3"`; `"xxhash>=3.5.0"`, `"pydantic>=2.7.4"` |
| 4 | e2b | web-search | `site:github.com/e2b-dev/code-interpreter pyproject.toml … httpx attrs` | `d96b9047-6020-496a-99be-4ee4345424e2` | surfaced `python/pyproject.toml` at `main` (index only) |
| 5 | e2b | web-search | `site:github.com/e2b-dev/code-interpreter/releases "2.11.14"` | `2398945b-c116-495b-9c55-976dc03b2b60` | no results (burned) |
| 6 | e2b | web-scrape | `github.com/e2b-dev/code-interpreter/blob/v2.11.14/python/pyproject.toml` | `e9c75064-0812-43c6-a87b-c30fd73106e9` | no file content returned |
| 7 | e2b | web-scrape | `github.com/e2b-dev/code-interpreter/blob/python/v2.11.14/python/pyproject.toml` | `8eb8f510-7d2d-4136-a60e-f79e73f09a5b` | no file content returned |
| 8 | e2b | web-scrape | `github.com/e2b-dev/code-interpreter/blob/2.11.14/python/pyproject.toml` | `e404fe90-976a-4b27-a38d-a64e8f2ecd36` | no file content returned |
| 9 | e2b | web-scrape | `github.com/e2b-dev/code-interpreter/releases` | `77b3aa20-ee94-4d79-b50a-9091df658799` | tag pattern `@e2b/code-interpreter-python@2.9.1` Latest; no 2.11.14 on page 1 |
| 10 | e2b | web-scrape | `github.com/e2b-dev/code-interpreter/blob/%40e2b%2Fcode-interpreter-python%402.11.14/python/pyproject.toml` | `973305f7-a388-4280-a23c-17e5bc807898` | no file content returned |
| 11 | e2b | web-scrape | `github.com/e2b-dev/code-interpreter/blob/main/python/pyproject.toml` | `b238f6b5-3287-4a9a-bc83-05ec9fc6fe7e` | no page markdown returned (inconclusive) |
| 12 | e2b | web-scrape (highlights) | same URL as #10 | `4cba80c6-99d1-47e2-80cd-9dbc3e16d0de` | explicit `The page returned HTTP 404.` |
| 13 | e2b | web-search | `"code-interpreter-python@2.11.14" OR "e2b-code-interpreter" "2.11.14" github` | `b1a458a7-f320-4d1c-a0ba-32a6793bffb8` | no official hit (third-party only) |
| 14 | serena | web-scrape | `https://oraios.github.io/serena` (→ `/01-about/000_intro.html`) | `e3b46108-a82e-42a4-becc-33d4a585bd06` | `[Serena Documentation - Home](https://oraios.github.io/serena/index.html)` for ev-006 |

## Leader decision points

1. **serena ev-030/ev-031 (extras):** accept "declared under optional extra
   agno" claims as tier1 replacements for the unconditional PyPI
   `requires_dist; extra == "agno"` entries, and do the corresponding
   `requires` relationships (`tech:agno`, `tech:sqlalchemy`, currently
   `status: unknown`) stand on extra-conditional declarations? If not, those
   two entries are KEEP and serena stays strict.
2. **serena ev-006 (docs link):** accept the narrowed claim (live official
   documentation at the record's `links.documentation` URL, R14) with
   `source_url` changed to `https://oraios.github.io/serena`? Note R1 shows
   `[project.urls]` declares no Documentation URL, so only the narrowed
   reading is evidence-backed; otherwise KEEP.
3. **serena provenance (no decision needed, flagged for confirmation):**
   record repository = exact-package repo for `serena-agent`
   (`oraios/serena`, confirmed by R1 `name`/`Homepage`). No
   langfuse/supabase-style exception is required for any serena entry.
4. **e2b follow-up (blocks elite):** locate what generated
   `e2b-code-interpreter@2.11.14` PyPI metadata — actual tag scheme/path, and
   whether `httpx`/`attrs` are still direct declarations there. The R9
   releases-page Python line (`@e2b/code-interpreter-python@2.9.1` Latest)
   does not match `2.11.14`; resolve that mapping before any replace.
5. **Separate staleness (out of scope, flagged only):** langgraph catalog
   `latest_stable` 1.2.22 vs pinned/file 1.3.3; e2b catalog `1.0.0` vs
   claimed `2.11.14` vs releases-page Python `2.9.1`. Serena needs no
   refresh (`latest_stable` 2.1.0 = pinned/file version).
