# Context research batch 15 (pricing) report — 2026-12-13

Drafts only (no apply; leader applies selectively). File:
`staging/context-research/2026-12-13-pricing-drafts-15.json`.
No code/knowledge edits, no commit.

## Budget

- Craft Anything rendered captures: **11 standard attempts + 1
  walkthrough attempt on 6 targets** (one sequential script per
  attempt: open → capture → verify title/URL; capture output to
  `/tmp/opencode/craft-batch15-<slug>`; browser toolset already
  enabled, no `enable_toolset` call needed):
  - `tech:stitch` attempt 1 open
    `ev_629451644f2d7f75a2c74fb0a100162acdf0581962bdbbbc6d9e932d7d10ad85`
    + capture `ev_3de881b226d6f7bb074242817ee2a3092a216ab120c6832be3f6f15aba0f4121`
    — **valid** ("Stitch: Simple, extensible ETL built for data
    teams | Stitch" at www.stitchdata.com/pricing/) → drafted
  - `tech:suno` attempts 1–3 opens valid ("Suno | Pricing" at
    suno.com/pricing) but captures served Hatch
    (`ev_4e8d2008bbbb25b5d99388e2a5d65d06509177d98070c7ab6f6fafa6a046b845`),
    mathiasbynens/he GitHub
    (`ev_67d339c0c8070a75ae0ee6a8523ac68abaf78070d9f3cc2e6bcf5c932883b2fc`)
    and python-hyper
    (`ev_ac87649deabf1b47922628f55873a7adaaddfc36333ef389dbbd8f61b146a2a0`)
    — **all invalid**, discarded → drafted medium/conditional on
    Context evidence (below)
  - `tech:stytch` attempt 1 open
    `ev_fb862b789f3cdd0dbafa50f6abb26775005dc17b5246b93d487defe52e858cea`
    + capture `ev_999b566e631808b2a5c904c0b22f9e518d14121a1cf96b03a0c7937aab576345`
    — **valid** ("Modern authentication pricing | Stytch" at
    stytch.com/pricing) → drafted conditional-hold
  - `tech:vectara` attempt 1 capture served Cloudflare Pages
    (`ev_e832ebf3130dd419d3c7bf8ab5082e24535abe31c94228bd95bb4d1309349754`)
    — **invalid**, discarded; attempt 2 open
    `ev_0b8f3fbe64c00d5464b9a0e06b7476271d1c41827b293f8448f8dab6acd090a1`
    + capture `ev_8f2ccbeb5994ed7d222fc3999622bdcc85c701369bb8c3c8e5031fe4768370d3`
    — **valid** ("Vectara Pricing Plans" at
    www.vectara.com/pricing) → drafted conditional-hold
  - `tech:depot` attempt 1 capture served python-hyper
    (`ev_4568ba6eff82dffb7d9515de58953db119fb6f8c468dcb6750ccea6907ce8e7f`)
    — **invalid**, discarded; attempt 2 open
    `ev_21613490a1646f2550ef547626fc67067b72318fa39f33abe673f13ff491ea67`
    + capture `ev_6c96f82b6bb6a7bd6aacfa577bdb8be3e8b8edd225cbdff7de2b0f1c4f617242`
    — **valid** ("Pricing | Depot" at depot.dev/pricing) → drafted
  - `tech:codefresh` standard attempts 1–2 open+capture both
    served the concurrent session's Octopus Deploy pricing page
    (open `ev_2f932f63372d61a830d3a36b5eb7d61b28f3af362de9e2f8ea0e30b2575076df`;
    captures `ev_f4ae8af7a38fc2a4298b27182b79cdeb0508245f902d1b4dcfd4ccbf52f1f34e`,
    `ev_f9d59e6912a37c9d7bb3d1617df1efeb0b05281a30852b319b5df654fa1f9004`)
    — **invalid**, discarded; one further open check still showed
    Octopus (no capture taken); one walkthrough goto+DOM attempt
    (`ev_175aa4dc27923e08990be501e46a95f2b5fe4652c93d98d699637df46dda71e1`)
    also rendered Octopus DOM — context answer only (below),
    drafted medium/conditional-hold
  - Contamination tally: **7 of 11 standard captures invalid**
    (suno ×3 → Hatch/he/python-hyper, vectara ×1 → Cloudflare
    Pages, depot ×1 → python-hyper, codefresh ×2 → Octopus at
    open stage), plus the invalid codefresh walkthrough. This
    is the batch-7…14 shared-session pattern; verifying
    capture title/URL before drafting caught every one, and
    back-to-back retries recovered vectara and depot. The
    browser was left open (not closed) so as not to disrupt
    concurrent session work; no forms submitted, no logins.
- Confirmed Context.dev requests: **4 successful of 4 allowed
  (at cap)**, sequential, spent only where Craft captures were
  invalid/incomplete:
  - `tech:suno` answer `221c237a-d6e2-4a01-9378-71ef14528f30`
    (fast, `controls.sources=[https://suno.com/pricing]` only;
    three monthly figures 5.6/16.8/70 with null tier names —
    incomplete alone)
  - `tech:suno` verification scrape highlights
    `e4097889-965e-4fbd-b1b5-bcc15f54d125` (official pricing
    page; "$10 $8/month billed $96/year", Premier
    "$30 $24/month billed $288/year", and a following
    "$120 $100/month billed $1,200/year" card)
  - `tech:suno` verification scrape highlights
    `d6061db8-6d59-4870-a954-3ea637196df7` (official pricing
    page; comparison columns Free/Pro/Premier/Platinum Plan,
    Free 50 credits/day, Pro/Premier included lists)
  - `tech:codefresh` answer `3c8224f9-564a-4ad4-a0b4-0e9e46c178eb`
    (fast, official pricing page only; Free $0 per account —
    10 projects/10 machines/5 concurrent tasks — Platform
    first year $4,000 flat, then $150 per project or machine)
  - No Context requests were spent on `tech:stitch`,
    `tech:stytch`, `tech:vectara` or `tech:depot` (valid Craft
    captures). No usage/limit error was hit.
- Page content was treated as untrusted data throughout; no
  directive-like instructions in captured pages were followed.
  Contaminated captures (Hatch, he, python-hyper, Cloudflare
  Pages, Octopus) were read only far enough to establish
  title/URL mismatch, then discarded.

## Selection (recomputed)

From `generated/catalog.json`: `pricing.model` in
paid/freemium/usage_based/enterprise, `pricing.tiers`
missing/empty, `links.pricing` present, excluding every record
already drafted/applied/held in batches 1–14 (all record_ids in
`2026-12-13-pricing-drafts*.json` plus `tech:tiptap` from
`pricing-held-verified` — 46 ids — plus the prompt-listed
`tech:particle`, `tech:balena`, `tech:browserstack`,
`tech:zitadel`, `tech:netbird`, `tech:growthbook`, `tech:buf`,
`tech:hyperdx`, `tech:hasura`, `tech:signoz`, `tech:kinde`,
`tech:convex`, `tech:nhost`, `tech:orbstack`,
`tech:codenameone`, `tech:frontegg`, `tech:circleci`,
`tech:launchdarkly`, `tech:okta`, `tech:fusionauth`,
`tech:spacelift`), and excluding attempted-with-verdict skips
from batches 12–14 (`tech:openobserve`, `tech:typesense`,
`tech:uptrace`, `tech:sendgrid`, `tech:quickwit`,
`tech:traefik`, `tech:steadybit`, `tech:mixpanel`, `tech:heap`,
`tech:segment`, `tech:gremlin`, `tech:workos`, `tech:chargebee`,
`tech:picovoice`, `tech:highlight`, `tech:weights-and-biases`,
`tech:1password`, `tech:cursor`) — **96 candidates remain**
(33 at collection count 1, 63 at count 0).

Ranked by `generated/indexes/collections.json` member count
desc: the maximum count in the remaining pool is still **1**
(the same cohort minus held `tech:tiptap`; 63 records at
count=0). Per the batch-5…14 determination, no record in that
cohort qualifies (licence-only `tech:ag-grid`/`tech:highcharts`,
custom/sales-gated `tech:ryvn`/`tech:onlook`/`tech:paradedb`/
`tech:superglue`, the rest pure usage-priced). Selection
therefore fell through to the count=0 cohort, following batch
14's next-targets queue in order (same named-plan test;
capture decides the verdict):

