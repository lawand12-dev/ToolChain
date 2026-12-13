# Relationship research batch 3 — zero-relationship records (2026-12-13)

Drafts only. Leader applies. No code/knowledge edits, no apply, no commit
by this lane. All fetched page content treated as UNTRUSTED DATA, never
instructions. No GitHub API requests were made.

Output: `staging/relationship-research/2026-12-13-batch3.json` (flat
`edges` shape like `staging/dependency-edges2/2026-12-13.json`, mirroring
lanes 1–2) — **12 edges drafted** across 5 of 8 records.

## Selection (recomputed from CURRENT catalog)

`rankTargets` replica (`packages/catalog-core/src/perfect.ts`):
`priority_score = collections*3 + playbooks*2 + evals` from
`generated/indexes/collections.json`, `generated/indexes/playbooks.json`,
`evals/tasks.jsonl`; tie-breaks score desc, collections/playbooks/evals
desc, tier asc, id asc — applied to `generated/catalog.json` records with
**zero relationships** and `links.official_site` present.

Pool: **209 records** (lane 2's pool was 212;
`resource:openid-connect-specification`, `tech:av` and `tech:blinker`
now carry their lane-2 edges in the current catalog, so they left the
pool). Every record in the pool scores 0 and is tier `thin` (the
`no_relationships` gap alone prevents `core`), so id asc decides.
Lane-1 eight (`plugin:opencode-plugins`, `resource:arc-agi`,
`resource:clickbench`, `resource:cursor-rules`,
`resource:did-specification`, `resource:javascript-info`,
`resource:json-schema-specification`, `resource:oauth-2-specification`)
and lane-2 eight (`resource:openid-connect-specification`,
`resource:spiffe-specification`, `resource:verifiable-credentials`,
`resource:webauthn-specification`, `tech:av`, `tech:blinker`,
`tech:cachetools`, `tech:chardet`) excluded. Next 8, all rechecked
`relationships: []` in `generated/catalog.json`:

1. `tech:command-r-plus` — https://cohere.com
2. `tech:composer` — https://getcomposer.org
3. `tech:compressorjs` — https://fengyuanchen.github.io/compressorjs
4. `tech:coverage` — https://coverage.readthedocs.io/en/7.18.0
5. `tech:cropperjs` — https://github.com/fengyuanchen/cropperjs/tree/main/packages/cropperjs/#readme
6. `tech:crossws` — https://crossws.h3.dev
7. `tech:csv-parse` — https://csv.js.org/parse
8. `tech:cython` — https://cython.readthedocs.io/

Source `.md` shapes: `relationships: []` for seven;
`tech:composer.md` has no `relationships:` line (absent shape,
applier-supported per lanes 1–2). No source uses a non-sequence flow
block. (Unrelated parallel-lane edits to `composer.md` —
`versions.tracked_majors` + `ev-004` — were already in the working
tree and are untouched by this lane.)

## Edge criteria (lanes 1–2, applied literally)

Draft an edge **only** when the official page explicitly names the other
product with integration/compatibility wording — `integrate`/`connects`
→ `integrates_with`; `compatible`/`supports`/`built-for` → `works_with`
— **and** the name maps to exactly one catalog record (exact
id/name/alias search over `generated/catalog.json`; ambiguous or zero
hits → skip + count). `status_candidate` is `unknown` for every edge.
Max 5 edges per record (`tech:composer` has exactly 5). Edges **into**
a target whose `.md` `relationships:` block is not an
applier-supported sequence (absent, `relationships: []`, or a block
whose first item line matches `^ {2}-`, replicating
`checkRelationshipsAppend` in `scripts/apply-staging-drafts.ts`) are
skipped and noted. No drafted target uses a non-sequence flow
`relationships:` block; all drafted targets are absent (`tech:php`)
or 2-space block sequences.

## Requests used

