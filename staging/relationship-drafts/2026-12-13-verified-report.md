# Relationship candidates verification — 2026-12-13

Verification only. Nothing was applied, no knowledge records were edited, and
the original candidates file was not modified.

- Input: `staging/relationship-drafts/2026-12-13.json` (205 candidates,
  `as_of` 2026-12-13; every candidate is `works_with` / `unknown` with a
  single `collection:<slug>` source and a `detail` of the form
  `co-members of collection "<slug>" (roles: ...)`).
- Verified against: `generated/catalog.json` (3,226 records, matching the
  candidates file's `catalog_records`) and
  `generated/indexes/collections.json` (37 collections).
- Output: `staging/relationship-drafts/2026-12-13-verified.json` — flat
  top-level `edges[]` in the `staging/dependency-edges2/2026-12-13.json`
  apply shape (`record_id`, `target_id`, `relation_candidate`,
  `status_candidate`, `evidence_note`, `source_url`), plus file-level
  `observed_at: 2026-12-13`, which `scripts/apply-staging-drafts.ts`
  requires to append per-edge evidence.
- Reference read: `scripts/apply-staging-drafts.ts` (flat-edge parsing,
  `TARGET_ID_PATTERN`, relation/status allowlists, dedupe by
  `(target_id, relation)` on the source record, and the
  `checkRelationshipsAppend` block-shape check).

## Counts

| | count |
|---|---:|
| candidates | 205 |
| verified edges (in verified file) | 187 |
| rejected | 18 |
| distinct source records (`record_id`) among verified edges — files an apply would edit | 41 |
| distinct endpoints among verified edges (`record_id` ∪ `target_id`) | 71 |
| distinct source records among all candidates | 41 |

Per collection (candidates → verified):

| collection | candidates | verified |
|---|---:|---:|
| flagship-developer-tools | 5 | 5 |
| supply-chain-signing-and-sbom-gate | 10 | 10 |
| yc-agent-runtime-startups | 50 | 40 |
| yc-agent-startups | 40 | 32 |
| yc-ai-quality-startups | 20 | 20 |
| yc-developer-startups | 50 | 50 |
| yc-infra-startups | 30 | 30 |

## Method

Each candidate got exactly one primary outcome, checked in this order:

1. Self-edge (`record_id == target_id`) → reject.
2. Either record missing from `generated/catalog.json` → reject.
3. Shape invalid for the applier (id pattern
   `^(tech|mcp|skill|plugin|resource):[a-z0-9]+(?:-[a-z0-9]+)*$`, relation /
   status allowlists) → reject.
4. Basis assertion false or ambiguous → reject. Literally checked: the
   slug in `source` exists in `generated/indexes/collections.json`; the
   slug quoted in `detail` equals it; both ids are in that collection's
   `members` and in `resolved_members`; both role snippets quoted in
   `detail` are prefixes of the member roles in the collection; and the
   pair is co-member in exactly one collection catalog-wide (so the
   claimed collection is the only pinning basis).
5. Duplicate of an existing catalog edge → reject: source record's
   `relationships` in `generated/catalog.json` already containing
   `(target_id, relation_candidate)`. (Also checked the reverse direction
   and any-relation-on-target: no hits either.)
6. Target record's `relationships:` block in its knowledge `.md`
   frontmatter is not an applier-supported sequence (absent, `[]`, or a
   block whose first item line matches `^ {2}-`, replicating
   `checkRelationshipsAppend`) → reject. See the direction warning below.
7. Otherwise verify. `relation_candidate` / `status_candidate` are copied
   unchanged (`works_with` / `unknown` for all 205; co-membership never
   upgraded). Edge order preserves candidate order.

Extra cross-check: no verified (or candidate) pair overlaps
`staging/dependency-edges2/2026-12-13.json` in either direction, so
applying both files cannot double-add the same pair under a different
relation.

## Rejected by reason

| reason | count |
|---|---:|
| self_edge | 0 |
| missing_record | 0 |
| invalid_candidate_shape | 0 |
| basis_false_or_ambiguous | 0 |
| existing_duplicate_catalog | 0 |
| unsupported_target_relationships_block | 18 |
| **total rejected** | **18** |

All 18 rejections are edges into `tech:mastra` (8) or `tech:mem0` (10).
Both records use stagehand-style 0-indent block sequences
(`relationships:` followed by `- target_id: ...` at column 0; likewise
their `evidence:` blocks), which `checkRelationshipsAppend` rejects.

Into `tech:mastra` (from `yc-agent-startups`): `tech:agent-relay`,
`tech:agentweb`, `tech:codag`, `tech:current`, `tech:hoplite`,
`tech:mirrors`, `tech:opencrawl`, `tech:tilion`.

Into `tech:mem0` (from `yc-agent-runtime-startups`): `tech:boxes-dev`,
`tech:expanse`, `tech:flashdrive`, `tech:fluid`, `tech:hue`,
`tech:isoquant`, `tech:nodus-compute`, `tech:rystic`, `tech:screenpipe`,
`tech:simulithic`.

### Direction warning on the 18 rejections (leader decision needed)

The brief said to check the **target** record's block shape. Applied
literally above. Note, however, that `scripts/apply-staging-drafts.ts`
appends edges to the **source** (`record_id`) record, never to the
target; the target only needs to exist in the catalog index. All 41
source records here have `relationships: []` (applier-supported) and
2-space `evidence:` blocks, so all 18 rejected edges would pass the
current applier source-side. If the intended check was source-side, these
18 are recoverable exactly as listed above (same transform:
`works_with`/`unknown`, ancestor collection evidence note, anchor URL).
They are excluded from the verified file as instructed.

## Transform

- `evidence_note` states the literal basis and its limit, for every edge:
  `co-members of collection <slug> in generated catalog (candidate basis, unverified beyond co-membership)`.
- `source_url`: `generated/indexes/collections.json` has no URL field for
  collections. The site's canonical form is the anchored collections
  page — route `/collections` with `id={col.slug}`
  (`apps/catalog-web/src/pages/CollectionsPage.tsx:95`; links built as
  `/collections#${slug}` in `LandingPage.tsx:613` and
  `QuickJumpModal.tsx:149`) on the `toolchain.run` domain. So:
  `https://toolchain.run/collections#<slug>`. This is the most honest URL
  available: there is no external source for co-membership (unlike the
  npm registry URLs in dependency-edges2). It proves co-listing only, not
  interoperability, and it is self-referential (our own catalog page).
- No strength upgrade: all verified edges remain `works_with` / `unknown`.

Sample of 3 verified edges (first three, candidate order):

```json
{
  "record_id": "tech:rsync",
  "target_id": "tech:curl",
  "relation_candidate": "works_with",
  "status_candidate": "unknown",
  "evidence_note": "co-members of collection flagship-developer-tools in generated catalog (candidate basis, unverified beyond co-membership)",
  "source_url": "https://toolchain.run/collections#flagship-developer-tools"
},
{
  "record_id": "tech:rsync",
  "target_id": "tech:docker-compose",
  "relation_candidate": "works_with",
  "status_candidate": "unknown",
  "evidence_note": "co-members of collection flagship-developer-tools in generated catalog (candidate basis, unverified beyond co-membership)",
  "source_url": "https://toolchain.run/collections#flagship-developer-tools"
},
{
  "record_id": "tech:rsync",
  "target_id": "tech:ffmpeg",
  "relation_candidate": "works_with",
  "status_candidate": "unknown",
  "evidence_note": "co-members of collection flagship-developer-tools in generated catalog (candidate basis, unverified beyond co-membership)",
  "source_url": "https://toolchain.run/collections#flagship-developer-tools"
}
```

## Dry-run check (no apply)

Ran the applier in its default dry-run mode against the verified file
(no `--apply`, so no files written):

```
npx tsx scripts/apply-staging-drafts.ts --drafts staging/relationship-drafts/2026-12-13-verified.json
mode: dry-run
drafts_processed: 41   applied_records: 41   applied_edges: 187
skipped_edges: 0   skipped_entries: 0   conflicts: 0
```

Exit 0, empty stderr, 187 planned edges with 187 planned per-edge
evidence entries across the 41 source records. `applied_fields: 0` and
`evidence_appended: 0` are expected: edge-only drafts append per-edge
evidence, which the summary counter does not count.

## Risks for the leader

1. **Target-shape rejections may be unnecessary (see direction warning).**
   18 edges into `tech:mastra` / `tech:mem0` are excluded only by the
   literal target-side rule. The current applier edits source records
   (all `[]`, supported), so those 18 would apply cleanly today. Decide
   whether to re-include them before applying.
2. **Co-membership is weak evidence for `works_with`.** Verification here
   is literal only: both ids are listed in the claimed collection. Most
   survivors come from YC cohort collections (15–20 startups per list);
   co-listing does not show the tools interoperate or are used together.
   Status stays `unknown`, so the catalog will not claim verification —
   but consider whether unknown-status `works_with` edges from cohort
   co-listing meet the bar at all, especially the `yc-*` sets (172 of 187).
3. **Evidence tier will be mislabeled on apply.** Flat edges are grouped
   as `kind: "registry"`, so the applier stamps each appended evidence
   entry `tier2_registry_advisory` with our own collections-page URL as
   `source_url`. That reads as external registry evidence; it is not.
   The claim text itself is honest (co-membership, unverified beyond it).
4. **Reverse pairs retained.** Four undirected pairs appear in both
   directions among the verified edges (no directed duplicates):
   `tech:agent-relay` ↔ `tech:agentweb`, `tech:agent-relay` ↔ `tech:codag`,
   `tech:agentweb` ↔ `tech:codag`, `tech:caution` ↔ `tech:gitcafe`.
   The applier dedupes per source record only, so both directions will
   apply. Catalog-wide, only 98 of 1,806 directed `works_with` edges have a
   reverse present, so one-direction is the norm — drop one direction per
   pair if that is the intent.
5. **Claim-length truncation.** The applier caps evidence claims at 260
   chars. 133 of the 187 assembled claims exceed the cap (max 317); the
   truncation cuts only the trailing `(source: <url>)` inside the claim
   text — the `evidence_note` survives intact in all 187, and the full URL
   is stored in the evidence entry's own `source_url` field. Cosmetic,
   but visible in records after apply.
6. **Volume.** Applying writes 187 relationship entries and 187 evidence
   entries across 41 record files (23 source records gain 5 edges each;
   the 18 sources whose mastra/mem0-targeted edge was rejected gain 4).
7. **Snapshot freshness.** Checks are against the current generated
   catalog (3,226 records) and collections index (claimed collections
   last reviewed 2026-12-11/12). If catalog or collections change before
   apply, re-verify; the dry-run above is cheap insurance. The
   `/collections#<slug>` URLs also assume the site serves that route and
   anchor as in source (`id={col.slug}`); website work is currently
   paused per `AGENTS.md`.
8. **`tech:mastra` / `tech:mem0` as sources later.** Their 0-indent
   `relationships:` and `evidence:` blocks will make the applier skip
   any future outbound edges from them until those files are normalized
   to 2-space (or `[]`) style. Out of scope here; noted for planning.