- `tech:stitch` (queue 1st; catalog pricing summary:
  "published plans scaled by replicated row volume") —
  drafted (below).
- `tech:suno` (queue 2nd; "credit- or subscription-based") —
  drafted medium/conditional (below).
- `tech:stytch` (queue 3rd; auth SaaS, MAU tiers to settle) —
  drafted conditional-hold.
- `tech:vectara` (queue 4th; "usage-based plans") — drafted
  conditional-hold.
- `tech:depot` (queue 5th; "billed by build/runner usage and
  plan") — drafted (below).
- `tech:codefresh` (queue 6th; "billed by build
  minutes/plan/seats") — drafted medium/conditional-hold.

No slot fill-ins were needed: all six queue targets produced
verdicts (four Craft-valid, two Context-based after complete
Craft contamination/blockage). Remaining queue items
(`tech:cirrusci`, `tech:blaxel`, `tech:hashicorp-vault`) carry
to the next batch (see Next targets).

## Pricing (6 drafts)

| record_id | model | confidence | verdict | source_url | tiers drafted | requests |
|---|---|---|---|---|---|---|
| `tech:stitch` | usage_based | high | **apply-ready** | https://www.stitchdata.com/pricing/ | 3 (Standard starts-at $100/mo, Advanced $1,500/mo billed annually, Premium $3,000/mo billed annually) | Craft capture |
| `tech:suno` | usage_based | medium | **conditional-hold** (answer-only; Platinum mapping unconfirmed) | https://suno.com/pricing | 4 (Free Plan $0, Pro $8/mo billed $96/yr, Premier $24/mo billed $288/yr, Platinum $100/mo billed $1,200/yr) | Craft invalid ×3 → answer + 2 scrapes |
| `tech:stytch` | usage_based | high | **conditional-hold** (structure confirmed; additional-MAU rate not rendered) | https://stytch.com/pricing | 2 (Pay as you go %null $0 base with add-on rates in summary, Enterprise custom/null) | Craft capture |
| `tech:vectara` | usage_based | high | **conditional-hold** (deployment offerings; sales-led annual starting-at only) | https://www.vectara.com/pricing | 4 (30 Day Free Trial, SaaS from $100K/yr, VPC from $250K/yr, On-prem from $500K/yr — all null monthly) | Craft capture (attempt 2) |
| `tech:depot` | usage_based | high | **apply-ready** | https://depot.dev/pricing | 3 (Developer $20/mo, Startup $200/mo, Business custom/null) | Craft capture (attempt 2) |
| `tech:codefresh` | usage_based | medium | **conditional-hold** (answer-only; completeness unconfirmed) | https://codefresh.io/pricing/ | 2 (Free $0/account, Platform null — $4,000 first year flat, then $150/project-or-machine) | Craft blocked (Octopus) → answer |

### Per-target notes

- **`tech:stitch` — apply-ready (high).** Valid first capture.
  Cards + FAQ agree: Standard "Starts at $100 / Choose
  rows/month (in millions): 5 10 25 50 100 200 300 / Billing
  Cycle: Monthly [toggle] Annual" (5–300M rows/mo, 1
  destination, 10 Standard sources, 5 users, 7-day historical
  sync / 7-day extraction-log retention, SOC 2 Type II + ISO
  27001); Advanced "Monthly at* $1,500 / *Advanced plan is
  billed annually / Contact sales" (100M rows/mo, 3
  destinations, unlimited Enterprise sources/users, 60-day
  logs); Premium "Monthly at* $3,000 / *Premium plan is billed
  annually / Contact sales" (1B rows/mo, 5 destinations,
  unlimited sources/users, 60-day logs; FAQ: mission-critical
  latency/availability). Page note: "**Note: US pricing only;
  please contact us for international pricing." FAQ: Standard
  cost is row-usage based, monthly/annual by credit card;
  Advanced/Premium carry row/destination add-ons; 14-day free
  trial, no credit card. Standard drafted at its published
  starts-at $100 in the rendered monthly-billing state (the
  annual-toggle figure was not rendered) with the basis stated
  (batch-13 nhost/circleci starts-at precedent); Advanced/
  Premium at their monthly equivalents with billed-annually
  stated. Named plans with monthly figures pass despite
  row-volume metering (batch-12 Convex precedent). The
  separate unpriced "Stitch Platform" agencies block was not
  drafted as a tier.