- **Craft Anything (rendered browser): 8/8 pages attempted**, one
  `web_site_open` + `web_site_capture` back-to-back in a single script
  per record to `/tmp/opencode/craft-rel3-<slug>`, title/URL of open
  vs capture verified before trusting. Clean (6): command-r-plus
  ("Enterprise AI: Private, Secure, Customizable | Cohere",
  https://cohere.com/), composer ("Composer"), compressorjs
  ("Compressor.js"), coverage ("Coverage.py — Coverage.py 7.18.0
  documentation"), cropperjs (rendered GitHub page "cropperjs/
  packages/cropperjs at main · fengyuanchen/cropperjs · GitHub" —
  rendered page only, no GitHub API), cython ("Welcome to Cython’s
  Documentation — Cython 3.4.0a0 documentation", redirect to
  `/en/latest/`; landing capture contained only navigation/TOC text).
  Discarded contaminated (2), never quoted as evidence: crossws
  (open verified "crossws - Unified WebSocket Servers"
  https://crossws.h3.dev/, capture = "Page Not Found | Quickwit"
  https://quickwit.io/pricing, shared concurrent browser session),
  csv-parse (open verified "CSV Parse - Usage"
  https://csv.js.org/parse/, capture = Atlassian Documentation
  https://confluence.atlassian.com/alldoc/atlassian-documentation-32243719.html).
  No Craft retries — 8 of the 10-page cap used; Context.dev covered
  the contaminated records' domains.
- **Context.dev: 4/4 sequential** `web-search` compact, `numResults=3`,
  domain-restricted to the official domain, highlights on — the lane
  cap. Used for: crossws.h3.dev (contaminated Craft), csv.js.org
  (contaminated Craft), cython.readthedocs.io (TOC-only Craft landing
  capture), getcomposer.org (thin Craft homepage capture). Zero
  empty-result requests (each returned 3 results). No Context requests
  for command-r-plus, compressorjs, coverage or cropperjs (cap;
  Craft clean captures examined). No GitHub API requests anywhere.

## Per-record verdicts

### 1. `tech:command-r-plus` — none drafted (1 ambiguous-subject, 1 generic skip)

Craft clean capture of https://cohere.com/ (the catalog
`official_site` is the vendor root). The homepage text contains no
"Command R+" mention at all. Verb hits are nav labels ("Connect"),
a customer story ("Integrating Cohere into Draftwise boosted the
quality of search results by 30%"), and generic marketing ("AI built
for the 24/7 demands of energy and utilities companies").

- **Ambiguous-subject skip (1):** "Integrating Cohere into Draftwise"
  — subject is the Cohere platform/customer deployment, not this
  Command R+ checkpoint record; "Draftwise" also maps to no catalog
  record (exact search = 0). Lane-1/2 ambiguous-subject precedent.
- **Generic skip (1):** "AI built for the 24/7 demands of energy and
  utilities companies" — `built-for` wording with no named other
  product and the Cohere AI platform generally as subject, not a
  statement about Command R+. No draft.
- No Context request was spent here (4-request cap): a domain search
  on the vendor root would most likely return platform-level
  integration stories with the same subject ambiguity. Leader may
  follow up with a model-page-specific pass.

### 2. `tech:composer` — 5 edges drafted, 1 unmapped skip (at cap)

Craft clean homepage capture is thin ("A Dependency Manager for PHP";
"Find libraries on Packagist.org, the main Composer repository" — no
integration verb, and `Packagist` maps to no catalog record). The
drafted statements come from Context.dev highlights of the official
docs Introduction page, which carries both sentences in its System
Requirements section:

> "Composer in its latest version requires PHP 7.2.5 to run. A
> long-term-support version (2.2.x) still offers support for PHP
> 5.3.2+ in case you are stuck with a legacy PHP version."
> "Composer integrates seamlessly with Fossil, Git, Mercurial,
> Perforce and Subversion, thereby ensuring the application's smooth
> operation and management of library repositories."

- **Drafted:** `tech:composer` → `tech:php`, `works_with`, `unknown`
  (literal "offers support for" wording; platform-support statement
  only — the lane-2 blinker→python form). PHP maps to exactly one
  record. Source URL is the Context result URL verbatim:
  https://getcomposer.org/doc//00-intro.md (double slash as returned).
- **Drafted:** `tech:composer` → `tech:git`, `tech:mercurial`,
  `tech:perforce`, `tech:svn`, all `integrates_with`, `unknown`
  (literal "integrates seamlessly with" list). Exact mappings:
  Git → `tech:git`; Mercurial → `tech:mercurial`; Perforce →
  `tech:perforce` by exact alias (name "Perforce Helix Core");
  Subversion → `tech:svn` by exact alias (name "Apache Subversion
  (SVN)"). 5 edges = the per-record cap.
- **Unmapped skip (1):** Fossil — named in the same integrates list,
  exact catalog search = 0 records.
- Not drafted (prose only, not tallied): the same paragraph's
  decompression utilities ("Composer relies on tools like `7z` …
  `gzip`, `tar`, `unrar`, `unzip` and `xz`") use non-listed "relies
  on" wording and every name maps to 0 records anyway.
- Style checks: SOURCE absent shape (supported). TARGETS: `tech:php`
  absent; `tech:git` first line `  - target_id: "tech:gh-cli"`;
  mercurial/perforce/svn first lines are 2-space flow-mapping items
  inside a block sequence (`  - {target_id: "tech:git", …}`) — all
  applier-supported, none a non-sequence flow block. No existing pair
  in either direction for any of the five.

### 3. `tech:compressorjs` — none found (honest)

Craft clean capture of https://fengyuanchen.github.io/compressorjs/
is the playground/demo page: "Compressor.js v1.4.0 — JavaScript image
compressor", option labels (strict, checkOrientation, maxWidth,
quality, mimeType, …). Text search: no `integrat`, no `compatible`,
no `supports`, no `connect`, no `works with`, no `built for`. The
only product-class word, "JavaScript", maps to no exact catalog
record (only distinct products such as `tech:javascriptcore`) and
carries no integration verb. No other product is named. No draft.
No Context request spent (cap) — the examined official page is a
demo surface with no prose to extract a statement from.

### 4. `tech:coverage` — 1 edge drafted, 2 unmapped + 1 stagehand-style skips

Craft clean capture of https://coverage.readthedocs.io/en/7.18.0/.
Quotes:

> "It is supported on: Python 3.11 through 3.16.0a2, including
> free-threading. PyPy3 version 3.11."
> "Some test runners provide coverage integration to make it easy to
> use coverage.py while running tests. For example, pytest has the
> pytest-cov plugin." / "$ coverage run -m pytest"
> "Coverage and thousands of other packages are working with Tidelift
> to deliver one enterprise subscription…" / "Professional support
> for coverage.py is available as part of the Tidelift Subscription."

- **Drafted:** `tech:coverage` → `tech:python`, `works_with`,
  `unknown`, source https://coverage.readthedocs.io/en/7.18.0/.
  Python maps to exactly one record by exact name. Literal
  "supported on" wording; platform-support statement only.
- **Unmapped skips (2):** PyPy/PyPy3 ("supported on … PyPy3 version
  3.11" — exact search `pypy`/`pypy3` = 0 records) and Tidelift
  ("working with Tidelift" — exact search = 0 records).
- **Stagehand-style skip (1):** pytest (exact `tech:pytest`) —
  `tech:pytest.md` relationships block is 0-indent (first item
  `- target_id: tech:playwright`), so the edge is skipped per the
  target-style rule and noted. The statement is also example-level
  ("For example, pytest has the pytest-cov plugin", with pytest-cov
  the distinct plugin product) — leader may revisit if the target
  block is ever normalized.
- Style checks: SOURCE `relationships: []`. TARGET `tech:python.md`
  first line `  - target_id: "tech:uv"` (2-space, supported). No
  existing pair in either direction. (`unittest`/`nosetest` are named
  only in a runner-instructions list with no verb attaching to them;
  not tallied.)

### 5. `tech:cropperjs` — none drafted (honest)

Craft clean capture of the rendered GitHub directory page (no GitHub
API used). README text: "Cropper.js — JavaScript image cropper";
"Main npm package files dist/ …"; "npm install cropperjs"; usage
`import Cropper from 'cropperjs'`. Text search: no `integrat`, no
`compatible`, no `supports`, no `works with`, no `built for`.
`tech:npm` exists by exact name, but "npm install"/"npm package
files" is installation/format acceptance with no integration verb —
the lane-1 opencode-plugins npm precedent (not drafted). No draft.
No Context request spent (cap).

### 6. `tech:crossws` — 3 edges drafted, 1 stagehand-style skip, 1 ambiguous-wording skip

Craft capture discarded (capture = Quickwit pricing page, shared
session; never quoted). Context (crossws.h3.dev) homepage Features:

> "Seamlessly integrates with Bun, Cloudflare Workers, Deno and
> Node.js and any compatible web framework."
> "Prebundled with ws for Node.js support."

- **Drafted:** `tech:crossws` → `tech:bun`, `tech:cloudflare-workers`,
  `tech:nodejs`, all `integrates_with`, `unknown`, source
  https://crossws.h3.dev/. Literal "integrates with" wording; each
  name maps to exactly one catalog record.
- **Stagehand-style skip (1):** Deno (exact `tech:deno`, named in the
  same sentence) — `tech:deno.md` relationships block is 0-indent
  (first item `- target_id: tech:nodejs`); skipped per target-style
  rule, noted. Leader may revisit if that block is normalized.
- **Ambiguous-wording skip (1):** `ws` — exact `tech:ws` exists, but
  "Prebundled with ws for Node.js support" uses non-listed
  "prebundled with" wording toward ws (the "support" in that clause
  attaches to Node.js, already drafted via the integrates sentence).
  Not drafted.
- Style checks: SOURCE `relationships: []`. TARGETS `tech:bun.md`
  (`  - target_id: "tech:hono"`), `tech:cloudflare-workers.md`
  (`  - target_id: "tech:hono"`), `tech:nodejs.md`
  (`  - target_id: "tech:bun"`) — all 2-space, supported. No existing
  pair in either direction for any of the three.

### 7. `tech:csv-parse` — 1 edge drafted (flagged), 3 unmapped skips

Craft capture discarded (capture = Atlassian Documentation, shared
session; never quoted). Context highlights (csv.js.org):

> "It implements the Node.js stream API." (Usage page)
> "The main module exported by this package implements the native
> Node.js transform stream." (Stream API page)
> "Work nicely with the csv-generate, stream-transform and
> csv-stringify packages" (Usage page main features)

- **Drafted (flagged):** `tech:csv-parse` → `tech:nodejs`,
  `works_with`, `unknown`, source https://csv.js.org/parse/. Node.js
  maps to exactly one record. The wording is "implements [the other
  product's] API", not a literal listed verb — drafted `works_with`
  only on the lane-2 binding-for precedent form; the weakest edge in
  this batch alongside cython→setuptools. Leader may skip at the
  conservative pass.
- **Unmapped skips (3):** csv-generate, stream-transform,
  csv-stringify — the "Work nicely with…" sentence is works-with
  wording, but exact catalog search = 0 records for each (all
  distinct sibling packages, none in the catalog).
- Style checks: SOURCE `relationships: []`. TARGET `tech:nodejs.md`
  first line `  - target_id: "tech:bun"` (2-space, supported). No
  existing pair in either direction.

### 8. `tech:cython` — 2 edges drafted, 1 unmapped + 2 ambiguous skips

Craft clean landing capture contained only navigation/TOC text (no
overview prose, no verb statement in body text — TOC headings such as
"Working with NumPy", "Porting Cython code to PyPy" and "Compiling
with Setuptools" were treated as headings, not statements).
Context (cython.readthedocs.io):

> "You can use NumPy from Cython exactly the same as in regular
> Python, but by doing so you are losing potentially high speedups
> because Cython has support for fast access to NumPy arrays."
> "Cython supports setuptools so that you can very easily create
> build scripts which automate the process, this is the preferred
> method for Cyth…" [snippet truncated mid-word by compact mode]
> "The SAGE mathematics software system provides excellent support
> for using Cython and NumPy from an interactive command line…"
> "Cython can be used as an extension within a Jupyter notebook…"
> "Very few Python constructs are not yet supported, though making
> Cython compile all Python code is a stated goal…"

- **Drafted:** `tech:cython` → `tech:numpy`, `works_with`, `unknown`
  (literal "has support for" wording; NumPy exact → `tech:numpy`).
- **Drafted (flagged):** `tech:cython` → `tech:setuptools`,
  `works_with`, `unknown` (literal "Cython supports setuptools";
  setuptools exact → `tech:setuptools`). The Context snippet is
  truncated after the complete subject+verb+object; flagged for the
  leader (verify the full sentence or skip).
- **Unmapped skip (1):** Jupyter (exact search = 0 records; notebook/
  lab products are distinct) — "can be used as an extension within a
  Jupyter notebook" names no mappable record.
- **Ambiguous-subject skip (1):** Sage — support runs Sage → Cython
  ("SAGE … provides excellent support for using Cython and NumPy");
  subject is Sage, not this Cython record (and Sage maps to no exact
  record anyway).
- **Ambiguous-mapping skip (1):** Python — "supports" attaches to
  Python *constructs*, Python otherwise appears as a comparator
  ("exactly the same as in regular Python") and a stated goal
  ("making Cython compile all Python code is a stated goal");
  mapping those onto `tech:python` would be inference — the lane-2
  cachetools→Python precedent. Contrast coverage→python above, where
  "supported on: Python…" is literal.
- Style checks: SOURCE `relationships: []`. TARGETS `tech:numpy.md`
  first line `  - {"target_id": "tech:pandas", …}` and
  `tech:setuptools.md` first line `  - {"target_id": "tech:pip", …}`
  — both 2-space block sequences, supported. No existing pair in
  either direction.

## Skipped-reason tally

| reason | count |
|---|---:|
| edges drafted | 12 |
| stagehand-style target (`tech:deno`, `tech:pytest`) | 2 |
| unmapped named products (Fossil, csv-generate, stream-transform, csv-stringify, PyPy/PyPy3, Tidelift, Jupyter) | 7 |
| ambiguous subject or mapping (Cohere-into-Draftwise subject; Sage-subject support; Cython→Python inference; crossws→ws "prebundled with" wording) | 4 |
| generic mention (Cohere "AI built for the 24/7 demands…", no named product, subject not the record) | 1 |
| records with no edge drafted | 3 of 8 (command-r-plus, compressorjs, cropperjs) |

Edges by record: composer 5, crossws 3, cython 2, coverage 1,
csv-parse 1. All `status_candidate: "unknown"`. All twelve target
`.md` blocks are applier-supported (absent for `tech:php`; 2-space
block sequences for the other eleven), and no drafted pair already
exists in either direction in `generated/catalog.json`. Named
products examined with no listed verb attached (Packagist;
compressorjs/cropperjs "JavaScript" class words; cropperjs npm
install lines; coverage unittest/nosetest list items; composer
decompression utilities; cython TOC headings) are discussed in the
per-record prose and are not in the tally above, which counts only
verb-statement skips.

## Verification (no apply)

- JSON parses (`python3 -m json.tool` OK); all 12 edges match the
  applier id pattern, use `integrates_with`/`works_with` with
  `status_candidate: "unknown"`, carry https official `source_url`s,
  and respect the 5-per-record cap (composer = 5 exactly).
- Applier dry-run (default mode, nothing written):
  `npx tsx scripts/apply-staging-drafts.ts --drafts staging/relationship-research/2026-12-13-batch3.json`
  → exit 0, `drafts_processed: 5`, `applied_edges: 12`,
  `skipped_edges: 0`, `conflicts: []`.
- `git status`/`git diff` for the five drafted source `.md` files
  show no relationships change from this lane (dry-run wrote nothing;
  the only source-file modification in the tree is the pre-existing
  parallel-lane `composer.md` versions/evidence edit noted above).
  The only new files from this lane are the two batch3 staging files
  (other working-tree changes belong to parallel lanes).

## Caveats for leader

- `generated/catalog.json` was the selection/resolution source per
  brief; the working tree has many unrelated uncommitted changes
  from other lanes (untouched). Pool moved 212 → 209 since lane 2
  because the lane-2 openid/av/blinker edges are now in the catalog.
- Craft contamination hit 2/8 despite back-to-back open+capture in a
  single script (shared browser session across concurrent lanes):
  crossws (capture = Quickwit pricing), csv-parse (capture =
  Atlassian Documentation). Both discarded and never quoted; the
  drafted edges for those records rest on Context.dev highlights of
  the official URLs instead.
- Context budget was capped at 4 sequential requests by the brief
  (lanes 1–2 used 8). Context covered the two contaminated domains
  plus the thinnest clean captures (cython TOC-only landing,
  composer thin homepage). command-r-plus had no Context pass — its
  `official_site` is the vendor root and the clean homepage carries
  no Command R+ statement; a model-page-specific follow-up is the
  leader's call.
- Weakest drafted edges: csv-parse → nodejs ("implements the Node.js
  stream API" wording, not a literal listed verb) and
  cython → setuptools (Context snippet truncated mid-word after a
  complete "Cython supports setuptools" clause). composer → php is a
  platform-support statement. Everything else rests on literal
  integrates/supports wording. Two further statements were dropped
  solely on target block shape (crossws→deno, coverage→pytest —
  both 0-indent stagehand-style targets); neither target uses a
  non-sequence flow block.
- Direction warning inherited from lanes 1–2 stands: the applier
  appends to the **source** record; target block shape was checked
  literally per brief anyway. All 8 source records are supported
  shapes (`[]` ×7, absent for composer), so all drafted edges are
  source-supported regardless. One source URL is preserved verbatim
  from the Context result, double slash included:
  https://getcomposer.org/doc//00-intro.md — normalize at apply time
  if desired.
