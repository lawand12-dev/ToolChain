# QA audit #3 — sprint applies after audit #2 — 2026-12-13

Auditor: read-only subagent. No repository file edited except this report.
No apply performed, nothing committed. Audit helper scripts and logs were
kept outside the repository (`/tmp/opencode/qa3_*`). Note that
`npm run validate` regenerates `generated/catalog.json`, indexes,
`CATALOG.md`, and category READMEs by design (see Check 1).

HEAD at audit start and at audit end: `9a080eb`

All timestamps are local `+03:00` (`date -Iseconds`), as recorded at each
check. The tree was moving throughout the audit (leader applying lanes
sequentially); each check below states its own snapshot, and a final
consolidated pass at the 842-file snapshot supersedes earlier counts where
they differ.

## Tree movement during audit (important)

| Time | State |
|---|---|
| 2026-12-13T19:58:58+03:00 | `git status --short` 733 lines; knowledge diff 675 files |
| 2026-12-13T19:59:08+03:00 | status 741; knowledge diff 682 (pre-validate #1) |
| 2026-12-13T19:59:35–20:00:54+03:00 | Check 2 @ 682 files; pricing6 summaries already ≤240 in files read |
| 2026-12-13T20:01:10+03:00 | validate #2 PASS @ 682 |
| 2026-12-13T20:01:22+03:00 | report:perfect #1 @ 682, elite 132 |
| 2026-12-13T20:01:37–20:02:14+03:00 | tier1 four land (vitest, better-auth, supabase, drizzle-orm): knowledge diff 682 → 686 |
| 2026-12-13T20:02:23+03:00 | Check 4 capture @ 686 |
| 2026-12-13T20:02:27–20:02:49+03:00 | Check 5 tests + artifacts @ 686 |
| 2026-12-13T20:03:13+03:00 | validate #3 PASS @ 686 |
| 2026-12-13T20:03:25+03:00 | report:perfect #2 @ 686, elite 136 |
| 2026-12-13T20:03:30+03:00 | elite reconstruction #2 starts @ 686 list |
| 2026-12-13T20:03:25–20:04:06+03:00 | homepage3 first files (mem0, prisma, backbone, turborepo) + further lanes land |
| 2026-12-13T20:04:39+03:00 | HEAD-all classification (from `git archive HEAD` in /tmp): HEAD elite = 147 |
| 2026-12-13T20:05:23+03:00 | final pass start: status 913; knowledge diff 842 |
| 2026-12-13T20:05:31+03:00 | validate #4 PASS @ 842 |
| 2026-12-13T20:05:43+03:00 | report:perfect #3 @ 842, elite 122; Check 2 (light) @ 842 |
| 2026-12-13T20:06:56–20:07:08+03:00 | Check 4 (final) + tests re-run + artifacts @ 842; knowledge diff md5 stable |

Final stability proof: at 20:06:56+03:00 and again at 20:07:08+03:00,
`git diff -U0 -- knowledge/resources | md5sum` returned the identical
`9f3a0e03b16e9ac9e89d560357b341e8`, with `git status --short` at 915 lines
and 842 knowledge files at both polls. Re-audit is required if that md5
changes after 20:07:08+03:00.

## Verdict summary

Hard errors first:

1. **Check 1 — transient FAIL, fixed mid-audit by leader.** Validate #1 at
   19:59:08+03:00 (682-file snapshot) exited 1 with 8 schema errors:
   pricing tier `summary` over 240 chars in the just-applied pricing6 lane
   (`appwrite` tiers 0–2, `ngrok` tiers 1–3, `passbolt` tiers 0–1). By the
   Check 2 read (19:59:35+03:00 onward) the summaries had been shortened
   (all ≤240; final lengths in Check 2), and validate passes at 20:01:10,
   20:03:13, and 20:05:31+03:00. Final-snapshot verdict: **PASS**, with the
   transient failure recorded here because it was a real hard error at
   19:59:08+03:00.
2. **Check 3 (elite demotion) — FAIL (known tradeoff).** Final elite count
   is **122**, versus the 147 HEAD baseline: net **−25** (32 demoted, 7
   promoted, by direct HEAD-vs-current elite-set comparison; HEAD elite
   147 confirmed by classifying all 3226 HEAD frontmatter records). Every
   demotion's only new gap is `evidence_not_all_tier1`, caused by appended
   tier2 staging-draft evidence; every promotion's only removed gap is the
   same criterion, via tier1 evidence replacements. This needs a leader
   decision (accept elite→strict for tier2-evidence records, or change how
   staging-draft tier2 evidence interacts with the elite rule); it is not
   a schema error. At the brief-target snapshot (686 files, 20:03:25+03:00)
   elite was 136 (net −11 vs 147).
3. No knowledge-layer hard errors at the final snapshot: no invalid
   `source_tier`, no claim over 260 chars, no non-https
   `source_url`/`links.documentation`, no malformed or duplicated evidence
   id, no malformed pricing tier, no tier summary over 240 chars, no
   missing relationship target, and no duplicated `(target_id, relation)`
   pair in any audited record (Check 2, final 842-file pass; also PASS at
   the earlier 682-file pass).
4. No `http://` links and no token-shaped secrets in added lines
   (Check 4, final capture).
5. All five targeted test files pass (68/68), re-run at the final snapshot
   (Check 5).

Soft observations, not failures under the specified checks:

- No resource record exceeds the 600-line cap. One risk file:
  `knowledge/resources/ai-ml/ai-sdks-frameworks/litellm.md` at **586
  lines** (>580 risk flag, ≤600 cap). The only modified file over 600
  lines literally is a generated category README (1064 lines), which
  `build-catalog` excludes from the cap (`walkResourceFiles` skips
  `README.md`, `scripts/build-catalog.ts:138`; cap applied at
  `scripts/build-catalog.ts:494`).
- `tech:freestyle` gained `pricing.tiers` with no appended evidence entry
  in `staging/apply-reports/craft-pricing.json` (1 evidences entry across
  the 2 craft-pricing records, the stoplight one), relying on pre-existing
  pricing fields. Same pattern as audit #2; all existing evidence still
  passes Check 2.
- `tech:vitest`: tier1 replacements made it elite at the 20:03:25+03:00
  snapshot, but a later lane appended five new tier2 evidence entries
  (`source_tier` lines 173–197 in the final file), returning it to strict
  by the final snapshot — net unchanged vs HEAD (strict → strict). The
  other three brief tier1 targets (better-auth, drizzle-orm, supabase)
  are elite in the final snapshot (promoted strict → elite vs HEAD).

## Check 1 — `npm run validate` — PASS at final snapshot (transient FAIL recorded)

- Run 1, 2026-12-13T19:59:08+03:00 start, 682-file snapshot: exit **1**.
  Output (verbatim INVALID lines):

  ```
  INVALID: knowledge/resources/infrastructure-ops/cloud-hosting/appwrite.md: /pricing/tiers/0/summary: must NOT have more than 240 characters
  INVALID: knowledge/resources/infrastructure-ops/cloud-hosting/appwrite.md: /pricing/tiers/1/summary: must NOT have more than 240 characters
  INVALID: knowledge/resources/infrastructure-ops/cloud-hosting/appwrite.md: /pricing/tiers/2/summary: must NOT have more than 240 characters
  INVALID: knowledge/resources/infrastructure-ops/networking-edge/ngrok.md: /pricing/tiers/1/summary: must NOT have more than 240 characters
  INVALID: knowledge/resources/infrastructure-ops/networking-edge/ngrok.md: /pricing/tiers/2/summary: must NOT have more than 240 characters
  INVALID: knowledge/resources/infrastructure-ops/networking-edge/ngrok.md: /pricing/tiers/3/summary: must NOT have more than 240 characters
  INVALID: knowledge/resources/infrastructure-ops/secrets-config/passbolt.md: /pricing/tiers/0/summary: must NOT have more than 240 characters
  INVALID: knowledge/resources/infrastructure-ops/secrets-config/passbolt.md: /pricing/tiers/1/summary: must NOT have more than 240 characters
  ```

  The files were edited by the leader between the 19:59:16+03:00 grep
  (long summaries visible) and the 20:00:57+03:00 re-read (shortened
  summaries, all ≤240; see Check 2 lengths).
- Run 2, 2026-12-13T20:01:10+03:00 start, 682-file snapshot: exit **0**.
  `Built 3226 canonical resources + 31 problem playbooks`;
  `Reference, taxonomy, duplicate, redirect, collection, and security
  checks OK for 3226 records`. 52 non-failing duplicate-repository
  warnings (pre-existing monorepo-sharing pattern).
- Run 3, 2026-12-13T20:03:13+03:00 start, 686-file snapshot: exit **0**,
  identical OK lines, same 52 warnings.
- Run 4 (final), 2026-12-13T20:05:23+03:00 start, 842-file snapshot:
  exit **0**, identical OK lines, same 52 warnings, no INVALID lines.
- Validate regenerates `generated/catalog.json`, the 8 generated indexes,
  `CATALOG.md`, and 9 category READMEs; this is expected behaviour, not
  auditor edits. Knowledge-modified count was unchanged by runs 2–4
  (682, 686, 842 before/after respectively).

## Check 2 — Programmatic audit of modified knowledge files — PASS

Method: parsed frontmatter of every file in
`git diff --name-only -- knowledge/resources`. Two passes:

- Pass A (19:59:35–20:00:54+03:00, 682-file snapshot): catalog-id set =
  all frontmatter ids across `knowledge/` (3226) ∪ `generated/catalog.json`
  ids (3226). `source_tier` enum: `tier1_official_primary`,
  `tier2_registry_advisory`, `tier3_independent_audit`,
  `tier4_community_unverified` (`packages/catalog-schema/src/types.ts:25-29`).
- Pass B / final (20:05:43+03:00 start, 842-file snapshot): catalog-id set
  from the just-regenerated `generated/catalog.json` (3226 ids) ∪ modified
  frontmatter ids. Same field checks, plus tier `summary` ≤240.

Final-pass counts (all entries in the modified files, not only added lines):

- Files: **842** = 838 resource records with frontmatter + 4 READMEs with
  no frontmatter (`application-engineering`, `data-systems`, `foundations`,
  `infrastructure-ops` category READMEs, generated by validate).
- Evidence entries: **8003** — failures: **0**.
  - `source_tier` outside enum: 0.
  - `claim` over 260 chars (or non-string): 0.
  - `source_url` not starting `https://`: 0.
  - `id` not matching `^ev-\d+$`: 0.
  - Duplicate evidence id within a file: 0.
  - YAML parse errors: 0.
- Pricing tiers: **177 tier entries** — every entry has exactly the keys
  `name`, `price_usd_month`, `summary` (`packages/catalog-schema/src/types.ts:98`;
  price numeric or null, name/summary non-empty strings): shape failures
  **0**; tier `summary` over 240 chars: **0** at final snapshot (8 at the
  19:59:08+03:00 validate snapshot, fixed before Pass A finished reading).
- `links.documentation`: **601** non-null values — non-https: **0**.
- Relationships: **5258** entries — target id absent from the catalog-id
  set: **0**; duplicated `(target_id, relation)` pair within a record:
  **0**.
- File size: no resource record over 600 lines. Risk flag (>580, ≤600):
  `knowledge/resources/ai-ml/ai-sdks-frameworks/litellm.md` (**586
  lines**). Next largest resources: vllm.md 526, google-cloud-aiplatform.md
  490. Literal over-600 in modified set: only the generated
  `knowledge/resources/application-engineering/README.md` (1064 lines),
  excluded from `MAX_LINES` by `walkResourceFiles`
  (`scripts/build-catalog.ts:138`, cap at `:46` and `:494`).

Pass A counts at the 682-file snapshot were likewise failure-free:
6544 evidence entries, 136 tier entries, 4213 relationships, 511
documentation links, same litellm 586-line risk, same README exemption.

Lane cross-check against `staging/apply-reports/` (brief counts reproduced):

| Report | Applied | Content |
|---|---|---|
| `github-homepage.json` | 170 applied, 1 skipped | `links.documentation` (batch 1) |
| `github-homepage2.json` | 86 applied, 0 skipped | `links.documentation` (batch 2); batches 1+2 = **256** ✓ brief |
| `pypi-edges.json` | 207 records, **1645 edges**, 226 skipped | `relationships` requires-edges (batch 1) |
| `pypi-edges2.json` | 137 records, **1735 edges**, 536 skipped | batches 1+2 = 344 records, **3380 edges** ✓ brief (~3380) |
| `other-tracked.json` | 49 applied, 0 skipped | `versions.tracked_majors` ✓ brief (49) |
| `craft-pricing.json` | 2 applied | `pricing.tiers`: freestyle, stoplight ✓ brief |
| `batch6.json` | 8 applied | `pricing.tiers`: passbolt, appwrite, ngrok (pricing6); `links.documentation`/fields: reducto, relvy, respan, ryvn, sparkles (docs6) — **both applied by audit time** ✓ |
| `github-homepage3.json` | 24 applied | beyond brief scope; landed mid-audit (tree movement, see table) |

Pricing6 tier summary lengths at final snapshot (post-fix, all ≤240):
passbolt Community Edition 213 / Pro Edition 230 / Enterprise Edition 235;
appwrite Free 228 / Pro 229 / Enterprise 194; ngrok Free 231 / Hobbyist
223 / Pay-as-you-go 206 / Enterprise 153. Craft pricing at final snapshot:
freestyle Free 135 / Hobby 118 / Pro 119 / Enterprise 102 / Freestyle
Metal 166; stoplight Free 108 / Basic 224 / Startup 183 / Pro Team 239 /
Enterprise 83.

Tier1 evidence replacements: at Pass A (20:00:54+03:00 end) vitest,
better-auth, supabase, drizzle-orm were **not** in the knowledge diff; by
20:03:01+03:00 all four **were** — applied mid-audit. Final effects in
Check 3.

Sample file:line evidence (final tree):

- `knowledge/resources/infrastructure-ops/secrets-config/passbolt.md:34`
  `tiers:` (lines 34–43, shortened summaries).
- `knowledge/resources/infrastructure-ops/cloud-hosting/appwrite.md:34`
  `tiers:`; `knowledge/resources/infrastructure-ops/networking-edge/ngrok.md:32`
  `tiers:`; `knowledge/resources/agent-ecosystem/agent-sandboxes-evals/freestyle.md:32`
  `tiers:`; `knowledge/resources/application-engineering/api-protocols/stoplight.md:23`
  `tiers:`.
- `knowledge/resources/quality-security/testing-frameworks/vitest.md:173`
  first of five post-replacement tier2 `source_tier` lines (173–197);
  tier1 lines at 137–167.
- `knowledge/resources/ai-ml/ai-sdks-frameworks/litellm.md` — 586 lines
  (risk flag).
- Demoted-record first tier2 samples: `filesystem.md:165`,
  `nextjs.md:168`, `vite.md:136`, `eslint.md:166` (all
  `source_tier: tier2_registry_advisory`).

## Check 3 — Elite-count check vs 147 baseline — FAIL (elite 122 < 147, final)

Commands: `npm run report:perfect --silent` at three snapshots, all exit 0.

- 20:01:22+03:00 (682 files) verbatim:

  ```
  records 3226 as of 2026-12-13
  tiers thin 1377 core+ 1849 strict+ 1145 elite 132
  ```

- 20:03:25+03:00 (686 files, after tier1 four landed) verbatim:

  ```
  records 3226 as of 2026-12-13
  tiers thin 1377 core+ 1849 strict+ 1145 elite 136
  ```

  Top targets then showed `#2 tech:vitest tier=elite` and
  `#3 tech:drizzle-orm tier=elite` (gaps `-`).
- Final, 20:05:43+03:00 (842 files) verbatim:

  ```
  records 3226 as of 2026-12-13
  tiers thin 1375 core+ 1851 strict+ 1170 elite 122
  ```

**Elite = 122 at final snapshot, below the 147 floor: FAIL / flagged.**
Net vs baseline: **−25**.

Baseline reconstruction (independent Python replica of `classifyRecord`,
`packages/catalog-core/src/perfect.ts:46-88`):

- HEAD elite total = **147**, computed directly by classifying all 3226
  HEAD frontmatter records (extracted via `git archive HEAD` to /tmp;
  HEAD tiers: thin 1534, core 632, strict 913, elite 147) — exactly the
  brief baseline. Replica cross-checked against `generated/catalog.json`
  at each snapshot (identical tier histograms).
- Final snapshot (generated catalog regenerated by validate #4 at
  20:05:31+03:00): demoted elite → non-elite **32**, promoted → elite
  **7**, net −25; 147 − 25 = 122 ✓.
- Every demotion: HEAD gaps `[]` → current gaps exactly
  `[evidence_not_all_tier1]` (`perfect.ts:78-83`), tier landing at
  `strict`. Every promotion: HEAD gaps exactly `[evidence_not_all_tier1]`
  → current gaps `[]` (tier1 evidence replacements).

Demoted records (32), final snapshot. First tier2 line verified for the
14 from the 686-snapshot reconstruction and sampled for later lanes
(above); mechanism identical for all 32 (HEAD gaps `[]` → only
`evidence_not_all_tier1`):

`mcp:filesystem`, `mcp:upstash-context7`, `plugin:cline`,
`plugin:continue`, `plugin:oh-my-claudecode`, `resource:create-turbo`,
`tech:arize-phoenix`, `tech:bruno`, `tech:cypress`, `tech:docusaurus`,
`tech:dspy`, `tech:duckdb`, `tech:e2b`, `tech:eslint`, `tech:fastify`,
`tech:hoppscotch`, `tech:httpie`, `tech:langchain`, `tech:langgraph`,
`tech:llama-index`, `tech:mkdocs-material`, `tech:nextjs`,
`tech:promptfoo`, `tech:pulumi`, `tech:puppeteer`, `tech:pydantic`,
`tech:selenium`, `tech:skills-cli`, `tech:snyk-cli`, `tech:spec-kit`,
`tech:transformers`, `tech:vite`.

Promoted records (7), final snapshot (all HEAD `[evidence_not_all_tier1]`
→ current `[]`): `tech:backbone`, `tech:better-auth`,
`tech:drizzle-orm`, `tech:mem0`, `tech:prisma`, `tech:supabase`,
`tech:turborepo`. Of the brief's tier1 four, better-auth/drizzle-orm/
supabase are in this list; vitest is not (elite at 20:03:25+03:00, back
to strict at final after later tier2 appends; strict → strict vs HEAD,
so neither demoted nor promoted). `tech:langfuse` (elite at HEAD) remains
elite at final (tier1 replacements applied mid-audit; its tail evidence
lines 199–223 are all `tier1_official_primary` in the final file).

Note on scope growth: demotions/promotions beyond the brief's named lanes
entered via lanes applied mid-audit (homepage3 and other applies between
20:03:25+03:00 and 20:05:23+03:00, taking the knowledge diff 686 → 842).
The demotion mechanism is generic: any elite record receiving a tier2
staging-draft evidence entry demotes to strict by construction.

## Check 4 — Added-line greps (tokens + http://) — PASS

Final capture at 2026-12-13T20:06:56+03:00, 842-file snapshot:
`git diff -U0 -- knowledge/resources` (52706 lines; md5
`9f3a0e03b16e9ac9e89d560357b341e8`, identical on re-poll at 20:07:08+03:00)
and full `git diff -U0` (265230 lines; md5
`7fb2293599b10f0ff3313dccd261a457`).

Added lines: knowledge diff **46854**, full diff **180094**.

- Added `http://` URLs: **0** in both captures (therefore also 0 in any
  links field; Check 2 additionally verifies every `links.documentation`
  value in modified files is https).
- `gho_` tokens (raw and `gho_[A-Za-z0-9]{10,}`): **0**.
- `sk-proj` (raw and token-shaped): **0**.
- `AKIA` (raw and `AKIA[0-9A-Z]{16}`): **0**.
- Refined `sk-` token pattern `(?<![A-Za-z0-9_-])sk-[A-Za-z0-9_-]{8,}`:
  **0** in both captures.
- Raw `sk-` substring lines (686-snapshot capture, for transparency): 5
  in the knowledge diff, all inside `flask-sqlalchemy` names/URLs
  (e.g. `https://flask-sqlalchemy.readthedocs.io`,
  `Flask-SQLAlchemy@3.1.1`) — not credentials.

An earlier capture at 20:02:23+03:00 (686 files; knowledge added lines
38460) gave identical zero counts.

## Check 5 — Targeted tests and tsc artifacts — PASS

All five requested files present (none skipped). Combined run
2026-12-13T20:02:27+03:00 (686-file snapshot): `npx vitest run
scripts/draft-github-homepage-docs.test.ts
scripts/draft-pypi-dependency-edges.test.ts
scripts/draft-other-tracked.test.ts scripts/draft-crates-versions.test.ts
scripts/apply-staging-drafts.test.ts` — exit **0**, `Test Files 5 passed
(5)`, `Tests 68 passed (68)`. Re-run at the final snapshot
2026-12-13T20:07:07+03:00 (842 files): exit **0**, identical totals
(5 files, 68 tests).

Per-file counts (each file run individually at 20:02:33–20:02:43+03:00,
identical totals):

| File | Result |
|---|---|
| `scripts/draft-github-homepage-docs.test.ts` | 10 passed (10) |
| `scripts/draft-pypi-dependency-edges.test.ts` | 17 passed (17) |
| `scripts/draft-other-tracked.test.ts` | 16 passed (16) |
| `scripts/draft-crates-versions.test.ts` | 8 passed (8) |
| `scripts/apply-staging-drafts.test.ts` | 17 passed (17) |

tsc artifacts beside sources: **0** at final snapshot
(2026-12-13T20:06:58+03:00). `git status --porcelain
--untracked-files=all` contained no `*.js` or `*.d.ts` entries, and a
filesystem scan for `*.js`/`*.d.ts` files with a same-stem `.ts` sibling
(excluding `node_modules/`, `dist/`, `coverage/`, `.git/`) found 0. Same
result at the 20:02:48+03:00 poll. Nothing was deleted by this audit.

## Counts audited

- Validate runs: 4 (682-file FAIL, then PASS at 682, 686, and 842 files);
  3226 records each time.
- Knowledge files programmatically audited: 682 (Pass A) and 842 (final
  pass; 838 records + 4 README files).
- Evidence entries checked (final): 8003. Pricing tier entries: 177.
  Relationships: 5258. Documentation links: 601.
- Elite classifications: HEAD all-records replica (3226 records, elite
  147) vs final generated catalog (elite 122; 32 demoted, 7 promoted, all
  solely via `evidence_not_all_tier1`).
- Diff greps (final): 46854 added lines in the knowledge diff, 180094 in
  the full diff (raw + refined token patterns, `http://`).
- Tests: 68 across 5 files, all passing, at both the 686- and 842-file
  snapshots, plus 5 identical per-file runs.
- Final tree state: HEAD `9a080eb`, knowledge diff 842 files, diff md5
  `9f3a0e03b16e9ac9e89d560357b341e8` stable 20:06:56–20:07:08+03:00;
  status 915 lines at last poll. Tree was still moving during the audit;
  re-audit if that md5 changes.