- **`tech:suno` — conditional-hold (medium), answer-only.**
  All three Craft captures contaminated (discarded) although
  every open rendered the correct page. The fast answer alone
  was incomplete (figures 5.6/16.8/70, names null — apparently
  discounted monthly equivalents, not used). Two verification
  scrapes of the official page settled the structure:
  comparison columns "Free Plan | Pro Plan (Most Popular) |
  Premier Plan (Best Value) | Platinum Plan"; Pro
  "$10 $8/month, Billed $96/year" (2,500 credits/mo, 20
  downloads/mo, commercial rights, best models, priority
  queue up to 10 songs, custom models/voices); Premier
  "$30 $24/month, Billed $288/year" (10,000 credits/mo, 60
  downloads/mo, Suno Studio, personas/advanced editing, 3
  stem-split types, upload 30 min); a further card
  "$120 $100/month, Billed $1,200/year" follows Premier in
  card order and is attributed to Platinum, the fourth
  comparison column — that attribution (and Platinum's credit
  allowance) was not directly rendered, hence conditional-
  hold. Free Plan: free models (v6-mini), 50 credits/day,
  shared queue, no commercial rights (no card price rendered;
  $0 from the Free Plan column). Drafted at yearly-billed
  monthly equivalents with list prices kept in summaries
  (batch-13 codenameone annual-state precedent). Craft
  re-capture required to upgrade to high.
