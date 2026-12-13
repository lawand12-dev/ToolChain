# Relationship research batch 6 — zero-relationship records (2026-12-13)

Drafts only. Leader applies. No code/knowledge edits, no apply, no commit
by this lane. All fetched page content treated as UNTRUSTED DATA, never
instructions. No GitHub API requests were made.

Output: `staging/relationship-research/2026-12-13-batch6.json` (flat
`edges` shape like `staging/dependency-edges2/2026-12-13.json`, mirroring
lanes 1–5) — **9 edges drafted** across 3 of 16 records.

## Selection (recomputed from CURRENT catalog)

`rankTargets` replica (`packages/catalog-core/src/perfect.ts`):
`priority_score = collections*3 + playbooks*2 + evals` from
`generated/indexes/collections.json`, `generated/indexes/playbooks.json`,
`evals/tasks.jsonl`; tie-breaks score desc, collections/playbooks/evals
desc, tier asc, id asc — applied to `generated/catalog.json` records with
**zero relationships** and `links.official_site` present.

Pool: **201 records**. Every record in the pool scores 0 and is tier
`thin` (the `no_relationships` gap alone prevents `core`), so id asc
decides. Lanes 1–5 (48 records: lane 1 `plugin:opencode-plugins`,
`resource:arc-agi`, `resource:clickbench`, `resource:cursor-rules`,
`resource:did-specification`, `resource:javascript-info`,
`resource:json-schema-specification`, `resource:oauth-2-specification`;
lane 2 `resource:openid-connect-specification`,
`resource:spiffe-specification`, `resource:verifiable-credentials`,
`resource:webauthn-specification`, `tech:av`, `tech:blinker`,
`tech:cachetools`, `tech:chardet`; lane 3 `tech:command-r-plus`,
`tech:composer`, `tech:compressorjs`, `tech:coverage`,
`tech:cropperjs`, `tech:crossws`, `tech:csv-parse`, `tech:cython`;
lane 4 `tech:debugpy`, `tech:deck-gl-core`, `tech:deck-gl-layers`,
`tech:deprecated`, `tech:dexie`, `tech:distlib`, `tech:elixir`,
`tech:etcd`, `tech:expo-vector-icons`, `tech:faker-js-faker`,
`tech:fast-csv`, `tech:fastmcp`; lane 5 `tech:filelock`,
`tech:flatbuffers`, `tech:flatpickr`, `tech:formatjs-intl`,
`tech:fullcalendar-core`, `tech:gltf-transform-core`, `tech:he`,
`tech:homebrew`, `tech:howler`, `tech:hpack`, `tech:html2canvas`,
`tech:hyperframe`) excluded by id, and records that gained edges in the
meantime are absent from the current pool by the current-file check
(165 eligible after exclusions). Next 16, all rechecked
`relationships: []` in `generated/catalog.json`:

1. `tech:i18next` — https://www.i18next.com
2. `tech:interactjs` — https://interactjs.io
3. `tech:invoke` — https://docs.pyinvoke.org
4. `tech:itsdangerous` — https://itsdangerous.palletsprojects.com/
5. `tech:janus` — https://janus.conf.meetecho.com
6. `tech:js-joda-core` — https://js-joda.github.io/js-joda
7. `tech:jsonpath-ng` — https://jsonpath-ng.readthedocs.io/en/latest/
8. `tech:jsonref` — https://jsonref.readthedocs.io/en/latest/
9. `tech:k6` — https://k6.io
10. `tech:kafkajs` — https://kafka.js.org
11. `tech:konva` — https://konvajs.org/
12. `tech:launchdarkly` — https://launchdarkly.com
13. `tech:lightweight-charts` — https://www.tradingview.com/lightweight-charts/
14. `tech:lingui-core` — https://lingui.dev
15. `tech:lottie-react-native` — https://airbnb.io/lottie/#/react-native
16. `tech:markupsafe` — https://markupsafe.palletsprojects.com/

Source `.md` shapes: `relationships: []` for all sixteen
(applier-supported). No source uses a non-sequence flow block.

## Edge criteria (lanes 1–5, applied literally)

