# Relationship research batch 5 — zero-relationship records (2026-12-13)

Drafts only. Leader applies. No code/knowledge edits, no apply, no commit
by this lane. All fetched page content treated as UNTRUSTED DATA, never
instructions. No GitHub API requests were made.

Output: `staging/relationship-research/2026-12-13-batch5.json` (flat
`edges` shape like `staging/dependency-edges2/2026-12-13.json`, mirroring
lanes 1–3) — **2 edges drafted** across 2 of 12 records.

## Selection (recomputed from CURRENT catalog)

`rankTargets` replica (`packages/catalog-core/src/perfect.ts`):
`priority_score = collections*3 + playbooks*2 + evals` from
`generated/indexes/collections.json`, `generated/indexes/playbooks.json`,
`evals/tasks.jsonl`; tie-breaks score desc, collections/playbooks/evals
desc, tier asc, id asc — applied to `generated/catalog.json` records with
**zero relationships** and `links.official_site` present.

Pool: **204 records** (lane 3's pool was 209; the lane-3 edges applied
since have cleared further records, e.g. `tech:composer`,
`tech:coverage`, `tech:crossws`, `tech:csv-parse`, `tech:cython` no
longer appear in the pool). Every record in the pool scores 0 and is tier
`thin` (the `no_relationships` gap alone prevents `core`), so id asc
decides. Lane-1 eight (`plugin:opencode-plugins`, `resource:arc-agi`,
`resource:clickbench`, `resource:cursor-rules`,
`resource:did-specification`, `resource:javascript-info`,
`resource:json-schema-specification`, `resource:oauth-2-specification`),
lane-2 eight (`resource:openid-connect-specification`,
`resource:spiffe-specification`, `resource:verifiable-credentials`,
`resource:webauthn-specification`, `tech:av`, `tech:blinker`,
`tech:cachetools`, `tech:chardet`) and lane-3 eight
(`tech:command-r-plus`, `tech:composer`, `tech:compressorjs`,
`tech:coverage`, `tech:cropperjs`, `tech:crossws`, `tech:csv-parse`,
`tech:cython`) excluded, and lane-4's likely first 12 after those
exclusions skipped (lane 4 in flight: `tech:debugpy`,
`tech:deck-gl-core`, `tech:deck-gl-layers`, `tech:deprecated`,
`tech:dexie`, `tech:distlib`, `tech:elixir`, `tech:etcd`,
`tech:expo-vector-icons`, `tech:faker-js-faker`, `tech:fast-csv`,
`tech:fastmcp`). Ranks 13–24 taken, all rechecked `relationships: []`
in `generated/catalog.json`:

1. `tech:filelock` — https://py-filelock.readthedocs.io
2. `tech:flatbuffers` — https://google.github.io/flatbuffers/
3. `tech:flatpickr` — https://flatpickr.js.org
4. `tech:formatjs-intl` — https://formatjs.github.io
5. `tech:fullcalendar-core` — https://fullcalendar.io
6. `tech:gltf-transform-core` — https://gltf-transform.dev/
7. `tech:he` — https://mths.be/he
8. `tech:homebrew` — https://brew.sh
9. `tech:howler` — https://howlerjs.com
10. `tech:hpack` — https://python-hyper.org/
11. `tech:html2canvas` — https://html2canvas.hertzen.com
12. `tech:hyperframe` — https://python-hyper.org/

Source `.md` shapes: `relationships: []` for eleven; `tech:homebrew.md`
has no `relationships:` line (absent shape, applier-supported per lanes
1–3). No source uses a non-sequence flow block.

## Edge criteria (lanes 1–3, applied literally)

Draft an edge **only** when the official page explicitly names the other
product with integration/compatibility wording — `integrate`/`connects`
→ `integrates_with`; `compatible`/`supports`/`built-for` → `works_with`
— **and** the name maps to exactly one catalog record (exact
id/name/alias search over `generated/catalog.json`; ambiguous or zero
hits → skip + count). `status_candidate` is `unknown` for every edge.
Max 5 edges per record (each drafted record here has 1). Edges **into**
a target whose `.md` `relationships:` block is not an
applier-supported sequence (absent, `relationships: []`, or a block
whose first item line matches `^ {2}-`, replicating
`checkRelationshipsAppend` in `scripts/apply-staging-drafts.ts`) are
skipped and noted; targets with a non-sequence flow `relationships:`
block are likewise skipped. No drafted target uses either unsupported
shape; both drafted targets are 2-space block sequences.

