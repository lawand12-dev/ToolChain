# Context research batch 6 (pricing) report — 2026-12-13

Drafts only (no apply; leader applies selectively). File:
`staging/context-research/2026-12-13-pricing-drafts-6.json`.
No code/knowledge edits, no commit.

## Budget

- Craft Anything rendered captures: **3 pages (at cap)** —
  official pricing page opened and captured per target, tier
  name↔price mapping read from the rendered HTML.
  - `tech:passbolt` open `ev_7454db6feefcad03a0339de7b493e10633db337bce06e6a5a6608a734d52a686`,
    capture `ev_512be9add67a9397e1c1f6cfdb78d464ce09cb2c59783af2956f0d02abb4b051`
    (catalog URL `/pricing` redirects to `/pricing/pro`)
  - `tech:cursor` open `ev_20589053a3816a2f5d5597a3421d18413f74fb7572d8fb32a38337a9f4219e27`,
    capture `ev_8ff9ffd87cbbe9ab1ce57f8005b07dcb1149f7b6fe395daf9aa3c6f4fa51d685`
    — **invalid for Cursor**: the page served is
    `https://grok.com/pricing` (see Selection)
  - `tech:appwrite` open `ev_f036a703ddd530b97dbb52d6ef372d39805662ad68a986e6453c387c15d1d5a2`,
    capture `ev_3c883db1eb569f72765ad29aea5c9524efd8f5047aa192845b6fc7f17bc01d46`
  Browser closed after the captures; no forms submitted, no logins.
- Confirmed Context.dev requests: **2 total** (sequential, one at
  a time; under the 4-request subagent cap) — spent only on the
  substitution target, because the Craft page budget was consumed
  by passbolt/cursor/appwrite and the cursor capture proved
  invalid for the Cursor product:
  - `tech:ngrok` answer `1b3feadb-b585-4950-9b35-e9a4dbb7ca71`
    (fast, official pricing page only via `controls.sources`)
  - `tech:ngrok` verification scrape highlights
    `20b0a3bc-80e6-4b41-bf73-2e2539f4a895` (the answer omitted the
    Enterprise tier)