Draft an edge **only** when the official page explicitly names the other
product with integration/compatibility wording — `integrate`/`connects`
→ `integrates_with`; `compatible`/`supports`/`works-with`/`built-for`
→ `works_with` — **and** the name maps to exactly one catalog record
(exact id/name/alias search over `generated/catalog.json`; ambiguous or
zero hits → skip + count). `status_candidate` is `unknown` for every
edge. Max 5 edges per record (`tech:k6` has exactly 5). Edges **into**
a target whose `.md` `relationships:` block is not an
applier-supported sequence (absent, `relationships: []`, or a block
whose first item line matches `^ {2}-`, replicating
`checkRelationshipsAppend` in `scripts/apply-staging-drafts.ts`) are
skipped and noted; targets with a non-sequence flow `relationships:`
block are likewise skipped. No drafted target uses either unsupported
shape; all nine drafted targets are 2-space block sequences.
Variant-mismatch subjects (docs/pages for a different product variant
than the record) are skipped and noted: `tech:janus` (multistream
homepage, §5), `tech:lottie-react-native` (umbrella Lottie page, §15),
and the Lingui-umbrella supports sentence for `tech:lingui-core` (§14).

## Requests used

- **Craft Anything (rendered browser): 20/20 page attempts used** (16
  initial + 4 retries, the lane cap), one `web_site_open` +
  `web_site_capture` back-to-back in a single script per attempt to
  `/tmp/opencode/craft-rel6-<slug>` (retries to
  `craft-rel6-<slug>-retry`), title/URL of open vs capture verified
  before trusting; contaminated captures discarded unread (only capture
  URL metadata used to identify contamination, never quoted as
  evidence). Clean attempts (6): invoke ("Welcome to Invoke's
  documentation!", https://docs.pyinvoke.org/en/stable/), janus
  ("Janus WebRTC Server (multistream): About Janus",
  https://janus.conf.meetecho.com/), js-joda-core ("Manual | js-joda",
  https://js-joda.github.io/js-joda/), jsonpath-ng ("Python JSONPath
  Next-Generation", https://jsonpath-ng.readthedocs.io/en/latest/),
  kafkajs ("KafkaJS · KafkaJS, a modern Apache Kafka client for
  Node.js", https://kafka.js.org/), konva retry ("Konva - JavaScript
  Canvas 2d Library", https://konvajs.org/). Discarded contaminated
  (14 attempts), never quoted as evidence: i18next attempt 1 (capture =
  aws.amazon.com/lambda) and retry (capture = a pytorch setup.py page);
  interactjs (capture = howlerjs.com); itsdangerous (capture =
  python-hyper.org); jsonref (capture = hunyuan.tencent.com); k6
  attempt 1 (capture = sencha.com/products/extjs) and retry (capture =
  clang.llvm.org); konva attempt 1 (capture = depot.dev/pricing);
  launchdarkly (capture = interactjs.io); lightweight-charts (capture =
  docs.pyinvoke.org/en/stable/); lingui-core attempt 1 (capture =
  cloud.google.com/storage) and retry (capture =
  js-joda.github.io/js-joda/); lottie-react-native (capture = a
  DeepSpeed setup.py page; the open itself had redirected to the
  umbrella https://lottie.airbnb.tech/ titled "React Native");
  markupsafe (capture = wiz.io). All contamination is the shared
  concurrent browser session across lanes. No retries remained after
  the four spent (i18next, konva, k6, lingui-core; only konva's retry
  captured cleanly).
- **Context.dev: 6/6 sequential** `web-search` compact, `numResults=3`,
  domain-restricted to the official domain, highlights on — the lane
  cap. Used for: i18next.com (contaminated Craft ×2), k6.io
  (contaminated Craft ×2), launchdarkly.com (contaminated Craft),
  lingui.dev (contaminated Craft ×2), itsdangerous.palletsprojects.com
  (contaminated Craft), jsonref.readthedocs.io (contaminated Craft).
  Zero empty-result requests (each returned 3 results). No Context
  requests for interactjs, lightweight-charts, lottie-react-native or
  markupsafe (cap; honest none-found verdicts), nor for the five other
  clean-Craft records. No GitHub API requests anywhere (rendered
  github.com pages inside contaminated captures were discarded unread).

## Per-record verdicts

### 1. `tech:i18next` — none drafted (13 ambiguous skips)

Both Craft attempts contaminated (captures discarded unread). Context
(i18next.com):

> "The i18next-community created integrations for frontend-frameworks
> such as React, Angular, Vue.js and many more." (homepage)
> "You can also use i18next with Node.js, Deno, PHP, iOS, Android and
> other platforms." (homepage)
> "react-i18next connects i18next to React" (react-i18next docs page)
> "The same translation files, the same format and the same `t()` work
> in React, Next.js, Astro, React Native, Node.js and Vue."
> (Introduction page)

- **Ambiguous-subject skips (10):** React, Angular, Vue via the
  community-integrations sentence — the integrations were *created by
  the i18next-community* (separate wrapper packages such as
  react-i18next), so the statement's subject/agent is the community,
  not an i18next integrates-with statement (lane-2/3 host/wrapper
  precedent; leader judgment call — see Caveats); React again via the
  react-i18next page, whose subject is the distinct react-i18next
  wrapper product (variant/product mismatch); and React, Next.js,
  Astro, React Native, Node.js, Vue via the "same files/format/`t()`
  work in …" sentence, whose subject is the translation files/format,
  not the i18next product (and "work in", not "works with").
- **Ambiguous-wording skips (3):** Node.js, Deno, PHP — "use i18next
  with …" is non-listed wording (lane-4 debugpy "can be used with"
  precedent). (iOS/Android carry no exact records; prose only.)
- All named products map exactly except as noted (`tech:react`,
  `tech:angular`, `tech:vue`, `tech:nextjs`, `tech:astro`,
  `tech:react-native`, `tech:nodejs`, `tech:deno`, `tech:php`), so
  wording/subject, not mapping, blocks every candidate. No draft.

### 2. `tech:interactjs` — none found (honest)

Craft open verified "interact.js - JavaScript drag and drop, resizing
and multi-touch gestures" at https://interactjs.io/ but the capture was
contaminated (howlerjs.com, shared session) and discarded unread. No
Context request spent (cap). No clean official text was examined, so
no statement can be quoted and no edge drafted. Leader may follow up.

### 3. `tech:invoke` — none drafted (1 unmapped skip)

Craft clean capture of https://docs.pyinvoke.org/en/stable/ is the
docs welcome/TOC page. The only product-naming verb hit is the sidebar
support line: "Professionally-supported Invoke is available with the
Tidelift Subscription."

- **Unmapped skip (1):** Tidelift — exact catalog search = 0 records
  (lane-3 coverage precedent). "Pythonic task execution" names no
  product with a listed verb (prose only). No draft.

### 4. `tech:itsdangerous` — none found (honest)

Craft capture discarded (capture = python-hyper.org; never quoted).
Context (itsdangerous.palletsprojects.com): signing use-cases list
(user ID in a URL, cookies, server/client round trip), a URL-safe
serializers page, and the Python module index. No other product is
named with any integration/compatibility wording in the examined
official text (Flask/Jinja2 do not appear). No draft.

### 5. `tech:janus` — none drafted (variant mismatch; no verb statement)

Craft clean capture of https://janus.conf.meetecho.com/ — but the page
is explicitly the **multistream** version: "Note Well: these are the
demos and documentation for the multistream version of Janus, which is
a new version. If you want to check the previous version of Janus
instead (i.e., 0.x, a.k.a. 'legacy') click here instead." The catalog
record (`tech:janus`, `github_repo: meetecho/janus-gateway`) denotes
the janus-gateway line, so this homepage is a variant-mismatch subject
per this lane's brief → skipped and noted; no statement from it is
drafted.

- Independently, the page carries no listed-verb statement naming
  another product: body text is capability prose ("implementing the
  means to set up a WebRTC media communication with a browser",
  "hence a C implementation", "pluggable modules"); "SIP" appears only
  in demo-nav labels and an example-plugin list (exact catalog search
  for `SIP` = 0 records). Prose only, not tallied. No draft.

### 6. `tech:js-joda-core` — none drafted (1 ambiguous-wording skip)

Craft clean capture of the full js-joda manual
(https://js-joda.github.io/js-joda/). Quotes: "js-joda is a port of the
threeten backport, which is the base for JSR-310 implementation of the
Java SE 8 java.time package."; "converting from a moment works the
same way" (code comments beside `nativeJs(moment())` examples);
"Immutability aligns well with pure functions and with the
architecture of frameworks like React and Flux."

- **Ambiguous-wording skip (1):** moment (`tech:moment` exact by name
  "Moment.js") — named only in conversion code comments ("converting
  from a moment works the same way"), not a prose works-with statement
  (lane-3 TOC/code-example precedent). Not drafted.
- Not drafted (prose only, not tallied): ThreeTen/Joda-Time (`port of`
  / `inspired by` wording; exact catalog search = 0 for both); Java /
  java.time (the port-of sentence's base is the threeten backport,
  subject not this record); Node/Browser install headings and locale
  "support" sentences (objects are features/locales/timezone data, not
  products); React/Flux "aligns well with" (non-listed wording, generic
  plural). No draft.

### 7. `tech:jsonpath-ng` — none drafted (1 unmapped skip)

Craft clean capture of https://jsonpath-ng.readthedocs.io/en/latest/.
Quotes: "An implementation of JSONPath for Python that aims to be
standards compliant, as defined in RFC 9535."; "This packages merges
both jsonpath-rw and jsonpath-rw-ext"; "The JSONPath syntax supported
by this library includes some additional features."

- **Unmapped skip (1):** RFC 9535 — the "standards compliant" object;
  exact catalog search = 0 records (a spec document, not a mapped
  product).
- Not drafted (prose only): `jsonpath-rw` / `jsonpath-rw-ext`
  (merges wording, non-listed; exact search = 0 each); Python named
  only as the implementation language ("for Python", "python
  operators") with no listed verb attaching to the Python product
  (lane-5 filelock→Python precedent). No draft.

### 8. `tech:jsonref` — 1 edge drafted

Craft capture discarded (capture = hunyuan.tencent.com, shared
session; never quoted). Context (jsonref.readthedocs.io):

> "`jsonref` is a library for automatic dereferencing of JSON
> Reference objects for Python (supporting Python 3.7+)."

- **Drafted:** `tech:jsonref` → `tech:python`, `works_with`,
  `unknown`, source https://jsonref.readthedocs.io/en/latest/.
  Python maps to exactly one record by exact name. Literal
  "supporting" wording; platform-support statement only (lane-2
  blinker→python form).
- Style checks: SOURCE `relationships: []`. TARGET `tech:python.md`
  first line `  - target_id: "tech:uv"` (2-space, supported). No
  existing pair in either direction.
- Not drafted (prose only): JSON Schema mode flag (spec mode, no
  integration verb toward a mapped product in the examined text).

### 9. `tech:k6` — 5 edges drafted (at cap), 1 ambiguous-mapping skip, 6 at-cap remainder

Both Craft attempts contaminated (captures discarded unread). Context
(k6.io, homepage "Integrations and Extensions" section):

> "k6 integrates with your dev tools. Extensions add new capabilities
> to k6." followed by the named list: Postman, New Relic, Visual
> Studio, Grafana, IntelliJ IDEA, Datadog … Kubernetes, Prometheus,
> Pub/Sub, Amazon SQS, Kafka, OpenTelemetry …

- **Drafted:** `tech:k6` → `tech:postman`, `tech:newrelic`,
  `tech:grafana`, `tech:intellij-idea`, `tech:datadog`, all
  `integrates_with`, `unknown`, source https://k6.io/index.html
  (Context result URL verbatim). Literal "k6 integrates with"
  wording; each name maps to exactly one catalog record. Drafted in
  page order at the 5-per-record cap (see next bullet for the one
  skipped list item and the remainder).
- **Ambiguous-mapping skip (1):** "Visual Studio" — the highlight
  item is identity-uncertain: `tech:visual-studio` ("Visual Studio")
  and `tech:vscode` ("Visual Studio Code") are distinct exact records,
  and the clipped highlight may have dropped "Code". Skipped rather
  than risk a wrong-target edge; Datadog (next named item) was drafted
  as the fifth edge instead. Leader may verify the full list item on
  the live page.
- **At-cap remainder (6, noted not drafted):** Kubernetes
  (`tech:kubernetes`), Prometheus (`tech:prometheus`), Pub/Sub
  (`tech:pubsub`), Amazon SQS (`tech:sqs`), Kafka (`tech:kafka`;
  additionally a 0-indent stagehand-style target), OpenTelemetry
  (`tech:opentelemetry`) — all exact and (except Kafka) 2-space
  supported, with no existing k6 pair, but beyond the 5-edge cap.
  The OSS page's "k6 can output test results to various backends like
  DataDog, Prometheus, NewRelic, Timescale, etc." corroborates the
  integrations framing; Timescale maps to no exact record (`Timescale`
  exact = 0; TimescaleDB is distinct), prose only.
- Style checks: SOURCE `relationships: []`. TARGETS all 2-space block
  sequences (postman `  - {target_id: "tech:bruno", …}`, newrelic
  `  - target_id: "tech:opentelemetry"`, grafana
  `  - target_id: "tech:prometheus"`, intellij-idea
  `  - {target_id: "tech:vscode", …}`, datadog
  `  - target_id: "tech:opentelemetry"`). No existing pair in either
  direction for any of the five. 5 = the per-record cap.

### 10. `tech:kafkajs` — none drafted (2 ambiguous-wording skips)

Craft clean capture of https://kafka.js.org/ (homepage, short). Quote:
"KafkaJS, a modern Apache Kafka client for Node.js"; "100%
Javascript, with no native addons required."

- **Ambiguous-wording skips (2):** Node.js (`tech:nodejs` exact) and
  Apache Kafka (`tech:kafka` exact; target additionally 0-indent
  stagehand-style) — named only in the "client for X" purpose phrase
  with no listed verb attaching to either product (lane-4 debugpy
  "for Python" / lane-5 filelock precedents). No draft.

### 11. `tech:konva` — 3 edges drafted, 1 stagehand-style, 1 generic, 1 ambiguous-subject skip

First Craft attempt contaminated (capture = depot.dev/pricing,
discarded); the clean retry captured https://konvajs.org/. Quotes:
"Framework integrations — Use Konva with JavaScript, React, Vue,
Svelte, or Angular."; "Multiplayer whiteboard — Connect Konva state
to a shared Yjs document." (demo caption); nav/footer "Framework
[links] React Vue Svelte Angular" / "Integrations React Vue Svelte
Angular".

- **Drafted:** `tech:konva` → `tech:react`, `tech:vue`,
  `tech:svelte`, all `integrates_with`, `unknown`, source
  https://konvajs.org/. Each maps to exactly one record. Drafted on
  the integration-noun heading form ("Framework integrations" +
  "Use Konva with …"), not a literal "integrates with" verb —
  flagged in every evidence note (lane-4 fastmcp precedent); leader
  may downgrade/skip at the conservative pass. Subject is Konva
  itself (contrast lane-4 dexie, where the "Works with" subject was
  the Dexie Cloud product).
- **Stagehand-style skip (1):** Angular (`tech:angular` exact, named
  in the same sentence) — `tech:angular.md` relationships block is
  0-indent (first item `- target_id: tech:typescript`); skipped per
  the target-style rule and noted.
- **Generic skip (1):** JavaScript — object of the same sentence;
  exact catalog search = 0 records (language class word).
- **Ambiguous-subject skip (1):** Yjs (`tech:yjs` exact, target
  `[]` supported) — "Connect Konva state to a shared Yjs document"
  subjects a demo whiteboard application, not a Konva integration
  statement. Nav/footer framework lists carry no verb beyond the
  drafted card sentence (not separately tallied).
- Style checks: SOURCE `relationships: []`. TARGETS `tech:react.md`
  (`  - target_id: "tech:vite"`), `tech:vue.md`
  (`  - target_id: "tech:vite"`), `tech:svelte.md`
  (`  - target_id: "tech:vue"`) — all 2-space, supported. No existing
  pair in either direction. 3 ≤ 5-edge cap.

### 12. `tech:launchdarkly` — none drafted (1 unmapped skip)

Craft capture discarded (capture = interactjs.io; never quoted).
Context (launchdarkly.com, Slack integration docs — all three results
Slack-only): "how to use the Slack webhook integration to set up Slack
incoming webhooks … LaunchDarkly sends an incoming webhook to Slack";
"Explore the powerful integration between LaunchDarkly and Slack";
"With LaunchDarkly's feature flagging platform integrated into Slack
…".

- **Unmapped skip (1):** Slack — integration-noun wording toward
  Slack is explicit, but exact catalog search for `Slack` = 0 records
  (only the distinct `mcp:slack-mcp`, `tech:slack-bolt`,
  `tech:slack-sdk`). Counted once per product across the repeated
  statements. No draft. (The subject matches this record — the
  LaunchDarkly platform — so this is purely a mapping gap; leader may
  revisit if a Slack product record is ever added.)

### 13. `tech:lightweight-charts` — none found (honest)

Craft open verified "Lightweight Charts™ library — TradingView" at
https://www.tradingview.com/lightweight-charts/ but the capture was
contaminated (docs.pyinvoke.org, shared session) and discarded unread.
No Context request spent (cap). No clean official text was examined,
so no statement can be quoted and no edge drafted. Leader may follow
up.

### 14. `tech:lingui-core` — none drafted (3 ambiguous-subject/variant, 1 generic skip)

Both Craft attempts contaminated (captures discarded unread). Context
(lingui.dev). The record is the `@lingui/core` package
(`npm_package: @lingui/core`); the site's statements subject the
**Lingui umbrella framework** (whose React/Vue/etc. bindings are
separate packages such as `@lingui/react`):

> "`@lingui/core` provides the essential intl functionality which
> works in any JavaScript project, while `@lingui/react` offers
> components for leveraging React rendering …" (homepage)
> "Lingui also supports various transpilers and build tools, such as
> Babel, SWC, and Vite." (Installation page)
> "Lingui is a lightweight … library … It brings compile-time macros
> … to React, React Native, Vue, SolidJS, Astro, Svelte, and Node.js."
> (homepage)

- **Ambiguous-subject/variant skips (3):** Babel, SWC, Vite — literal
  "supports" wording, but the subject is the Lingui umbrella, not
  this `@lingui/core` record (variant-mismatch rule; lane-1/2
  SPIRE/formatjs-toolchain precedent). Each maps exactly
  (`tech:babel`, `tech:swc`, `tech:vite`), so subject, not mapping,
  blocks them.
- **Generic skip (1):** JavaScript — the one sentence actually
  subjecting `@lingui/core` ("works in any JavaScript project") takes
  a generic project class as object; exact catalog search = 0.
- Not drafted (prose only): the umbrella "brings … to React, React
  Native, Vue, SolidJS, Astro, Svelte, and Node.js" and "bindings for
  React …, Vue, SolidJS, Astro, and Svelte" sentences (umbrella
  subject, non-listed verbs). No draft.

### 15. `tech:lottie-react-native` — none found (honest; variant mismatch noted)

Craft open of the catalog `official_site`
https://airbnb.io/lottie/#/react-native resolved to the umbrella
Lottie site at https://lottie.airbnb.tech/ (open title "React
Native"), but the capture was contaminated (a DeepSpeed setup.py
page, shared session) and discarded unread. The official_site is the
umbrella Lottie page (platform tabs), not `lottie-react-native`
package documentation — a variant-mismatch subject per this lane's
brief, noted here. No clean official text was examined and no Context
request was spent (cap), so no statement can be quoted and no edge
drafted. Leader may follow up on the package's own docs/README.

### 16. `tech:markupsafe` — none found (honest)

Craft open verified "MarkupSafe — MarkupSafe Documentation (3.0.x)" at
https://markupsafe.palletsprojects.com/en/stable/ but the capture was
contaminated (wiz.io, shared session) and discarded unread. No
Context request spent (cap). No clean official text was examined, so
no statement can be quoted and no edge drafted. Leader may follow up.

## Skipped-reason tally

| reason | count |
|---|---:|
| edges drafted | 9 |
| stagehand-style target (`tech:angular`) | 1 |
| unmapped named products (Tidelift, RFC 9535, Slack) | 3 |
| ambiguous subject, mapping, or wording (i18next: community React/Angular/Vue, react-i18next→React subject, work-in list React/Next.js/Astro/React Native/Node.js/Vue, use-with Node.js/Deno/PHP = 13; lingui: Babel/SWC/Vite umbrella subject = 3; konva→Yjs demo subject = 1; kafkajs: Node.js/Apache Kafka purpose phrase = 2; js-joda→moment code-comment = 1; k6→Visual Studio identity = 1) | 21 |
| generic mention (konva→JavaScript class word; lingui→"any JavaScript project") | 2 |
| already-existing pair | 0 |
| at-cap remainder, mapped but not drafted (k6 list beyond cap: Kubernetes, Prometheus, Pub/Sub, Amazon SQS, Kafka, OpenTelemetry) | 6 |
| variant-mismatch records with no candidate drafted (janus multistream homepage; lottie-react-native umbrella site) | 2 records |
| records with no edge drafted | 13 of 16 (all except jsonref, k6, konva) |

Edges by record: k6 5, konva 3, jsonref 1. All `status_candidate:
"unknown"`. All nine target `.md` blocks are applier-supported 2-space
block sequences, none uses a non-sequence flow block, and no drafted
pair already exists in either direction in `generated/catalog.json`.
Named products examined with no listed verb attached (js-joda
ThreeTen/Joda-Time/Java/Node headings; jsonpath-ng jsonpath-rw/-ext
merges and Python purpose phrases; invoke "Pythonic"; janus SIP/WebRTC
prose; lingui umbrella brings/bindings list; itsdangerous use-case
list) are discussed in the per-record prose and are not in the tally
above, which counts only verb-statement skips (plus the explicitly
labelled at-cap remainder).

## Verification (no apply)

- JSON parses (`python3 -m json.tool` OK); all 9 edges match the
  applier id pattern, use `integrates_with`/`works_with` with
  `status_candidate: "unknown"`, carry https official `source_url`s,
  respect the 5-per-record cap (k6 = 5 exactly, konva = 3, jsonref
  = 1), and neither direction of any drafted pair exists in the
  current catalog.
- Applier dry-run (default mode, nothing written):
  `npx tsx scripts/apply-staging-drafts.ts --drafts staging/relationship-research/2026-12-13-batch6.json`
  → exit 0, `drafts_processed: 3`, `applied_edges: 9`,
  `skipped_edges: 0`, `conflicts: []`.
- `git status`/`git diff` for knowledge `.md` files show no change
  from this lane (dry-run wrote nothing; the only new files from this
  lane are the two batch6 staging files — other working-tree changes
  belong to parallel lanes).

## Caveats for leader

- `generated/catalog.json` was the selection/resolution source per
  brief; the working tree has many unrelated uncommitted changes from
  other lanes (untouched). Pool: 201 records; 165 eligible after
  excluding lanes 1–5's 48 attempted ids (records that gained edges
  have already left the current pool).
- Craft contamination hit 14 of 20 attempts despite back-to-back
  open+capture in a single script (shared browser session across
  concurrent lanes). All contaminated captures were discarded unread
  and none are quoted as evidence; every drafted edge resting on a
  contaminated record (jsonref→python, all five k6 edges) rests
  instead on Context.dev highlights of the official URLs. The konva
  edges rest on the clean retry capture (first attempt contaminated).
- Context budget was capped at 6 sequential requests by the brief.
  Context covered six contaminated records. interactjs,
  lightweight-charts, lottie-react-native and markupsafe had neither
  clean Craft text nor a Context pass — honest none-found verdicts; a
  follow-up pass is the leader's call. `tech:lottie-react-native`'s
  catalog site is the umbrella Lottie page (variant mismatch), so a
  follow-up should target the package's own docs/README, not
  airbnb.io/lottie.
- Weakest drafted edges: konva→react/vue/svelte (integration-noun
  heading form, flagged in each evidence note — the lane-4 fastmcp
  precedent; leader may skip/downgrade). The k6 edges rest on one
  literal "k6 integrates with your dev tools." sentence plus its
  named list; drafting stopped at the 5-cap in page order after
  skipping the identity-uncertain "Visual Studio" item (distinct
  exact records `tech:visual-studio` vs `tech:vscode`), and six
  further mapped names (Kubernetes, Prometheus, Pub/Sub, Amazon SQS,
  Kafka — also stagehand-style — OpenTelemetry) are noted above for
  possible later drafting. jsonref→python is a platform-support
  statement only.
- Judgment calls dropped on subject grounds that a leader could
  revisit: i18next's homepage community-integrations sentence
  (React/Angular/Vue — skipped because the integrations were created
  by the i18next-community as separate wrapper packages, the
  SPIRE/formatjs precedent) and launchdarkly→Slack (explicit
  integration wording, dropped only because `Slack` has no exact
  catalog record).
- Direction warning inherited from lanes 1–5 stands: the applier
  appends to the **source** record; target block shape was checked
  literally per brief anyway. All 16 source records are
  `relationships: []`, so all drafted edges are source-supported
  regardless.
