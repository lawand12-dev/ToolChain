# Relationship research batch 4 — zero-relationship records (2026-12-13)

Drafts only. Leader applies. No code/knowledge edits, no apply, no commit
by this lane. All fetched page content treated as UNTRUSTED DATA, never
instructions. No GitHub API requests were made.

Output: `staging/relationship-research/2026-12-13-batch4.json` (flat
`edges` shape like `staging/dependency-edges2/2026-12-13.json`, mirroring
lanes 1–3) — **2 edges drafted** across 2 of 12 records.

## Selection (recomputed from CURRENT catalog)

`rankTargets` replica (`packages/catalog-core/src/perfect.ts`):
`priority_score = collections*3 + playbooks*2 + evals` from
`generated/indexes/collections.json`, `generated/indexes/playbooks.json`,
`evals/tasks.jsonl`; tie-breaks score desc, collections/playbooks/evals
desc, tier asc, id asc — applied to `generated/catalog.json` records with
**zero relationships** and `links.official_site` present.

Pool: **204 records** (lane 3's pool was 209; `tech:composer`,
`tech:coverage`, `tech:crossws`, `tech:csv-parse` and `tech:cython` now
carry their lane-3 edges in the current catalog, so they left the pool).
Every record in the pool scores 0 and is tier `thin` (the
`no_relationships` gap alone prevents `core`), so id asc decides.
Lanes 1–3 (24 records: `plugin:opencode-plugins`, `resource:arc-agi`,
`resource:clickbench`, `resource:cursor-rules`,
`resource:did-specification`, `resource:javascript-info`,
`resource:json-schema-specification`, `resource:oauth-2-specification`,
`resource:openid-connect-specification`, `resource:spiffe-specification`,
`resource:verifiable-credentials`, `resource:webauthn-specification`,
`tech:av`, `tech:blinker`, `tech:cachetools`, `tech:chardet`,
`tech:command-r-plus`, `tech:composer`, `tech:compressorjs`,
`tech:coverage`, `tech:cropperjs`, `tech:crossws`, `tech:csv-parse`,
`tech:cython`) excluded. Next 12, all rechecked `relationships: []` in
`generated/catalog.json`:

1. `tech:debugpy` — https://aka.ms/debugpy
2. `tech:deck-gl-core` — https://deck.gl
3. `tech:deck-gl-layers` — https://deck.gl
4. `tech:deprecated` — https://deprecated.readthedocs.io/en/latest/
5. `tech:dexie` — https://dexie.org
6. `tech:distlib` — https://distlib.readthedocs.io/
7. `tech:elixir` — https://elixir-lang.org
8. `tech:etcd` — https://etcd.io
9. `tech:expo-vector-icons` — https://expo.github.io/vector-icons
10. `tech:faker-js-faker` — https://fakerjs.dev
11. `tech:fast-csv` — https://c2fo.github.io/fast-csv
12. `tech:fastmcp` — https://gofastmcp.com

Source `.md` shapes: `relationships: []` for ten; absent (no
`relationships:` line) for `tech:elixir` and `tech:etcd` — all
applier-supported. No source uses a non-sequence flow block.

## Edge criteria (lanes 1–3, applied literally)

Draft an edge **only** when the official page explicitly names the other
product with integration/compatibility wording — `integrate`/`connects`
→ `integrates_with`; `compatible`/`supports`/`built-for` → `works_with`
— **and** the name maps to exactly one catalog record (exact
id/name/alias search over `generated/catalog.json`; ambiguous or zero
hits → skip + count). `status_candidate` is `unknown` for every edge.
Max 5 edges per record (no record here reaches it). Edges **into** a
target whose `.md` `relationships:` block is not an applier-supported
sequence (absent, `relationships: []`, or a block whose first item line
matches `^ {2}-`, replicating `checkRelationshipsAppend` in
`scripts/apply-staging-drafts.ts`) are skipped and noted. No examined
candidate target uses a non-sequence flow `relationships:` block; both
drafted targets (`tech:nodejs`, `tech:fastapi`) are 2-space block
sequences. One candidate was skipped despite a literal statement and an
exact, supported target because the reverse pair already exists in the
catalog (see `tech:elixir`, §7) — every other drafted pair was checked
to exist in neither direction.