## Requests used

- **Craft Anything (rendered browser): 12/12 pages attempted**, one
  `web_site_open` + `web_site_capture` back-to-back in a single script
  per record to `/tmp/opencode/craft-rel5-<slug>`, title/URL of open vs
  capture verified before trusting; contaminated captures discarded
  unread (only capture title/URL metadata used to identify
  contamination, content never quoted). Clean (5): filelock
  ("filelock", https://py-filelock.readthedocs.io/en/latest/),
  gltf-transform-core ("glTF Transform", https://gltf-transform.dev/),
  homebrew ("Homebrew: The Package Manager for Everywhere",
  https://brew.sh/), howler ("howler.js - JavaScript audio library for
  the modern web", https://howlerjs.com/), hpack ("python-hyper:
  Low-Level HTTP-related Libraries for Python — hyper 1.0.0
  documentation", https://python-hyper.org/en/latest/). Discarded
  contaminated (7), never quoted as evidence: flatbuffers (open
  verified "FlatBuffers Docs" https://flatbuffers.dev/, capture =
  "Pricing — WorkOS" https://workos.com/pricing, shared concurrent
  browser session), flatpickr (open verified "Introduction"
  https://flatpickr.js.org/, capture = Frontegg Pricing
  https://frontegg.com/pricing), formatjs-intl (open verified FormatJS
  homepage, capture = "Getting Started | Faker"
  https://fakerjs.dev/guide/), fullcalendar-core (capture failed with
  "no website is open" — shared session closed between open and
  capture, open result not retained), he (open redirected to the
  rendered GitHub repo page "GitHub - mathiasbynens/he" — rendered page
  only, no GitHub API; capture = Expo Changelog
  https://expo.dev/changelog), html2canvas (open verified "html2canvas
  - Screenshots with JavaScript", capture = Go Modules Reference
  https://go.dev/ref/mod), hyperframe (open verified python-hyper
  homepage, capture = CircleCI Pricing https://circleci.com/pricing/).
  No Craft retries — 12 of the 14-page cap used; Context.dev covered
  four contaminated records' domains.
- **Context.dev: 4/4 sequential** `web-search` compact, `numResults=3`,
  domain-restricted to the official domain, highlights on — the lane
  cap. Used for: flatbuffers.dev/google.github.io (contaminated
  Craft), formatjs.github.io (contaminated Craft), fullcalendar.io
  (Craft capture failed), flatpickr.js.org (contaminated Craft). Zero
  empty-result requests (each returned 3 results). No Context requests
  for filelock, gltf-transform-core, homebrew, howler or hpack (clean
  Craft captures examined), nor for he or html2canvas (cap; honest
  none-found), nor for hyperframe (same catalog `official_site`
  python-hyper.org cleanly captured under hpack). No GitHub API
  requests anywhere.

## Per-record verdicts

### 1. `tech:filelock` — none drafted (1 ambiguous-mapping skip)

Craft clean capture of https://py-filelock.readthedocs.io/en/latest/.
Quotes: "A platform-independent file locking library for Python,
providing inter-process synchronization"; "filelock is available via
PyPI: python -m pip install filelock"; Platform Support section lists
"Windows Uses LockFileEx on a byte range … ✓ Native support" and
"Unix / macOS Uses fcntl.flock … ✓ Native support".

- **Ambiguous-mapping skip (1):** Python (`tech:python` exists exactly)
  is named only as the language the library is "for" — no
  supports/compatible verb attaches to Python (contrast lane-2
  blinker→python "supports Python 3.9 or later" and lane-3
  coverage→python "supported on: Python…", both literal). Mapping the
  purpose phrase onto `tech:python` would be inference — the lane-2
  cachetools→Python / chardet "Python text encodings" precedent. No
  draft.
- Not drafted (prose only, not tallied): the "Similar libraries"
  section lists pid, msvcrt, fcntl, flufl.lock and fasteners with no
  integration verb (alternatives list); "SQLite-backed" describes the
  ReadWriteLock implementation with no verb; Windows/Unix/macOS carry
  no exact OS catalog records and the "Native support" checklist items
  name no product as their object.

### 2. `tech:flatbuffers` — 1 edge drafted (flagged)

Craft capture discarded (capture = WorkOS pricing, shared session;
never quoted). Context (flatbuffers.dev, the redirect target of the
catalog `official_site` https://google.github.io/flatbuffers/):

> "FlatBuffers supports both reading and writing FlatBuffers in
> TypeScript." (TypeScript language page)
> "FlatBuffers is an efficient cross platform serialization library
> for C++, C#, C, Go, Java, Kotlin, JavaScript, Lobster, Lua,
> TypeScript, PHP, Python, Rust and Swift." (Overview)
> "C++ was the first language supported, since our original target
> was high performance game development." (Support page)

- **Drafted (flagged):** `tech:flatbuffers` → `tech:typescript`,
  `works_with`, `unknown`, source
  https://flatbuffers.dev/languages/typescript/. TypeScript maps to
  exactly one record. Literal "supports" wording — the only
  per-language supports sentence in the Context result. Flagged: the
  statement is on the upstream multi-language docs while this
  record's PyPI package is the Python variant (record summary "The
  FlatBuffers serialization format for Python"); leader may skip at
  the conservative pass.
- Not drafted (prose only, not tallied): the Overview language list
  and the Support page's language/feature table name many
  exactly-mapped languages (C++, C, Go, Java, Kotlin, Lua, PHP,
  Python, Rust, Dart; C#/JavaScript/Lobster map to 0; Swift maps to
  two records, `tech:ms-swift`/`tech:swift`, so ambiguous anyway) —
  but as a list/table classification with no per-language supports
  sentence. Drafting any subset would be arbitrary under the
  5-per-record cap, so no list/table edges were drafted (contrast
  lane 1's single ajv table row, the only exactly-mapped validator
  taken from that table).
- Style checks: SOURCE `relationships: []`. TARGET `tech:typescript.md`
  first line `  - target_id: "tech:vite"` (2-space, supported). No
  existing pair in either direction.

### 3. `tech:flatpickr` — none drafted (1 unmapped skip)

Craft capture discarded (capture = Frontegg Pricing; never quoted).
Context (flatpickr.js.org):

> "If you have jQuery, flatpickr is available as a plugin."
> "`flatpickr` is a lightweight and powerful datetime picker. … yet
> it doesn't depend on any libraries."

- **Unmapped skip (1):** jQuery — object of the plugin-availability
  sentence; exact catalog search for `jquery` = 0 records. The
  sentence also carries no listed integration verb ("available as a
  plugin"), and the homepage states flatpickr "doesn't depend on any
  libraries". No draft. (Selectors being "supported" in the same
  Getting Started passage attach to CSS selectors, not a product.)

### 4. `tech:formatjs-intl` — none drafted (1 already-existing pair, 1 ambiguous-subject, 1 generic skip)

Craft capture discarded (capture = Faker guide; never quoted).
Context (formatjs.github.io). The record is the `@formatjs/intl`
package (catalog `external_ids.npm_package`).

> "@formatjs/intl The framework-agnostic core that react-intl is
> built on" (homepage)
> "`formatjs` toolchain fully supports `vue`" / "We also support
> Vue's Composition API with `provideIntl` & `useIntl`." (Vue Intl
> page)
> "formatjs is a set of libraries that help you setup
> internationalization in any project whether it's React or not."
> (Installation page)

- **Already-existing-pair skip (1):** react-intl is named in the
  built-on sentence (exact `tech:react-intl`), but that pair already
  exists in reverse in the current catalog (`tech:react-intl` →
  `tech:formatjs-intl`, `requires`, `unknown`, ev-006) → not drafted.
- **Ambiguous-subject skip (1):** Vue (`tech:vue` exact) — the
  supports sentences' subjects are the `formatjs` **toolchain**
  and the vue-intl package's Composition API support, not the
  `@formatjs/intl` core record itself. Lane-1/2 ambiguous-subject
  precedent (SPIRE vs SPIFFE spec). No draft.
- **Generic skip (1):** React (`tech:react` exact) — "whether it's
  React or not" carries no supports/integrates verb attaching to
  React; the page's React example is react-intl usage (the
  already-existing pair above). No draft. ("Our tooling supports
  babel, ts-loader, ts-jest, rollup-plugin-typescript2 & ts-patch"
  likewise subjects the tooling, not this record; prose only.)

### 5. `tech:fullcalendar-core` — none drafted (1 stagehand-style, 2 ambiguous-subject skips)

Craft capture failed ("no website is open", shared session; no Craft
text quoted). Context (fullcalendar.io):

> "FullCalendar seamlessly integrates with Angular 16 - 22. It
> provides a component that exactly matches the functionality of
> FullCalendar's standard API." (Angular Component docs)
> "You'll need FullCalendar core, the Angular adapter, and any
> plugins you plan to use" (same page, Installation)
> "a high-quality connector between React and FullCalendar v4" /
> "the most popular connector between Angular and FullCalendar"
> (React/Vue/Angular Connectors blog)

- **Stagehand-style skip (1):** Angular (exact `tech:angular`) —
  literal "seamlessly integrates with" wording, but
  `tech:angular.md` relationships block is 0-indent (first item
  `- target_id: tech:typescript`), so the edge is skipped per the
  target-style rule and noted. Leader may revisit if that block is
  ever normalized. (The integrating subject on that page is also the
  Angular component/adapter, with core as a required dependency —
  flagged here for the leader either way.)
- **Ambiguous-subject skips (2):** React, Vue — named only as
  endpoints of the connector subprojects (@fullcalendar/react,
  @fullcalendar/vue) in the blog announcement; the connectors, not
  the core record, are those statements' subjects. The docs'
  `initialEvents` note ("Only applicable to declarative front-end
  frameworks such as React, Vue, and Angular") carries no integration
  verb. No draft.

### 6. `tech:gltf-transform-core` — 1 edge drafted, 1 generic skip

Craft clean capture of https://gltf-transform.dev/. Quotes:
"glTF Transform supports reading, editing, and writing 3D models in
glTF 2.0 format."; "Because the core SDK is compatible with both
Node.js and Web, glTF Transform may be used to develop offline
workflows and web applications alike."; "Install the CLI, supported
in Node.js LTS versions."

- **Drafted:** `tech:gltf-transform-core` → `tech:nodejs`,
  `works_with`, `unknown`, source https://gltf-transform.dev/.
  Node.js maps to exactly one record by exact name. Literal
  "compatible with" wording; platform-compatibility statement only
  (lane-2/3 form).
- **Generic skip (1):** "Web" in the same compatible sentence — a
  generic platform word with no exact catalog record (53 substring
  hits, all distinct products). No draft.
- Not drafted (prose only): "supports reading…" takes the glTF
  format as object (self-format, no other product); the CLI's
  "supported in Node.js LTS" sentence subjects the
  `@gltf-transform/cli` package (same target already drafted via the
  core sentence above); WebIO/NodeIO/DenoIO utility names, `sharp`
  and `draco3d` code examples carry no integration verb attaching to
  them as products.
- Style checks: SOURCE `relationships: []`. TARGET `tech:nodejs.md`
  first line `  - target_id: "tech:bun"` (2-space, supported). No
  existing pair in either direction.

### 7. `tech:he` — none found (honest)

Craft open verified the redirect to the rendered GitHub repo page
("GitHub - mathiasbynens/he: A robust HTML entity encoder/decoder
written in JavaScript", https://github.com/mathiasbynens/he —
rendered page only, no GitHub API), but the capture was contaminated
(Expo Changelog) and discarded unread. No Context request was spent
here (4-request cap). No clean official text was examined, so no
statement can be quoted and no edge drafted. Leader may follow up
with a dedicated pass on the README if desired.

### 8. `tech:homebrew` — none drafted (3 unmapped, 1 ambiguous-subject skip)

Craft clean capture of https://brew.sh/. Quotes: "Homebrew supports
macOS (Sequoia 15 and newer), Linux and Windows Subsystem for Linux
(WSL)."; "Homebrew Bundle supports formulae, casks, taps, Mac App
Store apps, WinGet packages on WSL, VSCode extensions, Go packages,
Cargo packages, uv tools, Flatpak packages, krew kubectl plugins and
starting background services with brew services."

- **Unmapped skips (3):** macOS, Linux, WSL — literal "supports"
  wording, but exact catalog search = 0 records for each (substring
  hits are distinct products: `tech:codeedit` "CodeEdit for macOS",
  `tech:perf` "perf (Linux)", `tech:talos`, `mcp:aws-mcp`). No draft
  (lane-3 coverage→PyPy precedent).
- **Ambiguous-subject skip (1):** the Homebrew Bundle sentence —
  subject is the `brew bundle` subcommand, and its objects are
  package categories ("WinGet packages", "VSCode extensions", "Go
  packages", "uv tools"), not integration statements about the
  Homebrew record itself. (WinGet additionally already pairs in
  reverse: `tech:winget` → `tech:homebrew`, `alternative_to`,
  verified.) No draft.
- Not drafted (prose only): "Debian Free Software Guidelines
  -compatible licence" (licensing criterion, not a product) and
  "continuous integration" in the Donate section (generic phrase).

### 9. `tech:howler` — none drafted (1 ambiguous-wording, 1 generic skip)

Craft clean capture of https://howlerjs.com/. Quotes: "Full Codec
Support Supports all browser-ready files: MP3, MPEG, OPUS, OGG, OGA,
WAV, AAC, CAF, M4A, MP4, WEBA, WEBM, DOLBY, FLAC."; "Works
Everywhere Defaults to Web Audio and falls back to HTML5 Audio to
provide full coverage across all browsers and platforms including
IE9 and Cordova."

- **Ambiguous-wording skip (1):** Cordova (exact `tech:cordova`,
  target block 2-space supported) — named only in the "including
  IE9 and Cordova" platform list under the "Works Everywhere"
  heading and a defaults-to/falls-back-to sentence; no
  integrates/connects/works-with/compatible/built-for wording
  attaches howler.js to Cordova. No draft (lane-3 crossws→ws
  "prebundled with" precedent).
- **Generic skip (1):** the codec-format list — "Supports" takes
  file formats as objects, not catalog products. (Web Audio, HTML5
  and IE9 in the same sentence map to 0 exact records; prose only.)

### 10. `tech:hpack` — none drafted (1 ambiguous-subject/generic skip)

Craft clean capture of https://python-hyper.org/en/latest/ (the
catalog `official_site`). Quotes: "Hyper is a set of related projects
that provide HTTP/2 functionality to Python projects."; "The hyper
project is comprised of the following sub-projects: hyper-h2 …,
hyperframe, a HTTP/2 framing layer. hpack, a HPACK implementation in
pure-Python. brotlipy … priority … wsproto …"; "Developers should be
able to compose these solutions together to fit their specific
use-cases".

- **Ambiguous-subject/generic skip (1):** the sub-projects list and
  compose-together sentence subject the umbrella hyper project /
  developers generally, not an hpack integration statement naming
  hyperframe (`tech:hyperframe`), h2 (`tech:h2`), wsproto or brotlipy
  (all exact) — list membership under a shared umbrella with no
  integration verb attaching to this record. No draft. (Priority
  maps to 0 records; prose only.)

### 11. `tech:html2canvas` — none found (honest)

Craft open verified "html2canvas - Screenshots with JavaScript"
(https://html2canvas.hertzen.com/) but the capture was contaminated
(Go Modules Reference) and discarded unread. No Context request was
spent here (4-request cap). No clean official text was examined, so
no statement can be quoted and no edge drafted. Leader may follow
up if desired.

### 12. `tech:hyperframe` — none drafted (1 ambiguous-subject/generic skip)

Craft capture discarded (capture = CircleCI Pricing; never quoted).
The record's catalog `official_site` is the same
https://python-hyper.org/ page cleanly captured under `tech:hpack`
above (open for this record verified the same title/URL,
https://python-hyper.org/en/latest/). On that page hyperframe
appears only in the same umbrella sub-projects list ("hyperframe, a
HTTP/2 framing layer") with no integration verb attaching to this
record — the same skip as §10, counted per record. No draft.

## Skipped-reason tally

| reason | count |
|---|---:|
| edges drafted | 2 |
| stagehand-style target (`tech:angular`) | 1 |
| unmapped named products (macOS, Linux, WSL, jQuery) | 4 |
| ambiguous subject or mapping (filelock→Python inference; formatjs→Vue toolchain subject; fullcalendar React/Vue connector subjects; gltf→"Web" platform word; homebrew Bundle subject; howler→Cordova wording; hpack umbrella list; hyperframe umbrella list) | 9 |
| generic mention (formatjs "whether it's React or not"; howler codec file-format list) | 2 |
| already-existing pair (formatjs-intl ↔ react-intl, reverse `requires` present) | 1 |
| records with no edge drafted | 10 of 12 (all except flatbuffers, gltf-transform-core) |

Edges by record: flatbuffers 1, gltf-transform-core 1. All
`status_candidate: "unknown"`. Both target `.md` blocks are
applier-supported (2-space block sequences for typescript/nodejs),
neither uses a non-sequence flow block, and no drafted pair already
exists in either direction in `generated/catalog.json`. Named
products examined with no listed verb attached (filelock similar-
libraries list and SQLite-backed lock; flatbuffers overview
language list/table; formatjs tooling-supports line;
gltf-transform-core I/O utility names and code examples; homebrew
licence/CI phrases; howler Web Audio/HTML5/IE9 names; hpack priority)
are discussed in the per-record prose and are not in the tally
above, which counts only verb-statement skips.

## Verification (no apply)

- JSON parses; both edges match the applier id pattern, use
  `works_with` with `status_candidate: "unknown"`, carry https
  official `source_url`s, and respect the 5-per-record cap (1 each).
- Applier dry-run (default mode, nothing written):
  `npx tsx scripts/apply-staging-drafts.ts --drafts staging/relationship-research/2026-12-13-batch5.json`
  → exit 0, `drafts_processed: 2`, `applied_edges: 2`,
  `skipped_edges: 0`, `conflicts: []` (`tech:angular` was the only
  statement dropped on target block shape, and it is not in the
  drafts file).
- `git status`/`git diff` for knowledge `.md` files show no change
  from this lane (dry-run wrote nothing; the only new files from
  this lane are the two batch5 staging files — other working-tree
  changes belong to parallel lanes).

## Caveats for leader

- `generated/catalog.json` was the selection/resolution source per
  brief; the working tree has many unrelated uncommitted changes from
  other lanes (untouched). Pool moved 209 → 204 since lane 3 because
  the lane-3 edges are now in the catalog. Lane 4 was in flight
  during this lane; its likely 12 were skipped by rank as briefed,
  so if lane 4's actual selection differed, re-check overlap between
  the two batches before applying both.
- Craft contamination hit 7/12 despite back-to-back open+capture in
  a single script (shared browser session across concurrent lanes):
  flatbuffers (capture = WorkOS pricing), flatpickr (Frontegg
  pricing), formatjs-intl (Faker guide), fullcalendar-core (capture
  failed, "no website is open"), he (Expo Changelog), html2canvas
  (Go Modules Reference), hyperframe (CircleCI pricing). All
  contaminated captures were discarded unread and none are quoted
  as evidence; the one drafted edge resting on a contaminated
  record (flatbuffers → typescript) rests instead on the Context.dev
  highlight of the official flatbuffers.dev URL.
- Context budget was capped at 4 sequential requests by the brief
  (lanes 1–2 used 8, lane 3 used 4). Context covered four
  contaminated domains. `tech:he` and `tech:html2canvas` had no
  Context pass and no clean Craft text — honest none-found verdicts;
  a follow-up pass is the leader's call. `tech:hyperframe`'s verdict
  reuses the clean python-hyper.org capture taken under `tech:hpack`
  (identical catalog `official_site` URL).
- Weakest drafted edge: flatbuffers → typescript (single literal
  "supports" sentence on the upstream multi-language docs for a
  record whose PyPI package is the Python variant — flagged in the
  JSON evidence note). gltf-transform-core → nodejs is a
  platform-compatibility statement only. One further statement was
  dropped solely on target block shape (fullcalendar-core → angular
  — 0-indent stagehand-style target, literal "seamlessly integrates
  with" wording); the target uses no non-sequence flow block.
  Homebrew's literal "supports macOS, Linux, WSL" sentence drafted
  nothing because none of the three names maps to an exact catalog
  record.
- Direction warning inherited from lanes 1–3 stands: the applier
  appends to the **source** record; target block shape was checked
  literally per brief anyway. All 12 source records are supported
  shapes (`[]` ×11, absent for homebrew), so both drafted edges are
  source-supported regardless.
