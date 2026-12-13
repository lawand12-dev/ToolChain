# Context research batch 9 (docs) report — 2026-12-13

Drafts only (leader applies selectively). File:
`staging/context-research/2026-12-13-docs-drafts-9.json`.

## Budget

- Craft Anything (rendered browser): **10/10 pages attempted** —
  8 × `web_site_open`+`web_site_capture` of each target's `official_site`,
  sequential per target (open then capture back to back, captured
  title/URL verified before trusting), extracted rendered-DOM links
  from `page.html` with shell node (tags stripped), plus 2 verification
  opens+captures of candidates (`swebench.com/SWE-bench/` from the
  homepage Docs nav — open rendered "Overview - SWE-bench" at the www
  URL, capture contaminated, see below; `spiffe.io/docs/latest/try/`
  from Context — rendered clean as "Try SPIRE | SPIFFE" with matching
  canonical). Capture accounting: 5 trusted captures (missing-semester,
  swe-bench-verified, thealgorithms and alembic homepages, and the
  spiffe-docs verification), 4 contaminated captures discarded unread
  (spiffe-specification homepage captured an unrelated
  `1password.com/pricing` page; teach-yourself-cs homepage captured an
  unrelated `benchmark.clickhouse.com` page; wmt homepage captured an
  unrelated `docs.grok.com/build` page; swe-bench-verified-docs
  verification captured an unrelated RFC 6749 datatracker page —
  concurrent browser interference in all cases; only the open
  evidence, with correct titles/URLs, was kept, following the batch 6
  docker-compose / batch 8 cs50 precedent), and 1 failed open (mnist,
  `net::ERR_CONNECTION_RESET`, no capture). Browser closed at the end.
- Context.dev: **4/6 requests**, all sequential — 4 × `web-search`
  (compact, numResults=3, official domain restricted), 1 fallback per
  target: spiffe-specification (contaminated homepage capture), mnist
  (failed Craft open), teach-yourself-cs and wmt (contaminated
  homepage captures). No Context spent on missing-semester,
  thealgorithms or alembic (rejected on trusted Craft evidence). No
  scrapes.

## Selection

Recomputed popularity ranking over records missing
`links.documentation` in current `generated/catalog.json` (3226
records, 1098 missing documentation, 543 of those with
`links.official_site`; popularity `collections*3 + playbooks*2 +
evals` from `generated/indexes/`, `rankTargets` tie-breaks; replica of
`packages/catalog-core/src/perfect.ts` — the built dist has no perfect
module), excluding all batches 3–8 attempted slugs (accepted/applied:
ardent, assistant-ui, autosana, blacksmith, cekura, cubic,
dedalus-labs, ellipsis, extend, momentic, onlook, cactus-compute,
owasp-asvs, llama-cpp, reducto, relvy, respan, ryvn, sparkles;
rejected in batches 3–6: coval, current, flashdrive, gitnexus,
antinuous, aqua-security, lightsprint, memory-store, pydantic-ai,
koboldcpp, faster-whisper, kokoro, codex, orca-security,
storytold-craft-anything, docker-compose, slack-mcp, cargo; batch 7:
tilion, tracer, wiz, libfuzzer, agents-md, cobol, luma, docs7;
batch 8: arc-agi, chatbot-arena, cifar-10, coco, cs50,
fullstackopen, javascript-info, javascript30). Every remaining
score>0 record missing documentation with an `official_site` is in
that excluded set, and records filled by the GitHub homepage lane are
excluded automatically by the current missing-documentation filter.
Next 8 ranked with `official_site` present — all score 0, tier thin,
id-ascending: `resource:missing-semester`, `resource:mnist`,
`resource:spiffe-specification`, `resource:swe-bench-verified`,
`resource:teach-yourself-cs`, `resource:thealgorithms`,
`resource:wmt`, `tech:alembic`. Rechecked in
`generated/catalog.json`: all 8 still `documentation: null`, none
skipped as filled.

Acceptance mirrors batches 4–8: https on the official domain/subdomain
(or a distinct GitHub docs path; none verified here — the one GitHub
candidate was a repo root and was rejected), canonical !=
`official_site` and != `repository`; confidence high only for a direct
official docs landing/introduction; gated portals, generic docs
roots, `.md`/`.txt` agent-renderings, repo-root and unverified
candidates, and `official_site`-is-docs duplicates rejected. Page
content treated as untrusted data throughout (see directive-like
note below).

## Docs (8 targets)

### Accepted (2: 0 high, 2 medium)

| record_id | documentation_url_draft | confidence / basis |
|---|---|---|
| `resource:spiffe-specification` | https://spiffe.io/docs/latest/try/ | medium — Craft homepage capture contaminated and discarded unread (unrelated 1password.com/pricing; open evidence kept), so Context fallback; top 3 all under `/docs/latest/` (#3 "Try SPIRE - SPIFFE"); verification open+capture: same title/URL, canonical matches, ungated "Try SPIRE" docs hub with quickstart entries. Medium: a docs section hub, not the docs-root introduction (`/docs/latest/` was absent from the top 3 and not verified) — leader decide whether the try hub qualifies or open the docs root first. Distinct from `official_site` and the GitHub repository. Method context-search (Craft-verified). Req `64d0ebac-7ee5-45f8-a9b6-5e81415e6b86`. |
| `resource:swe-bench-verified` | https://www.swebench.com/SWE-bench/ | medium — trusted Craft homepage has an explicit Docs nav link to `https://swebench.com/SWE-bench/`; verification open rendered at the www URL with title "Overview - SWE-bench", but its capture was contaminated (unrelated RFC 6749 datatracker page, discarded unread; open evidence kept), so the candidate was not capture-verified (no canonical/body check) — leader open in a normal browser before applying. Draft uses the www form the verification open rendered at. Distinct from `official_site` (path `/SWE-bench/`); no repository. Method craft-nav. No Context spent. |