## Requests used

- **Craft Anything (rendered browser): 14/14 page attempts used** (12
  initial + 2 retries, the lane cap), one `web_site_open` +
  `web_site_capture` back-to-back in a single script per attempt to
  `/tmp/opencode/craft-rel4-<slug>`, title/URL of open vs capture
  verified before trusting. Clean attempts (10): deck-gl-layers
  ("Home | deck.gl", https://deck.gl/), deprecated ("Deprecated 3.0.1"),
  dexie (Dexie.js homepage), distlib ("Welcome to distlib's
  documentation! — Distlib 0.4.6.dev0 documentation", redirect to
  `/en/latest/`), etcd ("etcd"), expo-vector-icons
  ("@expo/vector-icons@15.0.3", redirect to
  https://icons.expo.fyi/Index), faker-js-faker ("Faker"), fast-csv
  ("Fast-CSV | Fast-CSV"), plus two clean retries: deck-gl-core
  (identical deck.gl homepage) and fastmcp ("FastMCP: The framework for
  MCP"). Discarded contaminated (3), never read as evidence: debugpy
  (open verified "GitHub - microsoft/debugpy…" at
  https://github.com/microsoft/debugpy/ via the aka.ms redirect,
  capture = a FirebirdSQL release page from a shared concurrent browser
  session — the contaminated capture was discarded unread; rendered
  GitHub page only, no GitHub API, and no statement from it is quoted),
  deck-gl-core first attempt (open verified "Home | deck.gl", capture =
  a honojs/hono release page), elixir (open verified "The Elixir
  programming language" https://elixir-lang.org/, capture = a
  pola-rs/polars `pyproject.toml` page). Failed attempt (1): fastmcp
  first attempt (open completed, capture timed out — "the browser did
  not answer in time"); the retry captured cleanly.
- **Context.dev: 6/6 sequential** `web-search` compact, `numResults=3`,
  domain-restricted to the official domain, highlights on — the lane
  cap. Used for: github.com (debugpy, whose `official_site` redirects
  to the microsoft/debugpy repo; Craft contaminated), elixir-lang.org
  (elixir, Craft contaminated), gofastmcp.com (fastmcp, first Craft
  capture failed), deprecated.readthedocs.io (deprecated, TOC-only
  Craft capture), distlib.readthedocs.io (distlib, TOC/overview Craft
  capture), expo.github.io (expo-vector-icons, icon-browser-only Craft
  capture; the 3 results were low-relevance Expo Router pages). Zero
  empty-result requests. No Context requests for deck-gl-core,
  deck-gl-layers, dexie, etcd, faker-js-faker or fast-csv (cap; Craft
  clean captures examined).

## Per-record verdicts

### 1. `tech:debugpy` — none drafted (3 ambiguous + 1 unmapped skip)

Craft open verified the repo page (title "GitHub - microsoft/debugpy:
An implementation of the Debug Adapter Protocol for Python · GitHub",
https://github.com/microsoft/debugpy/) but the capture was contaminated
(FirebirdSQL release page, shared session) and discarded unread.
Context (github.com) quotes: "An implementation of the Debug Adapter
Protocol for Python 3."; "Fully formed attach configuration that can be
used with VS Code 'debug.startDebugging' API."; and, from the distinct
`microsoft/vscode-python-debugger` repo, "A Visual Studio Code
extension that supports Python debugging with debugpy."

- **Ambiguous-wording skips (2):** Python (`tech:python` exact) — "for
  Python 3" carries no listed verb (the implementation-of object is the
  Debug Adapter Protocol, not Python); VS Code (`tech:vscode` exact,
  "Visual Studio Code") — "can be used with" is non-listed wording
  (the lane-3 crossws→ws "prebundled with" precedent). Both targets are
  2-space supported, so wording, not shape, blocks these.
- **Ambiguous-subject skip (1):** the vscode-python-debugger extension
  — "supports … with debugpy" runs extension → debugpy; the subject is
  a different product (and repo), not this debugpy record.
- **Unmapped skip (1):** Debug Adapter Protocol — exact catalog search
  (`Debug Adapter Protocol`/`DAP`) = 0 records.

### 2. `tech:deck-gl-core` — none drafted (1 ambiguous + 3 unmapped skips)

First Craft attempt contaminated (capture = honojs/hono release page,
discarded); the clean retry captured the same deck.gl homepage as the
layers attempt. Quote (heading + body): "Integration with Base Map
Providers — While deck.gl works standalone without a base map, it plays
nicely with your favorite base map libraries such as Google Maps,
Mapbox, ArcGIS, MapLibre, and more."

- **Ambiguous skip (1):** Mapbox (exact `tech:mapbox`, target
  supported) — "plays nicely with" is non-listed wording, and the
  subject is the deck.gl umbrella framework, not specifically the
  deck.gl **Core** subpackage this record denotes.
- **Unmapped skips (3):** Google Maps (exact search = 0; only distinct
  wrappers such as `tech:googlemaps-js-api-loader`), ArcGIS (exact =
  0), MapLibre (exact "MapLibre" = 0; `tech:maplibre-gl` "MapLibre GL"
  is a distinct name). ("React interface" in the "React Friendly"
  section carries no listed verb; not tallied.)

### 3. `tech:deck-gl-layers` — none drafted (1 ambiguous + 3 unmapped skips)

Clean Craft capture of the identical deck.gl homepage (same quote as
§2; "A Layered Approach to Data Visualization — deck.gl allows complex
visualizations to be constructed by composing existing layers" is
generic in-product framing). Same verdict as §2 for the Layers
subpackage: Mapbox ambiguous (umbrella subject + "plays nicely"
wording), Google Maps / ArcGIS / MapLibre unmapped. No draft.
(Statements naming this record's own class — layers — with no other
product are not edges.)

### 4. `tech:deprecated` — none drafted (2 ambiguous + 1 unmapped skip)

Craft clean capture is the docs welcome page (TOC/API index). Verb
hits are API-index labels only: "Sphinx directive integration",
"Google docstring integration", "NumPy docstring integration". Context
(introduction page): "The Python Deprecated Library complements it:
deprecation messages built from a reason and a version, docstring
updates (Sphinx, Google or NumPy formats), local warning filters and
deprecated parameters." Table: reStructuredText → `deprecated.sphinx`
(inserts `.. deprecated::` directives); Google → `deprecated.google`;
NumPy → `deprecated.numpy`.

- **Ambiguous-mapping skips (2):** Sphinx (exact `tech:sphinx`) and
  NumPy (exact `tech:numpy`) — both are named as **docstring formats**
  the library's modules emit sections for, not as products the library
  integrates with in a statement with a listed verb; mapping the NumPy
  docstring *format* onto the NumPy library product would be inference
  (lane-2 cachetools→Python precedent).
- **Unmapped skip (1):** Google — exact search = 0 records (and here a
  format name). The "complements" sentence's object is the stdlib
  `warnings.deprecated()` API, with non-listed wording; not drafted.

### 5. `tech:dexie` — none drafted (4 ambiguous-subject skips)

Craft clean capture of https://dexie.org/ — now a Dexie Cloud product
page. Quotes: "Any framework — Works with any JavaScript framework or
library. React Vue Angular Svelte"; testimonial "Integrating Dexie
Cloud was seamless. Sync and auth worked in minutes…"; "Social Login
Integration — Google, Microsoft, and GitHub login options work
seamlessly across all platforms…" (of Dexie Auth).

- **Ambiguous-subject skips (4):** React, Vue, Angular, Svelte — each
  maps exactly (`tech:react`, `tech:vue`, `tech:angular`,
  `tech:svelte`), and "Works with…" is literal wording, but the
  homepage's subject is the **Dexie Cloud** hosted product (the
  testimonials say so explicitly), not this Dexie library record — the
  lane-1/2 host-product ambiguous-subject precedent (opencode plugins /
  SPIRE). The framework names also stand as a bare logo-style list
  after the generic "any JavaScript framework" sentence.
- Not drafted (prose only, not tallied): "JavaScript" as the
  works-with object class (exact search = 0 records); IndexedDB and
  Yjs/Y.js mentions with no listed verb attaching ("Store data, files
  and Yjs documents"); the Dexie Auth social-login line (subject Dexie
  Auth; Google/Microsoft/GitHub have no exact records).

### 6. `tech:distlib` — none drafted (1 ambiguous + 1 unmapped skip)

Craft clean capture is the welcome/TOC page: "a library of packaging
functionality which is intended to be used as the basis for third-party
packaging tools" (generic; no product named). Context (overview):
"Distlib is a library which implements low-level functions that relate
to packaging and distribution of Python software."; "The package
`distlib.version` … also support for working with 'legacy' versions
(`setuptools`/`distribute`) and semantic versions."

- **Ambiguous-mapping skip (1):** setuptools (exact
  `tech:setuptools`) — "support for working with" attaches to *legacy
  versions*, with setuptools/distribute named parenthetically as
  examples of such versions; mapping onto the setuptools product would
  be inference (lane-3 cython→Python precedent).
- **Unmapped skip (1):** distribute (exact search = 0 records).
  Python/PyPI/PEP-440/PEP-508 mentions carry no listed verb toward a
  named product (contrast lane-3 coverage→python "supported on:
  Python…"); the Craft TOC's "Python version and platform
  compatibility" heading is a heading, not a statement.

### 7. `tech:elixir` — none drafted (1 existing-reverse-pair skip, 1 unmapped)

Craft capture discarded (capture = pola-rs/polars page; open had
verified the official homepage). Context (official blog, "Elixir Design
Goals"): "Elixir is meant to be compatible with the Erlang VM and the
existing ecosystem." / "Elixir runs in the same virtual machine and is
compatible with OTP."

- **Existing-reverse-pair skip (1):** Erlang (exact `tech:erlang`,
  target 2-space supported) — the statement is literal "compatible
  with", but the catalog already carries the reverse pair:
  `tech:erlang → tech:elixir`, `alternative_to`, `verified`
  ("Elixir compiles to the same BEAM VM as Erlang and reuses OTP
  supervision…"). Lanes 1–3 drafted only pairs absent in **either**
  direction, so this is skipped and noted; the leader may add
  `elixir → erlang` `works_with` knowing the reverse `alternative_to`
  edge exists, or judge the pair already covered.
- **Unmapped skip (1):** OTP — exact catalog search = 0 records
  ("Erlang VM" itself maps to `tech:erlang` as the product above;
  BEAM hits only the distinct `tech:beam` Apache Beam).

### 8. `tech:etcd` — none found (honest)

Craft clean capture of https://etcd.io/ (homepage). Verb search: zero
hits for integrat/connect/compatib/support/works-with/built-for. Text:
"etcd is a strongly consistent, distributed key-value store…"; "Read
and write values using standard HTTP tools, such as curl { json }"
(http example — `tech:curl` exists exactly, but no listed verb attaches
to it; prose only, not tallied); "Used by" logos and the "CNCF project"
footer name no product with an integration statement. No Context
request spent (cap) — the examined official homepage carries no prose
statement to extract. No draft.

### 9. `tech:expo-vector-icons` — none found (honest)

Craft clean capture redirected to the icon browser at
https://icons.expo.fyi/Index: the full text is the `@expo/vector-icons`
icon-font catalogue (AntDesign, Feather, Ionicons, MaterialIcons, …,
thousands of icon names — the sole verb-pattern hit is the icon named
"disconnect"). Bundled icon-font family names are contents, not
integration statements, and no other product is named in prose. The
one Context request (expo.github.io) returned low-relevance Expo
Router docs (subject: Expo Router, a different product) with no
statement about this record. No draft.

### 10. `tech:faker-js-faker` — none found (honest)

Craft clean capture of https://fakerjs.dev/: "Faker — Generate massive
amounts of fake (but realistic) data for testing and development."
Verb search: the only hit is "Support Faker on OpenCollective"
(donation appeal; Open Collective has no exact catalog record, and it
is not an integration statement). No other product is named. No
Context request spent (cap). No draft.

### 11. `tech:fast-csv` — 1 edge drafted, 1 ambiguous-wording skip

Craft clean capture of https://c2fo.github.io/fast-csv/. Quotes: "Fast-CSV
— CSV Parser and Formatter"; "Built on top of the Node.js Stream API,
so you can work with APIs you are familiar with."; "TypeScript — Built
with typescript from the ground up."

- **Drafted:** `tech:fast-csv` → `tech:nodejs`, `works_with`,
  `unknown`, source https://c2fo.github.io/fast-csv/. Node.js maps to
  exactly one catalog record. Drafted on the lane-2 openid
  "built on top of" precedent form (built-on wording, never stronger);
  flagged as a non-literal form in the evidence note.
- **Ambiguous-wording skip (1):** TypeScript (exact
  `tech:typescript`, target supported) — "Built with typescript" is
  non-listed wording, unlike the built-for/built-on family above.
- Style checks: SOURCE `relationships: []`. TARGET `tech:nodejs.md`
  first line `  - target_id: "tech:bun"` (2-space, supported). No
  existing pair in either direction.

### 12. `tech:fastmcp` — 1 edge drafted (flagged), 1 generic skip

First Craft capture timed out (no text trusted); the clean retry
captured https://gofastmcp.com/. Homepage quotes: "Build tools, connect
systems and add interactive interfaces."; "Clients — Connect to any
MCP server, local or remote, from Python or the command line."; "Give
users forms, tables and charts they can use directly in compatible MCP
clients."; "FastMCP 4 is built for the new MCP protocol". The drafted
statement is from Context (docs integration page): "When generating an
MCP server from FastAPI, FastMCP uses OpenAPIProvider (v3.0.0+) under
the hood to source tools from your FastAPI app's OpenAPI spec." / "We
recommend using the FastAPI integration for bootstrapping and
prototyping…" (page: https://gofastmcp.com/docs/integrations/fastapi).

- **Drafted (flagged):** `tech:fastmcp` → `tech:fastapi`,
  `integrates_with`, `unknown`. FastAPI maps to exactly one catalog
  record (`tech:fastapi`), target 2-space supported, no existing pair
  either direction. The wording is the integration-docs noun form
  ("the FastAPI integration"; generate-a-server-from-FastAPI) rather
  than a literal "integrates with" verb — drafted and flagged; leader
  may skip at the conservative pass.
- **Generic skip (1):** MCP clients / the MCP protocol — "compatible"
  attaches to the generic class "MCP clients", and the remaining
  statements are framework-purpose claims ("framework for building MCP
  servers", "built for the new MCP protocol"), not a statement naming
  a specific other product (`tech:mcp` exists exactly as a name, but a
  protocol-class mention is generic, lane-1 precedent). Homepage code
  (`GitHubProvider(...)`, `auth = …`), the `Claude Code / Codex /
  OpenCode` agent-setup list, and "Connect your identity provider"
  carry no listed verb toward a named product; not tallied.
- Style checks: SOURCE `relationships: []`. TARGET `tech:fastapi.md`
  first line `  - target_id: "tech:python"` (2-space, supported).

## Skipped-reason tally

| reason | count |
|---|---:|
| edges drafted | 2 |
| stagehand-style / non-sequence-flow target | 0 |
| unmapped named products (DAP; Google Maps ×2 records, ArcGIS ×2, MapLibre ×2; Google; distribute; OTP) | 10 |
| ambiguous subject, mapping, or wording (debugpy: Python "for", VS Code "used with", extension reverse-subject; deck.gl: Mapbox ×2 records; deprecated: Sphinx/NumPy formats; dexie: React, Vue, Angular, Svelte; distlib: setuptools; fast-csv: TypeScript "built with") | 13 |
| generic mention (fastmcp: "compatible MCP clients" class) | 1 |
| existing reverse pair (elixir → erlang; catalog already has erlang → elixir `alternative_to`) | 1 |
| records with no edge drafted | 10 of 12 (all except fast-csv, fastmcp) |

Edges by record: fast-csv 1, fastmcp 1. All `status_candidate:
"unknown"`. Both target `.md` blocks are applier-supported 2-space
block sequences, and no drafted pair already exists in either direction
in `generated/catalog.json`. Named products examined with no listed
verb attached (deck.gl React interface; etcd curl/CNCF; dexie
JavaScript/IndexedDB/Yjs; distlib Python/PyPI; expo icon-font names;
faker Open Collective; fastmcp GitHubProvider/Claude Code/OpenCode
list) are discussed in the per-record prose and are not in the tally
above, which counts only verb-statement skips.

## Verification (no apply)

- JSON parses (`python3 -m json.tool` OK); both edges match the applier
  id pattern, use `integrates_with`/`works_with` with
  `status_candidate: "unknown"`, carry https official `source_url`s,
  respect the 5-per-record cap (1 per record), and neither pair exists
  in either direction in the current catalog.
- Applier dry-run (default mode, nothing written):
  `npx tsx scripts/apply-staging-drafts.ts --drafts staging/relationship-research/2026-12-13-batch4.json`
  → exit 0, `drafts_processed: 2`, `applied_edges: 2`,
  `skipped_edges: 0`, `conflicts: []`.
- `git status`/`git diff` for the two drafted source `.md` files
  (`fast-csv.md`, `fastmcp.md`) show no change from this lane (dry-run
  wrote nothing); the only new files from this lane are the two batch4
  staging files (other working-tree changes belong to parallel lanes).

## Caveats for leader

- `generated/catalog.json` was the selection/resolution source per
  brief; the working tree has many unrelated uncommitted changes from
  other lanes (untouched). Pool moved 209 → 204 since lane 3 because
  the lane-3 composer/coverage/crossws/csv-parse/cython edges are now
  in the catalog.
- Craft contamination/failed attempts hit 4 of 14 despite back-to-back
  open+capture in a single script (shared browser session across
  concurrent lanes): debugpy (capture = FirebirdSQL releases,
  discarded unread), deck-gl-core attempt 1 (capture = honojs/hono
  release), elixir (capture = pola-rs/polars pyproject), fastmcp
  attempt 1 (capture timeout). The two retries (deck-gl-core, fastmcp)
  captured cleanly and used the cap exactly (14/14); no further retries
  were available for debugpy/elixir, whose verdicts rest on Context.dev
  highlights of the official URLs instead.
- Context budget was capped at 6 sequential requests by the brief.
  Context covered the two contaminated domains, the timed-out domain,
  and the three thinnest clean captures. etcd, dexie, faker-js-faker
  and the deck.gl records had no Context pass (cap) — their verdicts
  rest on the clean Craft homepage captures alone; a docs-deep second
  pass (notably etcd.io/docs and dexie.org/docs, where the Dexie Cloud
  vs Dexie library subject split could be resolved) is the leader's
  call.
- Weakest drafted edges: fastmcp → fastapi (integration-noun wording,
  not a literal "integrates with" verb) and fast-csv → nodejs
  ("built on top of" form, lane-2 openid precedent). Both are flagged
  in their evidence notes. Everything dropped on wording/subject
  grounds (debugpy "for Python"/"used with VS Code", deck.gl "plays
  nicely", dexie "Works with…" on the Dexie Cloud page, distlib
  setuptools parenthetical, deprecated format names, fast-csv
  "built with") would need a leader judgment call to draft.
- `tech:elixir → tech:erlang` is a literal "compatible with" statement
  with an exact, supported target, skipped **only** because the reverse
  pair (`erlang → elixir`, `alternative_to`, verified) already exists.
  Flagged here for the leader rather than in the drafts file.
- Direction warning inherited from lanes 1–3 stands: the applier
  appends to the **source** record; target block shape was checked
  literally per brief anyway. All 12 source records are supported
  shapes (`[]` ×10, absent for elixir/etcd), so both drafted edges are
  source-supported regardless.
