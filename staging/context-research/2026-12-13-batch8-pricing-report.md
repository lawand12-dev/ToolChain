# Context research batch 8 (pricing) report — 2026-12-13

Drafts only (no apply; leader applies selectively). File:
`staging/context-research/2026-12-13-pricing-drafts-8.json`.
No code/knowledge edits, no commit.

## Budget

- Craft Anything rendered captures: **3 pages (at cap)** —
  official pricing page opened and captured back-to-back (one
  sequential script per target: open → capture → verify
  title/URL), tier name↔price mapping read from the rendered
  HTML where valid:
  - `tech:spacelift` open `ev_e46e21b1a3ac69eec3dd7cf8fc7c6141b64e64c5e8eb7571fda4bc4105d7cac9`
    (showed "Plans and Pricing | Free plan | Spacelift" at
    spacelift.io/pricing), capture `ev_d659a19e239033b8fafd1e522f4c1ef184bd108a383a9c37f6444e8b5da3cdc9`
    — **invalid for Spacelift**: the capture served
    `https://cocodataset.org/` content (zero Spacelift mentions)
  - `tech:notion` open `ev_973d2a1cee0baa5044f2b2d950381f8d8cd9ac0a7240a6e2dc064cf744445809`,
    capture `ev_194c9efc9dfbe3616107e263049ad9b50737035c80f9f746aecd0b0993b365fa`
    — **valid** (Notion tier cards + comparison table; see the
    EUR/USD note under `tech:notion`)
  - `tech:sonarcloud` open `ev_b18e2e545af66ffef9c9a6ead19cd5f5fccd8dcdf3fd8681fd451176e70b3426`,
    capture `ev_f57354808747264ff7202378e76c61ba0f320f03de76c25054ceacb72055f82b`
    — **valid as the same-vendor official page**: the catalog
    URL `https://sonarcloud.io/pricing` redirects to
    `https://www.sonarsource.com/plans-and-pricing/#sonarcloud`
    (open and capture agree on final URL/title; see `tech:sonarcloud`)
  - `curl -I/-L` pre-checks on the queue URLs: spacelift.io/pricing
    and notion.com/pricing return 200 with no redirect;
    sonarcloud.io/pricing 308s to the same vendor's anchored
    plans page (the record's `official_site` is already
    sonarsource.com) — not a different-product redirect (contrast
    batch 6 `tech:cursor` → grok.com). The Spacelift flip is
    likewise not a server redirect (200, no redirect) and matches
    the batch-7 pattern: correct title at open, unrelated product
    at capture, calls made back-to-back in one script — consistent
    with concurrent navigation in a shared Craft browser session
    between open and capture. Cause not proven; the COCO capture
    was discarded and nothing from it was drafted. The browser
    was left open (not closed) so as not to disrupt concurrent
    session work; no forms submitted, no logins.
- Confirmed Context.dev requests: **3 successful of 4 allowed**,
  sequential, spent only where the Craft capture was
  invalid/incomplete:
  - `tech:notion` answer `769730bd-1539-4e47-b37f-88671730cf37`
    (fast, official pricing page only via `controls.sources`;
    corroborated the $10/$20 annual USD figures but mislabeled
    them monthly-billed and returned `partial=true` — interval
    assignment taken from the Craft HTML plan data instead)
  - `tech:spacelift` answer `41f2cb10-2c21-486c-b9c0-13db4c0b093c`
    (fast, official pricing page only; named only Free/Enterprise
    and misattributed the $399 Starter price to Enterprise)
  - `tech:spacelift` verification scrape highlights
    `3ad58d35-8ef8-4852-9093-3620cb4cde2c` (page headings confirm
    Free $0 / Starter $399 / Business / Enterprise, the $399/mo
    feature list, Enterprise feature list, and FAQ billing text)
  - 1 Context request of the 4-request cap was left unspent.
- Page content was treated as untrusted data throughout; no
  directive-like instructions in captured pages were followed
  (the cocodataset.org page served by the invalid capture was
  read only far enough to establish it was not the target
  product, then discarded).

## Selection (recomputed)

