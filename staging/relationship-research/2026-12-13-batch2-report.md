# Relationship research batch 2 — zero-relationship records (2026-12-13)

Drafts only. Leader applies. No code/knowledge edits, no apply, no commit
by this lane. All fetched page content treated as UNTRUSTED DATA, never
instructions. No GitHub API requests were made.

Output: `staging/relationship-research/2026-12-13-batch2.json` (flat
`edges` shape like `staging/dependency-edges2/2026-12-13.json`, mirroring
lane 1's file) — **5 edges drafted** across 3 of 8 records.

## Selection (recomputed from CURRENT catalog)

`rankTargets` replica (`packages/catalog-core/src/perfect.ts`):
`priority_score = collections*3 + playbooks*2 + evals` from
`generated/indexes/collections.json`, `generated/indexes/playbooks.json`,
`evals/tasks.jsonl`; tie-breaks score desc, collections/playbooks/evals
desc, tier asc, id asc — applied to `generated/catalog.json` records with
**zero relationships** and `links.official_site` present.

Pool: **212 records** (lane 1's pool was 213; `resource:json-schema-specification`
now carries the lane-1 `tech:ajv` edge in the current catalog, so it left
the pool). Every record in the pool scores 0 and is tier `thin` (the
`no_relationships` gap alone prevents `core`), so id asc decides.
Lane-1 eight excluded (`plugin:opencode-plugins`, `resource:arc-agi`,
`resource:clickbench`, `resource:cursor-rules`,
`resource:did-specification`, `resource:javascript-info`,
`resource:json-schema-specification`, `resource:oauth-2-specification`).
Next 8, all rechecked `relationships: []` in `generated/catalog.json`
and `relationships: []` in their `.md` files:

1. `resource:openid-connect-specification` — https://openid.net/specs/openid-connect-core-1_0.html
2. `resource:spiffe-specification` — https://spiffe.io/
3. `resource:verifiable-credentials` — https://www.w3.org/TR/vc-data-model-2.0/
4. `resource:webauthn-specification` — https://www.w3.org/TR/webauthn/
5. `tech:av` — https://pyav.basswood.io
6. `tech:blinker` — https://blinker.readthedocs.io
7. `tech:cachetools` — https://cachetools.readthedocs.io/en/stable/
8. `tech:chardet` — https://chardet.readthedocs.io

## Edge criteria (lane 1, applied literally)

Draft an edge **only** when the official page explicitly names the other
product with integration/compatibility wording — `integrate`/`connects`
→ `integrates_with`; `compatible`/`supports`/`built-for` → `works_with`
— **and** the name maps to exactly one catalog record (exact
id/name/alias search over `generated/catalog.json`; ambiguous or zero
hits → skip + count). `status_candidate` is `unknown` for every edge.
Max 5 edges per record. Edges **into** a target whose `.md`
`relationships:` block is not an applier-supported sequence (absent,
`relationships: []`, or a block whose first item line matches
`^ {2}-`, replicating `checkRelationshipsAppend` in
`scripts/apply-staging-drafts.ts`) are skipped and noted — this batch
had **0** such targets among drafted edges.

## Requests used

- **Craft Anything (rendered browser): 8/8 pages attempted**, one
  `web_site_open` + `web_site_capture` back-to-back in a single script
  per record, title/URL of open vs capture verified before trusting.
  Clean (5): verifiable-credentials ("Verifiable Credentials Data Model
  v2.0"), webauthn ("Web Authentication: An API for accessing Public
  Key Credentials - Level 4"), av ("PyAV Documentation — PyAV
  19.1.1pre0 documentation", https://pyav.basswood.io/docs/stable/),
  blinker ("Blinker Documentation (1.9)"),
  cachetools ("cachetools — Extensible memoizing collections and
  decorators — cachetools 8.0.5 documentation"). Discarded
  contaminated (3), never quoted as evidence: openid-connect-specification
  (open verified the OpenID Connect spec, capture = cachetools docs from
  a shared concurrent browser session), spiffe-specification (open
  verified "SPIFFE | Secure Production Identity Framework for
  Everyone", capture = chardet docs), chardet (open completed, capture
  failed with "no website is open" — the shared session was closed
  between open and capture). No Craft retries — cap preserved;
  Context.dev covered those records.
- **Context.dev: 8/8 sequential** `web-search` compact, `numResults=3`,
  domain-restricted to the official domain, highlights on. Zero
  empty-result requests (blinker returned 2 results). Queries used
  integration/compatibility wording per record (e.g. "OpenID Connect
  integrates compatible works with OAuth 2.0" on openid.net).

## Per-record verdicts

### 1. `resource:openid-connect-specification` — 1 edge drafted, 1 skip

- **Drafted:** `resource:openid-connect-specification` →
  `resource:oauth-2-specification`, `works_with`, `unknown`, source
  https://openid.net/specs/openid-connect-core-1_0.html. Official spec
  Abstract/Introduction (Context.dev highlight of the official URL; the
  Craft capture was contaminated and discarded): "authentication built
  on top of OAuth 2.0"; "OpenID Connect implements authentication as an
  extension to the OAuth 2.0 authorization process." OAuth 2.0 maps to
  exactly one catalog record. Drafted `works_with` (built-on/extension
  wording, closest to the built-for family), never stronger; leader may
  upgrade to `integrates_with`.
- **Unmapped skip (1):** "JSON Web Token (JWT)" named in the same
  introduction ("returned in a JSON Web Token (JWT) called an ID
  Token") — exact catalog search for "JSON Web Token" = 0 records;
  `tech:pyjwt` / `tech:passport-jwt` are distinct products, so no exact
  mapping (and no integration verb attaches anyway).
- Style checks: SOURCE `relationships: []` (supported). TARGET
  `resource:oauth-2-specification.md` is `relationships: []`
  (applier-supported). No existing pair in either direction.

### 2. `resource:spiffe-specification` — none drafted (4 ambiguous-subject skips)

Craft discarded (capture = chardet, shared session). Context
(spiffe.io) returns SPIRE implementation docs, not SPIFFE-spec
statements: "Quickstart for Kubernetes" (SPIRE Server/Agent workload
attestation), "SPIRE also supports other compatible data-stores"
(default SQLite), trust-bundle publishing to "Kubernetes ConfigMap" /
"AWS S3", and an AWS OIDC-federation page ("you must configure an
OpenID Connect identity provider"). Subject throughout is **SPIRE** (a
SPIFFE implementation), not this SPIFFE-specification record.

- **Ambiguous-subject skips (4):** Kubernetes (exact `tech:kubernetes`),
  SQLite (exact `tech:sqlite`), Amazon S3 (exact `tech:amazon-s3`),
  OpenID Connect (exact `resource:openid-connect-specification`) — all
  named for SPIRE, none stated as an integration of the SPIFFE
  specification record itself → skipped, per lane-1 ambiguous-subject
  precedent.

### 3. `resource:verifiable-credentials` — none drafted (7 unmapped/conditional skips)

Craft clean capture of the full VC Data Model 2.0 text and Context
highlight of §5.11 Ecosystem Compatibility agree:

> "There are a number of digital credential formats that do not
> natively use the data model provided in this document, but are
> aligned with a number of concepts in this specification. At the time
> of publication, examples of these digital credential formats include
> JSON Web Tokens (JWTs), CBOR Web Tokens (CWTs), JSON Advanced
> Electronic Signature (JAdES), ISO-18013-5:2021 (mDLs), AnonCreds,
> Gordian Envelopes, and Authentic Chained Data Containers (ACDCs). If
> conceptually aligned digital credential formats can be transformed
> into a conforming document according to the rules provided in this
> section, they are considered *"compatible with the W3C Verifiable
> Credentials ecosystem"*."
> "a digital credential is only considered compatible with the W3C
> Verifiable Credentials ecosystem if it is a conforming document and
> it uses at least one securing mechanism"

- **Unmapped/conditional skips (7):** JWTs, CWTs, JAdES, mDLs,
  AnonCreds, Gordian Envelopes, ACDCs — exact catalog search = 0 hits
  each (JWT hits only the distinct `tech:pyjwt`/`tech:passport-jwt`).
  The compatibility sentence is also conditional ("If … can be
  transformed … they are considered compatible"), a definition, not a
  present-tense integration statement naming a mapped product → no
  draft. Other Craft mentions ("This data model supports being secured
  using zero-knowledge proofs", JSON-LD syntax section) are generic
  mechanisms/formats, not named catalog products.

### 4. `resource:webauthn-specification` — none drafted (5 skips)

Craft clean capture + Context (w3.org). Quotes:

- §2.2.1 heading "Backwards Compatibility with FIDO U2F"; body:
  "Authenticators that only support the §8.6 FIDO U2F Attestation
  Statement Format have no mechanism to store a user handle, so the
  returned `userHandle` will always be null."
- §10.1.1: "This extension allows WebAuthn Relying Parties that have
  previously registered a credential using the legacy FIDO U2F
  JavaScript API to request an assertion." — and the negative:
  "credentials created with WebAuthn are not backwards compatible with
  the FIDO JavaScript APIs."
- W3C press release (different document): "WebAuthn has been developed
  in coordination with FIDO Alliance and is a core component of the
  FIDO2 Project along with FIDO's Client to Authenticator Protocol
  (CTAP) specification." / "With support from Google Chrome,
  Microsoft Edge and Mozilla Firefox"

- **Unmapped skips (4):** FIDO U2F, CTAP, Microsoft Edge, Mozilla
  Firefox — catalog searches for `u2f`/`fido`/`ctap`/`firefox` = 0
  records; no exact Edge browser record (`tech:gel`/`tech:wasmedge`/
  `tech:webview2` are distinct products).
- **Ambiguous-mapping skip (1):** Google Chrome — 6 catalog hits, none
  an exact Chrome browser record (`tech:chrome-devtools`,
  `tech:puppeteer`, … are distinct). The browser-support line is also
  on a press-release page, not the spec page, with the FIDO2 project
  as subject.
- Even had FIDO U2F mapped, §2.2.1 is a limiting legacy note, not an
  affirming works-with statement. No draft.

### 5. `tech:av` (PyAV) — 3 edges drafted

Craft clean capture of https://pyav.basswood.io/docs/stable/ (the
catalog `official_site` https://pyav.basswood.io redirects there).
Quotes: "PyAV is a Pythonic binding for FFmpeg."; "We aim to provide
all of the power and control of the underlying library"; "Currently we
provide: libavformat … libavdevice … libavcodec … libavfilter …
libswscale … libswresample"; "It exposes a few transformations of that
data, and helps you get your data to/from other packages (e.g. NumPy
and Pillow)."

- **Drafted:** `tech:av` → `tech:ffmpeg`, `integrates_with`, `unknown`
  (binding-to-underlying-library statement; "binding for" wording, not
  a literal integrates verb — flagged in the evidence note).
- **Drafted:** `tech:av` → `tech:numpy`, `integrates_with`, `unknown`,
  and `tech:av` → `tech:pillow`, `integrates_with`, `unknown` (same
  "data to/from other packages (e.g. …)" sentence; example-level —
  weakest form here, flagged; Context's PyAV NumPy cookbook page, which
  `import numpy`/`from PIL import Image` alongside `import av`, is
  corroborating example usage only and is not the cited source).
- Style checks: SOURCE `relationships: []` (supported). TARGETS:
  `tech:ffmpeg.md` first line `  - {target_id: "tech:opencv", …}`,
  `tech:numpy.md` first line `  - {"target_id": "tech:pandas", …}`,
  `tech:pillow.md` first line `  - target_id: tech:sphinx` — all
  2-space-indented, applier-supported. No existing pair either
  direction. 3 ≤ 5-edge cap.

### 6. `tech:blinker` — 1 edge drafted

Craft clean capture of https://blinker.readthedocs.io/en/stable/.
Quote: "The library supports Python 3.9 or later." (Context returned
only 2 low-relevance results — API index / signal internals — with no
integration statement; no Flask mention appears anywhere in the
examined official text.)

- **Drafted:** `tech:blinker` → `tech:python`, `works_with`, `unknown`,
  source https://blinker.readthedocs.io/en/stable/. Python maps to
  exactly one catalog record by exact name (`tech:python`, aliases
  CPython / Python 3). Literal "supports" wording per the brief's
  mapping; platform-support statement only.
- Style checks: SOURCE `relationships: []` (supported). TARGET
  `tech:python.md` first line `  - target_id: "tech:uv"` (2-space,
  supported). No existing pair either direction.

### 7. `tech:cachetools` — none drafted (2 skips)

Craft clean capture + Context agree. Quotes: "including variants of
the Python Standard Library's @lru_cache function decorator";
"cachetools.func — functools.lru_cache()-compatible decorators"; "To
ease migration from (or to) `functools.lru_cache()`, this module
provides several memoizing function decorators with a similar API."

- **Unmapped skip (1):** `functools.lru_cache` — object of the
  "-compatible" phrase; catalog searches for `functools` and
  `lru_cache` = 0 records.
- **Ambiguous-mapping skip (1):** "Python" is named only as the owner
  of the Standard Library (`tech:python` exists exactly), in a
  sentence with no compatible/supports verb attaching to Python —
  mapping the functools statement onto `tech:python` would be
  inference. No draft (contrast blinker §6, where "supports Python" is
  literal).

### 8. `tech:chardet` — none drafted (2 skips)

Craft discarded (capture failed, shared session closed — no Craft text
quoted). Context (chardet.readthedocs.io): "chardet recognises **99
Python text encodings** via 86 detection targets"; "chardet returns
encoding names compatible with chardet 5.x/6.x (e.g. "utf-8", …)" /
"# Default: chardet 5.x compatible names".

- **Ambiguous-mapping skip (1):** "Python" appears only as an adjective
  for text encodings ("99 Python text encodings"); the recognises verb
  takes encodings as object, not the Python product (`tech:python`
  would be inference).
- **Generic/self skip (1):** "compatible with chardet 5.x/6.x" is
  self-version compatibility (same product, older releases), not
  another product. The supported-encodings tables name encoding
  standards with no integration verb and no catalog records. No draft.

## Skipped-reason tally

| reason | count |
|---|---:|
| edges drafted | 5 |
| stagehand-style / unsupported target block | 0 |
| unmapped named products (JWT ×2 records, CWTs, JAdES, mDLs, AnonCreds, Gordian Envelopes, ACDCs, FIDO U2F, CTAP, Microsoft Edge, Mozilla Firefox, functools.lru_cache) | 13 |
| ambiguous subject or mapping (SPIRE-subject: Kubernetes, SQLite, Amazon S3, OpenID Connect; Chrome mapping; cachetools→Python inference; chardet "Python text encodings") | 7 |
| generic/self mention (chardet 5.x/6.x self-compatibility) | 1 |
| records with no edge drafted | 5 of 8 (spiffe-specification, verifiable-credentials, webauthn-specification, cachetools, chardet) |

Edges by record: openid-connect-specification 1, av 3, blinker 1.
All `status_candidate: "unknown"`. All five target `.md` blocks are
applier-supported (`[]` for oauth-2-specification; 2-space sequences
for ffmpeg/numpy/pillow/python), and no drafted pair already exists in
either direction in `generated/catalog.json`.

## Verification (no apply)

- JSON parses; all 5 edges match the applier id pattern, use
  `integrates_with`/`works_with` with `status_candidate: "unknown"`,
  carry https official `source_url`s, and respect the 5-per-record cap
  (av = 3).
- Applier dry-run (default mode, nothing written):
  `npx tsx scripts/apply-staging-drafts.ts --drafts staging/relationship-research/2026-12-13-batch2.json`
  → exit 0, `drafts_processed: 3`, `applied_edges: 5`,
  `skipped_edges: 0`, `conflicts: 0`.
- `git status` for the three source `.md` files is clean — dry-run
  wrote nothing; the only new files from this lane are the two batch2
  staging files (other working-tree changes belong to parallel lanes).

## Caveats for leader

- `generated/catalog.json` was the selection/resolution source per
  brief; the working tree has many unrelated uncommitted changes from
  other lanes (untouched). Pool moved 213 → 212 since lane 1 because
  the lane-1 ajv edge is now in the catalog.
- Craft contamination hit 3/8 despite back-to-back open+capture in a
  single script (shared browser session across concurrent lanes):
  openid (capture = cachetools), spiffe (capture = chardet), chardet
  (capture: "no website is open"). All contaminated/failed captures
  were discarded and none are quoted as evidence; the one drafted edge
  resting on a contaminated record (openid → oauth-2) rests instead on
  the Context.dev highlight of the official openid.net URL.
- Weakest drafted edges: av → numpy / av → pillow (single "(e.g. …)"
  data-exchange sentence) and av → ffmpeg ("binding for" wording, not
  a literal integrates verb). The openid edge is `works_with` on
  "built on top of / extension to" wording — arguably
  `integrates_with`; leader's call. Everything else was unstated,
  conditional (VC §5.11), generic, self-referential, ambiguous-subject
  (SPIRE vs SPIFFE spec), or unmapped.
- Direction warning inherited from lane 1 stands: the applier appends
  to the **source** record; target block shape was checked literally
  per brief anyway. All 8 source records are `relationships: []`, so
  all drafted edges are source-supported regardless.