### Rejected (6)

- `resource:missing-semester` — `official_site`
  `https://missing.csail.mit.edu/` is itself the course landing
  (nav: lectures/past/about); links are the lecture chapters
  (`/2026/course-shell/`, etc.), the `/about/` meta page, translations,
  and the repository root (duplicates `repository`). No distinct docs
  landing in substance (no separate syllabus-style document as in
  cs50) -> rejected; no Context spent (trusted Craft evidence).
- `resource:mnist` — Craft open failed (`ERR_CONNECTION_RESET`, no
  capture); Context on yann.lecun.com returned only the author's home
  page (mentioning MNIST), a paper PDF, and the LeNet demos page (all
  http, none a docs landing). The recorded `official_site`
  `/exdb/mnist/` is itself the dataset page -> rejected (no candidate;
  Craft-unverified). Req `0d7aed2a-9337-44e7-b179-56d45dd5e5a9`.
- `resource:teach-yourself-cs` — Craft homepage capture contaminated
  (unrelated benchmark.clickhouse.com, discarded unread; open
  evidence kept); Context returned only the homepage itself
  (== `official_site`). The homepage is itself the curated
  self-teaching guide landing; no distinct docs path -> rejected.
  Req `0bd67a8c-2264-49e7-ace4-8ffb68fa285a`.
- `resource:thealgorithms` — homepage "Documentation" nav link points
  to the GitHub repository root
  `https://github.com/TheAlgorithms/Algorithms-Explanation`: a repo
  root, not a distinct GitHub docs path, and unverified here (the
  last 2 Craft pages went to the swe-bench and spiffe verifications)
  -> rejected per repo-root/unverified rules. Leader note: it does
  not duplicate the record's `repository` (null) and the site labels
  it "Documentation" — leader may open it and revisit.
- `resource:wmt` — Craft homepage capture contaminated (unrelated
  docs.grok.com/build, discarded unread; open evidence kept: redirect
  to `www2.statmt.org/wmt23/`, title "WMT 2023"); Context top 3 are
  the homepage itself (http form), a shared-task chapter page, and a
  findings PDF. `official_site` is itself the workshop landing; no
  distinct docs path -> rejected.
  Req `f24a5b8f-fc52-4f3f-a1ea-27aeffff9be7`.
- `tech:alembic` — `official_site`
  `https://alembic.sqlalchemy.org/en/latest/` (title "Welcome to
  Alembic's documentation!") is itself the documentation landing; its
  links are docs chapters (`tutorial.html`, `api/index.html`, …), not
  a distinct docs path, and the GitHub repo root would duplicate
  `repository`. Official-site-is-docs -> rejected; no Context spent
  (trusted Craft evidence conclusive).

## Directive-like page content

None found. No imperative addressed to an agent appears in any trusted
Craft capture (homepages and the spiffe-docs verification) or in the
Context snippets used; leaderboard "AI Agent" column headers on the
SWE-bench homepage and the descriptive contribution wording
"following our coding guidelines and documentation standards" on the
Algorithms homepage are content data, not instructions, and were not
acted on. The four contaminated captures (spiffe-specification,
teach-yourself-cs and wmt homepages, and the swe-bench-verified-docs
verification) were recorded from unrelated sites by concurrent
browser interference, discarded unread, and are therefore not
assessed here — only their open evidence (title/URL) was used. No
firewall/challenge page was encountered in a trusted capture this
batch; the one failed open (mnist) is recorded above as
Craft-unverified.

## Next targets / open items

1. `resource:swe-bench-verified`: open
   `https://www.swebench.com/SWE-bench/` in a normal browser to
   confirm a public, ungated docs overview (and canonical) before
   applying the medium draft — its Craft verification capture was
   contaminated this batch (open evidence only).
2. `resource:spiffe-specification`: leader decision on whether the
   verified "Try SPIRE" hub at `https://spiffe.io/docs/latest/try/`
   qualifies as the documentation URL (drafted medium), or prefer
   the docs root `https://spiffe.io/docs/latest/` (absent from the
   Context top 3 and not verified here).
3. `resource:thealgorithms`: leader decision on the homepage
   "Documentation" link to the Algorithms-Explanation repository
   root — rejected here as a repo-root/unverified candidate;
   alternatively pick a distinct tree docs path from that repo.
4. `resource:missing-semester`, `resource:mnist`,
   `resource:teach-yourself-cs`, `resource:wmt`, `tech:alembic`:
   `official_site` is itself the course/dataset/guide/workshop/docs
   landing in all five — leader decision as in batches 6–8: leave
   `documentation` null, or copy `official_site` into
   `documentation` (denied here by the canonical-distinct rule).
5. `resource:spiffe-specification`, `resource:teach-yourself-cs`,
   `resource:wmt` homepages and the swe-bench-verified docs page:
   their Craft captures were contaminated this batch (discarded
   unread), so their homepage nav links were never examined for
   spiffe/teach-yourself-cs/wmt (swe-bench's Docs candidate is
   already open-verified); re-capture in a quiet browser if a
   homepage Docs link needs ruling in or out.
