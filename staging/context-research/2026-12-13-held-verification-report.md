# Held-pricing verification report — 2026-12-13

Drafts only (no apply; leader applies selectively). File:
`staging/context-research/2026-12-13-pricing-held-verified.json`.
No code/knowledge edits, no commit. No GitHub API used.
Page content treated as untrusted data throughout; no directive-like
instructions in captured pages were followed.

## Budget

- Craft Anything rendered captures: **8 pages attempted (cap reached),
  1 valid, 7 failed** (one sequential script per attempt:
  open → capture → verify title/URL/domain; output to
  `/tmp/opencode/craft-held-<slug>`; browser toolset already enabled):

  | attempt | target | open evidence | capture evidence | result |
  |---|---|---|---|---|
  | 1 | fusionauth #1 | `ev_a5180187…3860` | `ev_05c16f58…6328` | invalid — gofastmcp.com (FastMCP), discarded |
  | 2 | fusionauth #2 | `ev_c1619d7f…b1eb8` | `ev_153e892a…9c104` | invalid — frontegg.com/pricing (Frontegg), discarded |
  | 3 | spacelift | `ev_12004f34…a6c` | `ev_e6801ac5…653d6` | invalid — gofastmcp.com/docs (FastMCP), discarded |
  | 4 | balena | `ev_29a33757…4bd4cd` | `ev_6a659718…e4b164` | invalid — diffusers releases, discarded |
  | 5 | browserstack | (open ok, id not returned) | — | failed — capture errored `no website is open`, no evidence ids |
  | 6 | tiptap | `ev_76db1c0e…0835` | `ev_36bab81f…457` | invalid — ipxe releases, discarded |
  | 7 | fusionauth #3 | `ev_50c20bb7…82c5` | `ev_1d5114f0…7b` | invalid — gremlin.com (Gremlin), discarded |
  | 8 | fusionauth #4 | `ev_139a99c5…63` | `ev_5318dfd2…de1c` | **valid** — FusionAuth Pricing at fusionauth.io/pricing |

  Full evidence ids are in the JSON `verification.evidence_ids`.
  `curl -L` pre-checks: all five catalog pricing URLs return 200 with
  no redirect, so contamination is the shared-session
  concurrent-navigation pattern (correct title at open, unrelated
  product at capture, back-to-back in one script) — worse this lane
  than batches 11–12 (7 of 8 attempts lost) because multiple Craft
  lanes were running concurrently. Waits of 60s and 90s between
  attempts did not clear contention. Discarded captures were read
  only far enough to establish title/URL/domain mismatch.
- Context.dev requests: **2 successful of 2 allowed (cap reached)**,
  sequential, spent only after Craft failures:
  - `tech:spacelift` web-answers (fast, official page only)
    `4d7e0460-7772-4d26-b80c-1be21a13851a` — partial, all plan prices
    null; nothing extracted.
  - `tech:tiptap` web-scrape highlights on tiptap.dev/pricing
    `81f20346-ef22-4184-a234-35a4ab4e63ab` — Platform/cloud-documents
    surface identified; annual fragments $588/$1,788/$11,988
    unattributed to tier names, no monthly amounts (not converted).
  - No Context spent on fusionauth (clean capture), balena or
    browserstack (cap allocated to spacelift/tiptap).

## Per-item verdicts

| record_id | verdict | confidence | source_url | evidence |
|---|---|---|---|---|
| `tech:fusionauth` | **VERIFIED-APPLY-READY** | high | https://fusionauth.io/pricing | Craft clean capture (attempt 4) |
| `tech:spacelift` | **STILL-HELD** | low | https://spacelift.io/pricing | Craft contaminated; Context answer null/partial |
| `tech:balena` | **STILL-HELD** | low | https://www.balena.io/pricing/ | Craft contaminated; no Context allocated |
| `tech:browserstack` | **STILL-HELD** | low | https://www.browserstack.com/pricing | Craft failed (no capture); no Context allocated |
| `tech:tiptap` | **STILL-HELD** | medium (surface resolved, prices not) | https://tiptap.dev/pricing | Craft contaminated; Context highlights partial |

### 1. tech:fusionauth — VERIFIED-APPLY-READY (high)

Clean Craft capture (attempt 4; attempts 1–3 contaminated by
FastMCP/Frontegg/Gremlin and discarded). Rendered cards at the
slider's **default state** — range value 0, read-out "1,000 MAUs"
under "How many monthly active users?" (scale 1K–100M):