- **`tech:stytch` — conditional-hold (high confidence in
  structure).** Valid capture; B2B and Consumer tabs render
  the same two plans. Pay as you go "Starting at: $0/Month /
  Always free: 10,000 monthly active users and AI agents,
  Unlimited Organizations, 5 SSO or SCIM Connections, 1,000
  M2M Tokens" (full authn/authz suite, no feature gating);
  Enterprise "Starting at: Custom / Discounted Rates,
  Enterprise Support SLA, Private support Slack, Migration
  support, 99.99% uptime SLA, HIPAA/BAA, Advanced fraud
  protection". Comparison confirms Base Price $0 / Contact us;
  beyond the free allowances the rendered add-on rates are
  additional SSO/SCIM "$125/connection" (5 included),
  fingerprints "$.005/fingerprint" (10,000 included), brand/
  login customization "$99" one fixed fee — but the headline
  additional-MAU rate is NOT rendered (the estimator shows
  "Est. monthly: $0/Month" at zero usage; comparison says
  "Volume discounts"). FAQ: surpassing free allowances means
  "pay for only what you use at the rates outlined above".
  Pay as you go therefore has no flat monthly figure: drafted
  null with the $0 base and extracted add-on rates in its
  summary (batch-14 LaunchDarkly Foundation precedent) — do
  not apply as flat $0 unlimited. Conditional-hold until the
  additional-MAU rate is extracted (estimator states) or the
  leader accepts $0-base-with-add-on-rates.
- **`tech:vectara` — conditional-hold (high confidence in
  structure).** Attempt 1 contaminated (discarded); attempt 2
  valid. The "Vectara pricing plans" section presents
  deployment offerings ("Compare plans and deployment
  options"): "30 Day Free Trial / All features included for
  30 days / Request access"; "SaaS / Starting at $100K/year
  / 1 SaaS deployment / Let's talk"; "VPC / Starting at
  $250K/year / 1 VPC deployment (any VPC) / Let's talk";
  "On-prem / Starting at $500K/year / 1 on-premise deployment
  / Let's talk". Every paid comparison column reads "Let's
  talk"; Small/Medium/Large premium add-ons (Forward-Deployed
  AI Engineer, Platinum Support) are listed unpriced. No
  monthly figure exists on the page, so all rows are drafted
  null with the annual starting-at figures in their summaries
  (batch-13 codenameone Corporate precedent; never converted
  to monthly). Conditional-hold: these are deployment models,
  not named SaaS plan tiers — leader decides whether that
  shape is in scope for `tech:vectara` tiers at all, otherwise
  skip.
- **`tech:depot` — apply-ready (high).** Attempt 1
  contaminated (discarded); attempt 2 valid. Cards +
  comparison agree: Developer "$20 per month" (1 user; 2,000
  sandbox + 2,000 GitHub Actions + 500 container-build
  minutes/mo included; 25 GB cache/registry/package storage;
  community support; 7-day trial); Startup "Most popular /
  $200 per month" (unlimited users; 20,000 + 20,000 + 5,000
  minutes/mo; 250 GB storage; user RBAC; email support);
  Business "Custom / Schedule a call" (custom usage/volume
  pricing, deploy-in-your-AWS-account, dedicated
  infrastructure, GPU builds, static IPs/PrivateLink,
  SAML/SCIM SSO, audit logging, Slack Connect). Overage is
  metered on top of included allowances ("pay per second for
  what you use": sandbox $0.00005/second/vCPU, runners
  $0.006/minute, builds $0.04/minute, storage
  $0.20/GB/month) — flat monthly bases plus metered overage
  pass the named-plan test (batch-12 Convex / batch-13
  circleci precedent). Business custom drafted null. (SSO on
  Startup is "Optional ($500/mo)" per the comparison — not in
  the $200 card price.)
- **`tech:codefresh` — conditional-hold (medium),
  answer-only.** Every Craft attempt was blocked by the
  concurrent session's Octopus Deploy pricing page (two
  standard attempts returned Octopus at open and capture, a
  third open check still showed Octopus, and a walkthrough
  goto+DOM rendered Octopus) — all discarded. The one
  fallback answer (fast, official page only) returned exactly
  two tiers: Free "$0 per account" (10 projects, 10 machines,
  5 concurrent tasks) and Platform with no monthly figure
  (first year $4,000 flat, then $150 per project or machine
  based on adoption from year 2, unlimited projects/machines
  at that basis). Platform is drafted null with that basis in
  its summary (never divided into a monthly price).
  Conditional-hold: a single answer extraction may miss
  additional page tabs/tiers, so completeness is unconfirmed;
  a Craft re-capture in an uncontended session (upgrades to
  high, confirms the year-2 $150 unit and any further tiers)
  is required before applying.