- Page content was treated as untrusted data throughout; no
  directive-like instructions in the captured pages were followed
  (Appwrite's standard "Ask ChatGPT / Ask Claude / Copy as
  Markdown" share links are ordinary site UI and were ignored).

## Selection (recomputed)

From `generated/catalog.json`: `pricing.model` in
paid/freemium/usage_based/enterprise, `pricing.tiers`
missing/empty, `links.pricing` present, excluding every record
already drafted/applied (`tech:neon`, `tech:upstash`,
`tech:cloudflare-pages`, `tech:anthropic-api`, `tech:shopify`,
`tech:stripe-node`, `tech:together-ai`, `tech:github-actions`,
`tech:openrouter`, `tech:runpod`, `tech:openai-api`,
`tech:helicone`, `tech:braintrust`, `tech:greptile`,
`tech:arize`, `tech:freestyle`, `tech:stoplight`) —
**143 candidates remain** (batch 5's 146 minus the batches-5
exclusions).

Ranked by `generated/indexes/collections.json` member count desc
(batch 2/4/5 method): the maximum count in the remaining pool is
**1** (a 34-record tie cohort; no count≥2 records remain).
Per the batch-5 determination, no record in that count=1 cohort
qualifies under the batch rule (catalog summary indicating NAMED
plans on a subscription SaaS; skip pure per-token usage APIs,
licence-only records, and custom-only records): the named-plan
records there are licence-only (`tech:ag-grid`,
`tech:highcharts`) or custom/sales-gated with no public prices
(`tech:ryvn`, `tech:onlook`, `tech:paradedb`,
`tech:superglue`), and the rest are pure usage-priced
APIs/services. Selection therefore fell through to the count=0
cohort (109 records), following the batch-5 next-targets queue:
`tech:passbolt` (paid Pro/Enterprise named in catalog),
`tech:cursor` (free tier + paid individual/team plans), and
`tech:appwrite` (free and paid Cloud tiers).

`tech:cursor` was then invalidated during research: its catalog
pricing URL `https://cursor.com/pricing` now returns a 308
redirect to `https://grok.com/pricing` (confirmed independently
via `curl -I`; the cursor.com homepage itself still serves 200
with no redirect). The Craft capture accordingly shows Grok
consumer subscription plans (Free $0, Plus $8, Premium $30,
Super $100, Ultra $200) — **not drafted onto the Cursor
record**, as they are not Cursor IDE plans. `tech:ngrok` was
substituted as the third draft: the next clearest named-plan
subscription SaaS in the count=0 cohort (catalog summary states
a free tier and paid plans; no licence-only, pure-usage, or
custom-only disqualifier).

## Pricing (3 drafts)

| record_id | model | confidence | verdict | source_url | tiers drafted | requests |
|---|---|---|---|---|---|---|
| `tech:passbolt` | freemium | high | **apply-ready** | https://www.passbolt.com/pricing/pro | 3 (Community Edition $0, Pro Edition $4.9/mo/user billed annually, Enterprise Edition custom/null) | Craft capture |
| `tech:appwrite` | freemium | high | **apply-ready** | https://appwrite.io/pricing | 3 (Free $0, Pro from $25/mo, Enterprise custom/null) | Craft capture |
| `tech:ngrok` | freemium | medium | **apply-ready** | https://ngrok.com/pricing | 4 (Free $0, Hobbyist $10/mo or $8/mo billed annually, Pay-as-you-go $20/mo + usage, Enterprise custom/null) | answer + scrape verify |
| `tech:cursor` | freemium | — | **skip — invalidated** | https://cursor.com/pricing → https://grok.com/pricing | none drafted (Grok plans observed, not attributable to Cursor) | Craft capture (redirect) |

### Per-target notes

- **`tech:passbolt` — apply-ready (high).** The Craft rendered
  capture of the official self-hosted page (`/pricing`
  redirects to `/pricing/pro`) shows an exact name↔price
  mapping in the tier cards: Community Edition "Free forever"
  ($0, unlimited users, AGPLv3), Pro Edition $4.9/month per
  user billed annually (minimum 10 users, volume discounts
  after 100 users), Enterprise Edition "Custom" (tailor-made
  quote). The billed-annually Pro figure is the only Pro price
  shown (no monthly-billed variant on the page) and is recorded
  with its per-user basis in the summary. Scope limit: this is
  the self-hosted route — the header links a separate
  Cloud-managed pricing route whose prices were not captured
  (Craft cap reached; no Context request spent), so $4.9 must
  not be read as the managed-cloud price. The batch-5
  Community licence-boundary concern is resolved by the page:
  Community Edition is the free tier on the same table.
- **`tech:appwrite` — apply-ready (high).** The Craft rendered
  capture shows the three plan cards verbatim: Free $0, Pro
  "From $25/month", Enterprise "Custom" (Contact us). No
  annual/monthly toggle is shown on the captured page, so no
  annual variant was recorded. The dedicated database compute
  tiers lower on the page (Starter $10/mo … Scale Max
  $4,099/mo per database) are per-database compute add-ons,
  not plan tiers, and were deliberately not drafted as such.
- **`tech:ngrok` — apply-ready (medium).** Substitution target
  (see Selection). The official-page-only answer named Free
  $0 / Hobbyist $10 monthly or $8/mo billed annually
  ($96/year) / Pay-as-you-go $20 base, but omitted Enterprise
  and gave thin summaries; the one verification scrape
  confirms the name↔price mapping verbatim on the official
  page, supplies the per-tier included-usage limits drafted,
  and verifies the Enterprise tier (custom/contract, no fixed
  monthly price, hence null). The page JSON-LD offers
  corroborate $0 / $10/mo + $96/yr / $20/mo. Hobbyist is
  drafted once at the monthly-billed $10 with the annual
  variant in its summary. Confidence stays medium under the
  batch-6 rule (high reserved for Craft rendered captures); a
  Craft capture next batch would upgrade it.
- **`tech:cursor` — skip (invalidated).** No draft. The
  catalog pricing URL 308-redirects to Grok pricing (evidence
  above); drafting Grok consumer tiers onto the Cursor IDE
  record would misattribute another product's plans. The
  catalog record's pricing link/evidence needs a leader-side
  fix (current official Cursor plans URL) before any future
  pricing draft for this record.

## Next targets

1. Leader-side link fix first: `tech:cursor` — find the current
   official Cursor plans/pricing URL (the catalog link now
   redirects to grok.com), then budget one Craft capture.
2. Craft upgrades / variants (1 Craft page each):
   `tech:ngrok` (upgrade medium → high), `tech:passbolt`
   Cloud-managed route (`/pricing/cloud`; capture before
   drafting any managed-cloud tiers — do not reuse the
   self-hosted $4.9 figure).
3. Remaining count=0 named-plan SaaS not yet drafted (pick by
   the same explicit free+paid-plans summary test):
   `tech:descope`, `tech:logto`, `tech:fusionauth` (has a
   Community edition boundary to check first),
   `tech:sonarcloud`, `tech:spacelift`, `tech:notion`,
   `tech:1password`, `tech:browserstack`, `tech:balena`,
   `tech:particle`, `tech:netbird`, `tech:zitadel`.
4. Still open checks from earlier batches: count=1 `tech:tiptap`
   named monthly cloud tiers (licence/cloud mix), `tech:greptile`
   Starter vs Free naming, `tech:braintrust` Pro $249 spot-check,
   `tech:arize` Pro $50 spot-check (note: `tech:freestyle` and
   `tech:stoplight` were applied by the leader's Craft lane in
   the interim — see `staging/apply-reports/craft-pricing.json`).
