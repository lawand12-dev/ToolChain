# Held2 re-verification report — 2026-12-13

Drafts only (no apply; leader applies selectively). File:
`staging/context-research/2026-12-13-pricing-held2-verified.json`.
No code/knowledge edits, no commit. No GitHub API used.
Context.dev: **0 requests** this lane (by instruction).
Page content treated as untrusted data throughout; no directive-like
instructions in captured pages were followed.

## Budget / method

Strictly sequential per item: `web_site_open` → `web_site_capture`
back-to-back → verify captured title/URL/domain before the next
target; captures to `/tmp/opencode/craft-held2-<slug>`; browser
toolset already enabled, no `enable_toolset` call needed.
Craft pages attempted: **7 of 8 allowed** (≤2 attempts per item):
3 valid captures (spacelift, browserstack, luma-at-correct-domain-
firewall), 4 discarded contaminated (balena ×2, tiptap ×2).

| attempt | target | open evidence | capture evidence | result |
|---|---|---|---|---|
| 1 | spacelift | `ev_5ff834b4…e27c4` | `ev_895012c6…891d` | **valid** — Spacelift Pricing at spacelift.io/pricing |
| 2–3 | balena #1, #2 | #2 `ev_1b22edf9…31b6c6` | #1 `ev_e0119c3c…4616` (Hatch), #2 `ev_9d98219d…6076` (Suno) | invalid ×2 — discarded, folders deleted |
| 4 | browserstack | (id ambiguous among concurrent opens) | `ev_aead5cf4…b7a2` | **valid** — BrowserStack Pricing at browserstack.com/pricing?cycle=annual |
| 5–6 | tiptap #1, #2 | (correct tiptap.dev title at open) | #1 `ev_5c0e310a…28a2` (Cloudflare Pages), #2 `ev_4f1ed506…c990` (Janus) | invalid ×2 — discarded, folders deleted |
| 7 | luma | `ev_68c30917…94e07d44` | `ev_84efca26…4b2c5509c7` | domain-valid firewall page — no docs content |

Full evidence ids are in the JSON `verification.evidence_ids`.
Sequential execution within this lane did **not** prevent
contamination for balena/tiptap: correct title/URL at open,
unrelated product at capture, back-to-back in one script — the
shared Craft browser is still being navigated by concurrent
sibling lanes. Spacelift and browserstack captures verified
title/URL/domain against target before extraction.

## Per-item verdicts

| record_id | verdict | confidence | source_url | evidence |
|---|---|---|---|---|
| `tech:spacelift` | **VERIFIED-APPLY-READY** | high | https://spacelift.io/pricing | Craft clean capture |
| `tech:balena` | **STILL-HELD** | low | https://www.balena.io/pricing/ | 2× contaminated captures; 0 Context (by instruction) |
| `tech:browserstack` | **VERIFIED-APPLY-READY** | high | https://www.browserstack.com/pricing | Craft clean capture (annual cycle) |
| `tech:tiptap` | **STILL-HELD** | low (surface known from round 1, prices not) | https://tiptap.dev/pricing | 2× contaminated captures; 0 Context (by instruction) |
| `tech:luma` | **STILL-HELD** (docs) | low | https://docs.lumalabs.ai/docs/welcome | Craft firewall page at correct URL |

### 1. tech:spacelift — VERIFIED-APPLY-READY (high)

Clean Craft capture. Rendered cards:

| tier | price_usd_month | basis as displayed |
|---|---|---|
| Free | 0 | "Free forever $0" |
| Starter | 399 | "Starting at $399 / mo" |
| Business | null | No price — only "Start your trial OR Request a quote" |
| Enterprise | null | No price — only "Start your trial OR Request a quote" |

Business/Enterprise custom-only is now **confirmed**, not merely
unextracted: a scan of the full rendered text and raw markup found
exactly two dollar amounts on the page ($0, $399). Enterprise FAQ
states payment via PO/invoice or credit card monthly or annual —
basis varies, no fixed figure displayed.

### 2. tech:balena — STILL-HELD