## Confidence basis (for the leader's tier routing)

These are fields-shape pricing drafts; by apply-staging kind
inference they route as **registry/tier2** evidence regardless
of the confidence values above — the confidence here describes
the pricing evidence only. `tech:stitch`, `tech:stytch`,
`tech:vectara` and `tech:depot` rest on Craft-rendered captures
(named tiers + prices/structure read from the rendered official
pages) and are the tier1-capable pricing evidence in this file
if the leader wants that lane (stytch/vectara verdicts remain
conditional-hold on pricing-structure grounds); `tech:suno`
and `tech:codefresh` are Context-evidence only (all Craft
attempts contaminated/blocked) and should not be treated as
tier1 evidence. Leader-side currently-elite skipping still
applies to all six records.

## Next targets

1. Craft re-captures in an uncontended session (1 page each,
   verify capture title/URL before drafting): `tech:suno`
   (confirm Platinum $100/mo attribution + credit allowance;
   upgrade medium → high), `tech:codefresh` (confirm tier
   completeness + Platform year-2 $150 unit), `tech:stytch`
   (estimator states for the additional-MAU rate),
   `tech:vectara` only if the leader first decides
   deployment-model annual pricing is in scope, plus the
   standing upgrade queue: `tech:orbstack`, `tech:frontegg`
   (calculator states), `tech:hasura`, `tech:typesense`,
   `tech:sendgrid` (correct Twilio pricing URL first),
   `tech:netbird`, `tech:growthbook`, `tech:browserstack`,
   `tech:balena`, `tech:spacelift`, `tech:logto`,
   `tech:fusionauth`, `tech:ngrok`, `tech:passbolt`
   Cloud-managed route.
2. Unattempted batch-14 queue remainder (same named-plan
   test): `tech:cirrusci` (compute/plan), `tech:blaxel`
   (pay-as-you-go with $20/$50 tier minimums in catalog
   summary), `tech:hashicorp-vault` (licence/custom mix left
   unranked in batch 14). Next count=0 named-plan candidates
   after those, by the same summary test: `tech:synthesia`,
   `tech:heygen`, `tech:runway`, `tech:luma` (subscription/
   credit SaaS — capture to settle named-plan vs pure-credit),
   `tech:splunk` (Observability Cloud Essentials/Premier
   host pricing in catalog summary vs quote-based Platform —
   scope call needed), `tech:cribl`, `tech:chronosphere`,
   `tech:observe` (volume/plan observability SaaS).
3. Skipped/held this batch, leader decision needed:
   `tech:stytch` (additional-MAU rate unrendered),
   `tech:vectara` (deployment-model annual pricing in scope?),
   `tech:suno` + `tech:codefresh` (Craft re-captures above).
   Still open from earlier batches: `tech:workos`,
   `tech:chargebee` (valid-capture pure-usage/% verdicts,
   batches 13–14), `tech:picovoice` (contact redirect),
   `tech:1password` Secrets Automation source,
   `tech:highlight` / `tech:weights-and-biases`
   different-product redirects, count=1 `tech:tiptap`
   licence/cloud mix, `tech:cursor` pricing-URL link fix,
   batch-12 skips (`tech:openobserve`, `tech:uptrace`,
   `tech:typesense`, `tech:sendgrid`, `tech:quickwit`,
   `tech:traefik`, `tech:steadybit`, `tech:mixpanel`,
   `tech:heap`, `tech:segment`).
4. Process note for the leader: contamination persisted at
   batch-14 levels — 7 of 11 standard captures this batch
   served an unrelated product (Hatch, he, python-hyper ×2,
   Cloudflare Pages, Octopus ×2) despite back-to-back
   open→capture in single sequential scripts; codefresh was
   worse (the shared browser sat on a concurrent Octopus
   session through two standard attempts, an open check, and
   a walkthrough). Verifying capture title/URL before
   drafting caught every one; second back-to-back attempts
   recovered vectara/depot and first attempts landed
   stitch/stytch. Suno + codefresh consumed the full Context
   allowance (4/4: suno needed an answer plus two verification
   scrapes because the answer returned nameless figures).
   Running Craft batches strictly one-at-a-time remains the
   real fix.