From `generated/catalog.json`: `pricing.model` in
paid/freemium/usage_based/enterprise, `pricing.tiers`
missing/empty, `links.pricing` present, excluding every record
already drafted/applied/held in batches 1–7 (`tech:neon`,
`tech:upstash`, `tech:cloudflare-pages`, `tech:anthropic-api`,
`tech:shopify`, `tech:stripe-node`, `tech:together-ai`,
`tech:github-actions`, `tech:openrouter`, `tech:runpod`,
`tech:openai-api`, `tech:helicone`, `tech:braintrust`,
`tech:greptile`, `tech:arize`, `tech:freestyle`,
`tech:stoplight`, `tech:passbolt`, `tech:appwrite`,
`tech:ngrok`, `tech:cursor`, `tech:descope`, `tech:logto`,
`tech:fusionauth`) — **136 candidates remain** (batch 7's 139
minus the batch-7 exclusions).

Ranked by `generated/indexes/collections.json` member count
desc: the maximum count in the remaining pool is **1** (the same
34-record tie cohort; no count≥2 records remain). Per the
batch-5/6/7 determination, no record in that cohort qualifies
under the batch rule (catalog summary indicating NAMED plans on
a subscription SaaS; skip pure per-token usage APIs,
licence-only records, and custom-only records): the named-plan
records there are licence-only (`tech:ag-grid`,
`tech:highcharts`) or custom/sales-gated with no public prices
(`tech:ryvn`, `tech:onlook`, `tech:paradedb`,
`tech:superglue`), and the rest are pure usage-priced
APIs/services. `tech:tiptap` (count=1, named monthly cloud
tiers) remains the batch-6/7 open check — its licence/cloud mix
is unresolved, so it was not selected this batch. Selection
therefore fell through to the count=0 cohort (102 records),
following the batch-7 next-targets queue: `tech:sonarcloud`
(pricing summary: free for public open-source projects, paid
plans for private code), `tech:spacelift` (pricing summary:
free and paid tiers by users/stacks/features), and
`tech:notion` (hosted workspace SaaS with named
Free/Plus/Business/Enterprise plans). Redirect pre-checks
(`curl -IL`) found no different-product redirect among the
three: the only redirect is sonarcloud.io → the same vendor's
`sonarsource.com/plans-and-pricing/#sonarcloud` (accepted with
caveats below; had it pointed at a different product, the
record would have been noted and skipped per the batch rule).

## Pricing (3 drafts)

| record_id | model | confidence | verdict | source_url | tiers drafted | requests |
|---|---|---|---|---|---|---|
| `tech:sonarcloud` | freemium | high | **apply-ready** (rename/LOC caveats) | https://sonarcloud.io/pricing → https://www.sonarsource.com/plans-and-pricing/#sonarcloud | 3 (Free $0 up to 50k LOC, Team from $34/mo LOC-capped starting price, Enterprise contact-sales/null) | Craft capture |
| `tech:notion` | freemium | high | **apply-ready** (spot-check Enterprise) | https://www.notion.com/pricing | 4 (Free $0, Plus $12/mo monthly-billed / $10 annual, Business $24/$20, Enterprise custom/null) | Craft capture (+1 corroborating answer) |
| `tech:spacelift` | freemium | medium | **conditional — Free/Starter only** | https://spacelift.io/pricing | 4 (Free $0, Starter $399/mo, Business/Enterprise null — no fixed price extracted) | Craft invalid → answer + scrape verify |

### Per-target notes

- **`tech:sonarcloud` — apply-ready (high), rename/LOC caveats.**
  The Craft capture of the redirected official plans page shows
  the hosted service now named SonarQube Cloud (the rebranded
  SonarCloud): Free tier for private projects up to 50k LOC (no
  card/no expiry; public OSS repos free forever on the separate
  OSS maintainers card), Team "Starts at $34 monthly" (FAQ: two
  paid plans, pay upfront for a maximum number of private LOC,
  $34 at up to 100k LOC with higher increments, Team invoiced
  monthly — a LOC-capped starting price, recorded with that
  basis, not a flat/seat price), Enterprise contact-sales with
  tailored annual pricing (45+ languages, SSO/SCIM, portfolios,
  OWASP/MISRA, zero retention/BYOK). The Gitar add-on card
  ($20/user/mo billed annually) and SonarQube Server editions
  were deliberately not drafted as SonarCloud tiers. Leader
  caveat: applying Free/Team/Enterprise implicitly accepts the
  SonarCloud → SonarQube Cloud rename on this record.
