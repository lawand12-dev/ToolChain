# Context research batch 14 (pricing) report — 2026-12-13

Drafts only (no apply; leader applies selectively). File:
`staging/context-research/2026-12-13-pricing-drafts-14.json`.
No code/knowledge edits, no commit.

## Budget

- Craft Anything rendered captures: **17 attempts on 5 targets**
  (one sequential script per attempt: open → capture → verify
  title/URL; capture output to `/tmp/opencode/craft-batch14-<slug>`;
  browser toolset already enabled, no `enable_toolset` call needed;
  three walkthrough goto+DOM attempts were used where standard
  captures kept failing on shared-session races, two of them later
  confirmed by clean standard captures):
  - `tech:workos` attempts 1–2 captures served FastMCP
    (`ev_b3d7e00a6deaeb90ad4aaa5a86b42ce001504c8692f6b8ebef044632c6959b9b`)
    and gedit (`ev_ffe7e6f6f0b0539cead5e79903b53ce54c33f844cc318bb224c987875f6ae67b`)
    — **invalid**, discarded; attempt 3 open
    `ev_7350d1ac71c4b494f4da8747614633f3ffb68be4068cb4c9e1d6c409192cc304`
    + capture `ev_2263338706a99673c7fa4b979e9aadb4572a78fa79a20007c69b26963b12f04e`
    — **valid** ("Pricing — WorkOS" at workos.com/pricing) but
    per-module per-unit pricing only → skipped (below; same
    verdict batch 13 reached independently)
  - `tech:chargebee` standard attempts 1–4 captures served
    python-hyper, html2canvas, Gremlin and pnpm GitHub
    (`ev_7859be3b2d98df77950bf5507cb3d7868510fa7f909177686125ab575a204e30`,
    `ev_fff4be6f846fdf2d33d8656b7a69106e9e955a31e74585f84266186d5ad2f945`,
    `ev_250f7a9ca85b3ed330a4b401b27758c644231c150370d64569fb48e9dafb2729`,
    `ev_c056daed0bd91e951fee488a40eccb038e268c5221dcdbd1ad86deaa97f8bc31`)
    — **invalid**, discarded; walkthrough goto
    `ev_42338f6e7e8b64cf42c2091e62a8099ac7ecc4ce3af3f261e81d3f15c099e96e`
    — **valid** DOM (step URL www.chargebee.com/pricing/, title
    "Plans and Pricing - Chargebee", canonical same); standard
    attempt open `ev_9e8dd8aba0f62c7e5b063f0ff4f55fe0bfaebe7e35576460964583787d47e10b`
    + capture `ev_4d4694a4500aefc4e1db9914ab1a564d34c69acd5c2a5675960626a92cd43b61`
    — **valid**, same title/URL → percentage-of-volume + demo-only
    skip (below)
  - `tech:launchdarkly` walkthrough
    `ev_78fedae03f6ff4da1a0a03b540d0ff7e9d7d6cbe304113255f4b2ddaa9bf13dc`
    — **valid DOM** (step URL launchdarkly.com/pricing/, DOM
    title/canonical "LaunchDarkly Pricing" at
    launchdarkly.com/pricing/; the evidence subject location
    showed a concurrent ibm.com navigation in the shared
    browser, but the captured DOM itself was verified as
    LaunchDarkly before use); standard open
    `ev_3253b16a12aed7230698ef0419ee8a0f1b2807e4d9072e9c1311c7695121f9fb`
    + capture `ev_0475f404893d1df0e3265c84e52c94509c0654ae11e555f9cc429036c54dc535`
    — **valid**, same title/URL → drafted on the standard pair
  - `tech:okta` standard attempt 1 capture
    `ev_90094bec80c4e597fd211d06cb86dde28267a0f3cdde6dff2a850741ff53be6a`
    served Nmap — **invalid**, discarded; walkthrough
    `ev_c7297304b5c8111b4b8b5168fbcae1822cef7dedd162a49961507ae8b1a67cf5`
    — **valid** DOM; standard open
    `ev_9a5c50b17ff9b4a6f447b4e2ea515daab69f3743333413f9246caca282b4bf34`
    + capture `ev_5127a98947eb9485815b883091aceaffa365abd18f10b619e76009d6fae5c0a7`
    — **valid** ("Plans and Pricing | Okta") → drafted
    (Workforce Identity suites; Customer Identity line noted)
  - `tech:picovoice` walkthrough
    `ev_227b0fc34b01a85527684c737af703fc61fe593bcace0c2c8179781916df0cab`
    goto picovoice.ai/pricing landed on picovoice.ai/contact/;
    standard open `ev_57568ef968b5f8494aaccfdc707a4ad483d5445dbb7ea0a2ac0e53829d85b686`
    + capture `ev_6dd237ca5feb6740c62273ddd1b16fd164c1d9f820fd6ed1b23497937985c66b`
    — **valid** ("Contact Picovoice Sales — On-Device AI for
    Enterprises" at picovoice.ai/contact/) → pricing URL
    redirects to a sales contact page, no public tiers → skipped
  - Contamination tally: **7 standard captures invalid** (workos
    ×2 → FastMCP/gedit, chargebee ×4 → python-hyper/html2canvas/
    Gremlin/pnpm, okta ×1 → Nmap), all discarded unread beyond
    title/URL verification. This is the batch-7…13 shared-session
    pattern at its worst (batch 13, running concurrently, also
    lost 11 of 17 captures, including a chargebee capture that
    served this batch's html2canvas subject and vice versa).
    Cause not proven; verifying capture title/URL before
    drafting caught every one. The browser was left open (not
    closed) so as not to disrupt concurrent session work; no
    forms submitted, no logins.
- Confirmed Context.dev requests: **0 successful of 2 allowed
  (under cap)**. No fallback was needed: both drafted records
  rest on valid Craft-rendered captures, and all three skips
  rest on valid Craft evidence (per-unit modules, percentage-
  of-volume + demo-only, redirect to contact page). In
  particular, this batch's two valid Chargebee captures close
  the re-capture batch 13 requested after its three Chargebee
  captures were all contaminated (batch 13 drafted Chargebee
  from a Context answer + scrape instead, and did not draft it).
- Page content was treated as untrusted data throughout; no
  directive-like instructions in captured pages were followed.
  Contaminated captures (FastMCP, gedit, python-hyper,
  html2canvas, Gremlin, pnpm, Nmap) were read only far enough
  to establish title/URL mismatch, then discarded.

## Selection (recomputed)

From `generated/catalog.json`: `pricing.model` in
paid/freemium/usage_based/enterprise, `pricing.tiers`
missing/empty, `links.pricing` present, excluding every record
already drafted/applied/held in batches 1–12 (`tech:neon`,
`tech:upstash`, `tech:cloudflare-pages`, `tech:anthropic-api`,
`tech:shopify`, `tech:stripe-node`, `tech:together-ai`,
`tech:github-actions`, `tech:openrouter`, `tech:runpod`,
`tech:openai-api`, `tech:helicone`, `tech:braintrust`,
`tech:greptile`, `tech:arize`, `tech:freestyle`,
`tech:stoplight`, `tech:passbolt`, `tech:appwrite`,
`tech:cursor`, `tech:descope`, `tech:logto`, `tech:fusionauth`,
`tech:sonarcloud`, `tech:spacelift`, `tech:notion`,
`tech:particle`, `tech:balena`, `tech:browserstack`,
`tech:zitadel`, `tech:netbird`, `tech:growthbook`, `tech:buf`,
`tech:hasura`, `tech:hyperdx`, `tech:signoz`, `tech:kinde`,
`tech:convex`) — **121 candidates remain** (batch 12's 124
minus signoz/kinde/convex, which now carry tiers).

Ranked by `generated/indexes/collections.json` member count
desc: the maximum count in the remaining pool is still **1**
(the same 34-record tie cohort; 87 records at count=0). Per the
batch-5/6/7/8/9/10/11/12 determination, no record in that
cohort qualifies (licence-only `tech:ag-grid`/`tech:highcharts`,
custom/sales-gated `tech:ryvn`/`tech:onlook`/`tech:paradedb`/
`tech:superglue`, the rest pure usage-priced; `tech:tiptap`'s
licence/cloud mix still unresolved). Selection therefore fell
through to the count=0 cohort. Per the leader's batch-14
instruction, ranks 1–5 after batches 1–12 exclusions were
skipped as batch 13's lane — the batch-12 next-targets queue
`tech:nhost`, `tech:orbstack`, `tech:codenameone`,
`tech:gremlin`, `tech:frontegg` — and **ranks 6–10 taken**:

- `tech:workos` (rank 6, queue 6th) — valid capture shows
  per-module per-unit calculators only → **skipped as
  pure-usage** (no named flat tiers; batch 13 landed during
  this batch having attempted workos as a fill-in and reached
  the identical skip verdict — see Notes).
- `tech:chargebee` (rank 7) — **skipped**: Flow is priced as a
  percentage of invoicing volume and Enterprise is demo-only;
  no flat paid monthly figure exists to draft (same verdict as
  batch 13's Context-based chargebee skip; this batch's valid
  Craft captures confirm it rendered).
- `tech:launchdarkly` (rank 8) — drafted (below). Also batch
  13's own next-targets queue item #2.
- `tech:okta` (rank 9) — drafted, Workforce Identity suites
  only (below).
- `tech:picovoice` (rank 10) — **skipped**: catalog pricing
  URL now redirects to a sales contact page; no public tiers.

Ranks 7–10 are the next count=0 candidates in catalog order
whose summaries indicate named plan/seat/subscription/tier
billing. Intervening catalog-order candidates skipped at the
ranking stage (summary-based prediction; capture decides the
verdict): pure per-unit/per-transaction/per-token/volume
summaries (`tech:adyen`, `tech:assemblyai`, `tech:aws`,
`tech:aws-kms`, `tech:axiom`, `tech:azure`, `tech:azure-openai`,
`tech:blaxel` pay-as-you-go compute, `tech:braintree`,
`tech:cartesia`, `tech:chronosphere`, `tech:circleci`
credits/minutes, `tech:cirrusci` compute, `tech:codefresh`
build minutes, `tech:cribl` data volume, `tech:deepgram`,
`tech:deepseek-api`, `tech:depot` runner usage, `tech:equinix-metal`,
`tech:exoscale`, `tech:fly-io`, `tech:gcp`, `tech:hedra`,
`tech:hetzner`, `tech:heygen`, `tech:kamatera`, `tech:latitude`,
`tech:linode`, `tech:luma`, `tech:mistral-api`, `tech:observe`,
`tech:oci`, `tech:ovh`, `tech:paddle`, `tech:paypal`,
`tech:contabo` per-instance IaaS), licence-only summaries
(`tech:craft`, `tech:kirby`, `tech:matlab`, `tech:mongoose-c`,
`tech:mysql`, `tech:preline`, `tech:qt`), the licence/custom
mix `tech:hashicorp-vault` (Enterprise licence + HCP hourly,
no named monthly SaaS tiers in summary — deferred like
tiptap), prior holds not re-ranked (`tech:1password`
different-product source, `tech:highlight` /
`tech:weights-and-biases` different-product redirects, batch-12
attempted-skipped `tech:openobserve`, `tech:typesense`,
`tech:uptrace`, `tech:sendgrid`, `tech:quickwit`,
`tech:traefik`, `tech:steadybit`, `tech:mixpanel`,
`tech:heap`, `tech:segment`), and batch-13 lane records.
Chargebee passed the ranking test on its summary (named Flow
tier with $0 base and a $99 higher-volume tier figure) and
failed it at capture; LaunchDarkly passed on seat/context
pricing and drafted as pay-as-you-go named plans.

Batch-13 overlap check (batch 13 files landed mid-batch):
batch 13 attempted 8 targets (queue five + fill-ins
`tech:workos`, `tech:chargebee`, `tech:circleci`) and drafted
`tech:nhost`, `tech:orbstack`, `tech:codenameone`,
`tech:frontegg`, `tech:circleci`. No record drafted in this
file overlaps any batch-13 draft or attempted-with-verdict
record except the two corroborating skips (workos, chargebee)
documented above.

## Pricing (2 drafts, 3 skips)

| record_id | model | confidence | verdict | source_url | tiers drafted | requests |
|---|---|---|---|---|---|---|
| `tech:launchdarkly` | usage_based | high | **apply-ready** | https://launchdarkly.com/pricing/ | 3 (Developer $0/mo forever, Foundation pay-as-you-go $0 base/null with per-connection + MAU rates in summary, Enterprise custom/null) | Craft capture |
| `tech:okta` | paid | high | **apply-ready** (Workforce Identity suites; scope caveat) | https://www.okta.com/pricing/ | 5 (Starter $6, Core Essentials $14, Essentials $17 per user/mo billed annually; Professional/Enterprise inquire/null) | Craft capture |

Skipped (no draft): `tech:workos` (usage_based — per-module
per-unit pricing, no named tiers; batch-13-identical verdict),
`tech:chargebee` (usage_based — Flow % of invoicing volume,
Enterprise demo-only; closes batch 13's re-capture item with
the same skip verdict), `tech:picovoise` (usage_based —
pricing URL redirects to /contact/ sales page).

### Per-target notes

- **`tech:launchdarkly` — apply-ready (high).** Standard
  capture renders the three plan cards directly: Developer
  "$0 per mo, forever / No credit card required" (unlimited
  seats — "No per-seat pricing. Invite your whole team;
  pricing is based on usage" — unlimited flags with targeting,
  agent configs/evals, observability for apps & LLMs, A/B
  tests; free monthly amounts: 5 service connections, 1K
  client-side MAU, 5K AI runs, 5K session replays, 5K errors,
  10M trace spans, 10M log lines; "Never billed. Upgrade when
  you hit a limit."); Foundation "Pay as you go" (all
  Developer plus flag & experiment approval requests,
  unlimited projects & environments, pay-as-you-go past the
  free limits, 17% annual-billing discount, AWS/Vercel
  Marketplace billing; rates past free amounts: service
  connections "5 free, then $10 each billed yearly ($12 each
  billed monthly)", client-side MAU "$8.33/1K billed yearly
  ($10/1K billed monthly)", AI runs $5/1K after 5K free,
  session replays $2.92/1K yearly, errors $0.25/1K yearly,
  spans/log lines $1.25/1M yearly; worked example "10
  connections and 2K MAU = $58.33/mo billed yearly ($70/mo
  billed monthly)"); Enterprise "Get custom pricing / Custom
  pricing" (all Foundation plus SCIM/IdP sync, custom roles &
  unlimited audit history, required approvals/scheduling/
  workflows, bulk targeting & code references, CSM & premium
  support; usage rows "Custom", "Volume discounts, sized in
  your contract"). FAQ confirms the structure verbatim
  ("Developer is free every month… Enterprise pricing is
  custom and sized in your contract"). Foundation carries no
  monthly base figure, so it is drafted null with its
  published per-unit rates in the summary; Enterprise custom
  null (batch-11 Buf/HyperDX null-Enterprise precedent).
- **`tech:okta` — apply-ready (high) for Workforce Identity,
  with a scope caveat.** Standard capture renders the
  Workforce Identity suite cards (default view) and the
  comparison table: Starter "$6 per user/month*" (SSO, MFA,
  Universal Directory, 5 Workflows); Essentials "$17 per
  user/month*" (all Starter plus Adaptive MFA, Privileged
  Access, Lifecycle Management, Access Governance, 50
  Workflows; "Most Popular"); Professional "Inquire for
  pricing*" (all Essentials plus Device Access, Privileged
  Access, Identity Security Posture Management, Identity
  Threat Protection, Sandbox, Maximum Workflows); Enterprise
  "Inquire for pricing*" (all Professional plus API Access
  Management, Access Gateway, ISPM, Machine-to-Machine
  Tokens). The comparison header adds a fifth suite,
  Core Essentials "$14 per user/month*", between Starter and
  Essentials (no standalone card; the Essentials card itself
  says "Explore Core Essentials below for only $14 per
  user/month*") — drafted from the comparison column. FAQ:
  suites are "sold as suites on a per-user, per-month basis
  and are billed annually… Starter Suite begins at $6…
  Essentials Suite begins at $17… Professional and Enterprise
  suites… custom quote"; footnote "* All suites are billed
  annually. $1,500 annual contract minimum required for Okta
  Workforce Identity." Per-user rates drafted in
  `price_usd_month` per the batch-6 Passbolt precedent.
  **Not drafted:** the Customer Identity line on the same
  page — Enterprise base platform "$3K per month*" (FAQ:
  "$3,000 per month, billed annually", annual contract
  required, add-ons priced by usage e.g. total MAU, contact
  sales for a detailed quote; B2C/B2B suites "Inquire for
  pricing*"; Integrator Free Plan for up to 10 users). The
  catalog record summary covers both identity lines, so the
  leader should confirm scope (cf. batch-11 Hasura DDN-only
  scoping) before applying.
- **`tech:workos` — skipped, pure per-unit (agrees with
  batch 13).** Valid attempt-3 capture: no named plan tiers.
  Two buying modes only — "Pay as you go" (first 1M active
  users free, automatic volume discounts) and "Annual
  Credits" ("Schedule a call", pre-pay discounts, SLAs).
  Modules are priced per unit: AuthKit "First 1 million
  active users free", per additional 1M users "$2,500/mo";
  Single Sign-On and Directory Sync per connection "$125/ea"
  (1–15), "$100/ea" (16–30), "$80/ea" (31–50), "$65/ea"
  (51–100); Audit Logs "$0.00" with log streaming "$125/mo"
  per SIEM connection and event retention "$99/mo" per
  million events; Radar first 1,000 checks free, per 50k
  checks "$100/mo"; Custom Domain "$99/mo". Scale/Enterprise
  appear only as unpriced support plans. Drafting any of
  these per-unit rates as a tier's `price_usd_month` would
  misstate the unit (batch-12 openobserve/uptrace precedent);
  whenever the leader accepts per-unit rates with null
  monthly prices this record becomes draftable.
- **`tech:chargebee` — skipped, percentage-of-volume +
  demo-only (closes batch 13's re-capture).** Valid
  walkthrough + standard captures render the Billing pricing
  section: "Flow / Monthly Invoicing Volume / $66K breakeven /
  $0 + 0.80% / $99 + 0.65%" with a volume slider ("$0 … $500K"
  invoicing volume, price updates per month) and "Includes
  100M usage events/mo. Plug-n-play with 40+ payment gateways";
  "Enterprise / Schedule a demo / Everything in Flow, plus…"
  (multi-entity management, account hierarchy, up to 500M
  usage events/mo, enterprise access controls; no figure).
  Comparison columns confirm "Plans: Flow, Enterprise". The
  other priced items on the page are separate add-on products
  (CPQ Lite free for first 50 quotes, CPQ Talk To Sales,
  RevRec Performance "Book a demo and request pricing",
  Growth Starter $0 / Enterprise CONTACT US — each
  "exclusively for Chargebee Billing customers") and were not
  drafted as Chargebee tiers. No flat paid monthly figure
  exists for the main product (the former Rise/Scale flat
  plans no longer appear); leader decision needed on whether
  %-of-volume pricing is draftable at all (batch 13 left the
  identical question open from Context evidence alone).
- **`tech:picovoice` — skipped, pricing URL dead-ends at
  sales.** Both the walkthrough goto and the standard
  open→capture land on https://picovoice.ai/contact/
  ("Contact Picovoice Sales — On-Device AI for Enterprises",
  a sales-expert contact form; footer offers "Start Free /
  Free Trial - no card needed" and "Contact Sales" but no
  tier names or prices anywhere on the rendered page). The
  catalog `links.pricing` URL needs a leader link fix or a
  new source (console pricing by devices may live behind
  login); nothing draftable from public pages this batch.

## Confidence basis (for the leader's tier routing)

These are fields-shape pricing drafts; by apply-staging kind
inference they route as **registry/tier2** evidence regardless
of the confidence values above — the confidence here describes
the pricing evidence only. Both records rest on Craft-rendered
captures (named tiers + prices read from the rendered official
pages) and are the tier1-capable pricing evidence in this file
if the leader wants that lane. No Context-answer evidence is
used anywhere in this batch (0 of 2 allowed requests spent) —
notably, this batch's valid Chargebee captures supersede batch
13's answer-and-scrape Chargebee evidence. Leader-side
currently-elite skipping still applies to both records.

## Next targets

1. Unattempted count=0 named-plan candidates continuing the
   ranked list after rank 10 (same summary test + capture
   verdicts): `tech:stitch` ("published plans scaled by
   replicated row volume"), `tech:suno` (credit- or
   subscription-based), `tech:stytch` (batch-13 queue;
   usage-based summary, MAU tiers to settle), `tech:vectara`
   (usage-based plans), `tech:depot`, `tech:codefresh`,
   `tech:cirrusci`, `tech:blaxel` (batch-13 queue; per-unit
   summaries make pure-usage holds likely — capture to
   confirm), `tech:hashicorp-vault` (licence/custom mix left
   unranked this batch).
2. Skipped this batch, leader decision or new source needed:
   `tech:workos` (valid captures here and in batch 13;
   draftable only if per-unit module rates are accepted),
   `tech:chargebee` (valid captures here; %-of-volume
   draftability decision — batch 13's open question now
   settled on evidence, still needs the decision),
   `tech:picovoice` (pricing URL redirects to /contact/ —
   link fix or console source needed). Still open from
   earlier batches: `tech:1password` Secrets Automation
   source, `tech:highlight` / `tech:weights-and-biases`
   different-product redirects, count=1 `tech:tiptap`
   licence/cloud mix, `tech:cursor` pricing-URL link fix,
   batch-12 skips (`tech:openobserve`, `tech:uptrace`,
   `tech:typesense`, `tech:sendgrid`, `tech:quickwit`,
   `tech:traefik`, `tech:steadybit`, `tech:mixpanel`,
   `tech:heap`, `tech:segment`).
3. Craft re-captures/upgrades still open (batch-12/13 queues):
   `tech:orbstack` (batch-13 medium → high), `tech:frontegg`
   (calculator states), `tech:hasura`, `tech:typesense`,
   `tech:sendgrid` (correct Twilio pricing URL first),
   `tech:netbird`, `tech:growthbook`, `tech:browserstack`,
   `tech:balena`, `tech:spacelift`, `tech:logto`,
   `tech:fusionauth`, `tech:ngrok`, `tech:passbolt`
   Cloud-managed route.
4. Process note for the leader: contamination was the worst
   yet — 7 of 13 standard open→capture attempts this batch
   served an unrelated product (FastMCP, gedit, python-hyper,
   html2canvas, Gremlin, pnpm, Nmap) despite back-to-back
   calls in single sequential scripts, and concurrent batch
   13 lost 11 of 17 the same way (the two batches repeatedly
   captured each other's in-flight pages). Verifying capture
   title/URL before drafting caught every one; walkthrough
   goto+DOM attempts succeeded 3 of 3 where standard captures
   failed repeatedly (chargebee, okta, picovoice redirect
   confirmation), and clean standard retries eventually
   landed for workos/chargebee/launchdarkly/okta/picovoice.
   Running Craft batches strictly one-at-a-time remains the
   real fix.