| tier | price_usd_month | billing basis as displayed |
|---|---|---|
| Community | 0 | Self-hosted: Free (unlimited core auth edition) |
| Starter | 162 | "Starting at: $162/mo, Billed annually" at 1,000 MAUs |
| Essentials | 240 | "Starting at: $240/mo, Billed annually" at 1,000 MAUs |
| Enterprise | null | "Starting at: $ Contact us/mo, Billed annually" — custom |

Only default-view values are drafted (per task scope; non-default
MAU brackets not invented as tiers). Transparency notes in the JSON
review_note: the page's embedded slider script encodes per-step
prices (starter 162…837 then null; essentials 240/800/1500/2500 then
null; enterprise all-null) consistent with the drafted defaults; a
hidden JSON-LD Enterprise specification of $2,970/1000 MAUs
contradicts the displayed "Contact us" card and was deliberately not
drafted — displayed text governs.

### 2. tech:spacelift — STILL-HELD

Exact reason: sole Craft capture contaminated (FastMCP docs),
Craft cap exhausted, and the Context fallback answer returned
partial with all four prices null. Business + Enterprise monthly
price vs custom-only therefore remains unconfirmed — identical held
state to batch 8 (Free $0 / Starter $399/mo corroborated there;
Business/Enterprise null = not extracted, carried in the JSON for
context only, not verified by this lane). Fix: one clean re-capture
in an uncontended session reading the Business/Enterprise cards.

### 3. tech:balena — STILL-HELD

Exact reason: sole Craft capture contaminated (diffusers releases),
Craft cap exhausted, no Context fallback allocated. Bundle prices
for Prototype (30 devices) / Pilot (60) / Production (110) remain
unattributed; $159/$188 fragments from batch 9 still unassigned to
tier or toggle state. Batch-9 tiers carried for context only
(Free $0; $3/$2 per-extra-device rates; bundle prices null). Fix:
one clean re-capture reading bundle cards in both toggle states.

### 4. tech:browserstack — STILL-HELD

Exact reason: the single Craft attempt produced no capture at all
(open succeeded; the back-to-back capture errored "no website is
open" — concurrent session close/navigation), Craft cap exhausted,
no Context fallback allocated. App Automate plan name + price +
billing basis remain unverified: the batch-9 $1,099/mo figure is
still web-answer-only and uncorroborated. Batch-9 tiers carried for
context only — do not apply App Automate from this file. Fix: one
clean re-capture reading the App Automate section specifically.

### 5. tech:tiptap — STILL-HELD (surface resolved, prices not)

Exact reason: sole Craft capture contaminated (iPXE releases),
Craft cap exhausted; the Context highlights scrape identified the
surface but gave no clean name↔monthly-price mapping.

Surface determination: the catalog record describes the MIT-licensed
headless editor framework (pricing summary: core MIT editor;
Tiptap Cloud/collaboration paid; pricing link tiptap.dev/pricing).
That pricing page is **Tiptap Platform pricing** — managed cloud
documents (500 → 500,000 document allowances in fragments), monthly/
annual toggle, FAQ confirming the editor runs without the Platform
while collaboration/comments/history require managed cloud documents
(or Enterprise on-prem). So the page prices the Platform/cloud
surface, not a licence for the MIT editor core. Fragments show
annual figures $588 / $1,788 / $11,988 and Team-tier features, but
unattributed and with no monthly amounts; annual→monthly conversion
was not performed, so `tiers_draft` is empty. Fix: one clean
re-capture reading each Platform card's name + monthly price.

## Confidence basis (for the leader's tier routing)

Fields-shape drafts route as registry/tier2 by apply-staging kind
inference regardless of the confidence values above. Only
`tech:fusionauth` rests on a clean Craft-rendered capture
(tier1-capable pricing evidence if the leader wants that lane).
The four STILL-HELD records must not be applied from this file;
their carried tiers are prior-batch context with the held reason
stated per record. Leader-side elite-record skipping still applies.

## Next steps (leader)

1. Apply `tech:fusionauth` (Community $0 / Starter $162 / Essentials
   $240 at stated 1,000-MAU default, billed annually / Enterprise
   null-custom) — the only apply-ready item in this lane.
2. Re-queue spacelift, balena, browserstack, tiptap for single
   clean Craft re-captures in an **uncontended** session (this
   lane lost 7 of 8 attempts to concurrent navigation; running
   Craft lanes strictly one-at-a-time remains the fix — batches
   11–12 pattern, amplified here). Per-target reading notes are in
   each JSON review_note.
3. Process note: transient waits (60s/90s) did not help while
   sibling lanes were mid-cap; schedule held-verification lanes
   sequentially rather than in parallel.