Exact reason: both attempts contaminated (Hatch docs, then Suno
pricing) despite sequential open→capture→verify; ≤2-attempt cap
exhausted; Context.dev allocated 0 requests this lane. Bundle
prices for Prototype (30 devices) / Pilot (60) / Production (110)
remain unattributed exactly as in batch 9 / round 1; whether the
page displays only per-device rates is still unknown. Batch-9
tiers carried in the JSON for context only — do not apply from
this file. Fix: one clean capture in a genuinely uncontended
session (wait until sibling Craft lanes are idle; in-lane
sequentialization alone did not help).

### 3. tech:browserstack — VERIFIED-APPLY-READY (high)

Clean Craft capture at the page's default **annual** cycle
(`?cycle=annual`). App Automate section (Detailed Plans
Comparison) as displayed:

| plan | price_usd_month | basis as displayed |
|---|---|---|
| Device Cloud | 199 | "$199 / month (billed annually)" |
| Device Cloud Pro | 249 | "$249 / month (billed annually)" |
| Enterprise | null | "Inquire for pricing / Contact Sales" |

The batch-9 web-answer figure **App Automate $1,099/mo is refuted**:
the only $1,099 on the rendered page belongs to the separate
Test & Monitor (accessibility) plan configurator
("1099/month (billed annually) … 5 users: $300, 500 pages: $1039").
It was not carried into any tier.

Also drafted from the same rendered comparison table (annual
cycle): Freelancer $12.50/mo billed annually ($19 month-to-month
also displayed, noted in summary; 100 Live minutes, 1 user),
Live Team $150/mo, Team Pro $249/mo, Team Ultimate $375/mo
(all billed annually), Volume null-inquire. Monthly-cycle
variants were not captured; no annual→monthly conversion done.
Note: captured `page.html` was cut at the 4 MiB capture limit,
but all pricing sections above are complete in the captured
portion.

### 4. tech:tiptap — STILL-HELD (surface resolved round 1, prices not)

Exact reason: both attempts contaminated (Cloudflare Pages, then
Janus WebRTC) despite sequential execution; ≤2-attempt cap
exhausted; Context.dev allocated 0 requests this lane. No
monthly-billed USD tier prices were read from a rendered page,
and per instruction no annual→monthly conversion of the round-1
$588/$1,788/$11,988 fragments was performed — `tiers_draft` empty.
Round-1 surface determination stands: tiptap.dev/pricing prices
the Tiptap Platform / managed cloud-documents surface; the
MIT editor core carries no priced tier on that page. Fix: one
clean capture in an uncontended session reading each Platform
card's name + monthly price as displayed.

### 5. tech:luma — STILL-HELD (docs)

Exact reason: the single allowed Craft open+capture landed at
the correct final URL `https://docs.lumalabs.ai/docs/welcome`
but rendered only the firewall block page — title "This request
is blocked by our firewall", 302 chars of extracted text, zero
docs content (`/tmp/opencode/craft-held2-luma`). Domain-valid,
not contamination, but fails the title/content firewall, so no
docs draft entry (`docs_draft: null`). Fix: retry from a
non-blocked egress/IP; verify real docs title/content passes
before drafting.

## Confidence basis (for the leader's tier routing)

Fields-shape drafts route as registry/tier2 by apply-staging
kind inference regardless of the confidence values above. Only
`tech:spacelift` and `tech:browserstack` rest on clean
Craft-rendered captures (tier1-capable pricing evidence if the
leader wants that lane). `tech:balena`, `tech:tiptap` and
`tech:luma` must not be applied from this file; balena's carried
tiers are prior-batch context with the held reason stated.

## Next steps (leader)

1. Apply `tech:spacelift` (Free $0 / Starter $399/mo / Business
   null-custom / Enterprise null-custom).
2. Apply `tech:browserstack` as drafted — in particular App
   Automate Device Cloud $199 / Device Cloud Pro $249 billed
   annually, **replacing** the batch-9 answer-only $1,099 claim
   (which prices Test & Monitor, not App Automate). Decide
   Freelancer $12.50-annual vs $19-month-to-month routing per
   catalog convention.
3. Re-queue balena + tiptap for single clean Craft captures
   only when sibling Craft lanes are idle — this lane proved
   in-lane sequentialization is insufficient while the shared
   browser is contended (4 of 7 attempts lost). Luma needs a
   non-blocked egress retry.