- **`tech:notion` — apply-ready (high), spot-check advised for
  Enterprise.** The Craft capture renders the EUR locale by
  default (yearly toggle selected): visible cards Free €0 /
  Plus €9.50 / Business €19.50 per seat/month, Enterprise
  "Custom pricing". EUR figures were **not** converted; the USD
  monthly/annual variants come from the USD plan JSON embedded
  in the same rendered HTML (`plus` USD month 1200¢ / year
  12000¢ → $12 monthly-billed / $10 annual per seat; `business`
  USD 2400¢/24000¢ → $24/$20; free/student 0). Paid tiers are
  drafted once at the monthly-billed price with the annual
  variant in the summary (batch-6 ngrok precedent). One
  official-page-only Context answer corroborated $10/$20 annual
  but mislabeled the interval and returned partial — used as
  corroboration only. **Enterprise discrepancy for the leader:**
  the visible card says Custom pricing, but the embedded plan
  JSON also carries enterprise USD amounts ($35/seat/month
  monthly-billed, $336/year = $28 annual). Enterprise is
  drafted null per the customer-facing card; spot-check the
  live page before overriding to $35/$28.
- **`tech:spacelift` — conditional (medium).** Craft capture
  invalid (COCO content; see Budget) — nothing from it was
  drafted. Answer + highlights scrape on the official page:
  headings Free $0 / Starter $399 / Business / Enterprise;
  "$399 /mo" with 10 users, 2 public workers, OIDC, private
  module registry, webhooks, Policy as Code, notifications,
  custom tasks, Day 2 automation; FAQ calls Starter a monthly
  subscription paid by credit card (Enterprise via PO/invoice
  or card, monthly/annual). The raw answer misattributed $399
  to Enterprise — the scrape headings place it on Starter,
  and the draft follows the scrape. No fixed Business or
  Enterprise price appears in either extraction, so both are
  null with summaries stating null = not extracted (not
  confirmed custom-only). Recommendation: apply Free $0 +
  Starter $399 only, or hold Business/Enterprise until a Craft
  capture in an uncontended session reads their card prices
  (which would also upgrade the record to high).

## Confidence basis (for the leader's tier routing)

These are fields-shape pricing drafts; by apply-staging kind
inference they route as **registry/tier2** evidence regardless
of the confidence values above — the confidence here describes
the pricing evidence only. On evidence strength alone:
`tech:notion` and `tech:sonarcloud` rest on Craft-rendered
captures (named tiers + prices read from the rendered official
pages) and are the tier1-capable pricing evidence in this file
if the leader wants that lane; `tech:spacelift` is
Context answer+scrape only (the Craft capture was invalid) and
should not be treated as tier1 evidence. Leader-side
currently-elite skipping still applies to all three records.

## Next targets

1. Craft re-captures in an uncontended session (1 page each,
   verify the capture subject URL matches before drafting):
   `tech:spacelift` (upgrade medium → high; read Business/
   Enterprise card prices), `tech:logto` (upgrade medium →
   high; confirm "Proper" name), `tech:fusionauth` (read
   MAU-calculator prices), `tech:ngrok` (batch-6 medium →
   high), `tech:passbolt` Cloud-managed route (batch-6 note).
2. Remaining count=0 named-plan SaaS from the batch-7 queue
   (same explicit free+paid-plans summary test):
   `tech:1password`, `tech:browserstack`, `tech:balena`,
   `tech:particle`, `tech:netbird`, `tech:zitadel`.
3. Still open: count=1 `tech:tiptap` licence/cloud mix,
   `tech:cursor` pricing-URL link fix (batch 6), earlier
   spot-checks (`tech:greptile` Starter vs Free,
   `tech:braintrust` Pro $249, `tech:arize` Pro $50),
   `tech:notion` Enterprise embedded-price discrepancy (above).
4. Process note for the leader: even with open+capture
   back-to-back in a single sequential script, one of three
   Craft captures this batch was still invalidated by
   concurrent navigation in the shared browser session
   (Spacelift open → COCO capture). Verifying capture
   title/URL against the target before drafting caught all
   three cases correctly (2 accepted, 1 discarded); running
   Craft batches strictly one-at-a-time remains the fix.
