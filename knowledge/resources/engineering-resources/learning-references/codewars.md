---
schema_version: "2.0.0"
id: "resource:codewars"
record_revision: 3
kind: "engineering_resource"
name: "Codewars"
aliases: ["Codewars platform"]
summary: "Hosted coding-practice platform where developers solve community-authored kata challenges ranked by difficulty across 55+ programming languages."
primary_category: "engineering-resources"
subcategory: "learning-references"
tags: ["managed-saas", "reference"]
maintainer:
  name: "Codewars"
  type: "company"
  url: "https://www.codewars.com/"
external_ids:
  github_repo: "codewars/docs"
links:
  official_site: "https://www.codewars.com/"
  documentation: "https://docs.codewars.com/"
  repository: "https://github.com/codewars/docs"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Hosted platform; free versus paid tier limits were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Monthly
      price_usd_month: 5
      summary: $5 billed monthly; Codewars Red features.
    - name: Annual
      price_usd_month: null
      summary: $40 billed annually; access to all Codewars Red features.
    - name: Semi-annual
      price_usd_month: null
      summary: $24 billed every 6 months; Codewars Red features.
platforms: ["browser", "cross-platform"]
software_status:
  state: "active"
  replaced_by: null
  note: "Community-authored kata and language support evolve continuously on the hosted platform; counts change over time."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-16'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You want repeated short coding drills (kata) ranked from beginner to expert in a language you already use.", evidence_ids: ["ev-001"]}
    - {statement: "You prefer picking a training language per kata and completing the same challenge in several languages.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a sequenced curriculum, tutorials, or mentoring; Codewars is kata practice, so a structured course or mentored track fits better.", evidence_ids: ["ev-001"]}
    - {statement: "You need an accredited credential; rank and honor on Codewars describe practice progress, not a certified qualification.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Instant browser kata practice across 55+ languages, traded against self-direction and community-authored challenge quality variance.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "resource:exercism", relation: "alternative_to", conditions: "Exercism offers per-language tracks with automated analysis and optional human mentoring; Codewars offers ranked community kata and honor progression without mentoring tracks.", status: "conditional", evidence_ids: ["ev-001"]}
  - {target_id: "resource:freecodecamp", relation: "alternative_to", conditions: "freeCodeCamp offers structured interactive coding lessons, while Codewars offers ranked community-authored kata challenges.", status: "conditional", evidence_ids: ["ev-001"]}
  - {target_id: "tech:vscode", relation: "works_with", conditions: "Learners commonly write and test code in VS Code alongside browser-based kata practice on Codewars.", status: "conditional", evidence_ids: ["ev-001"]}
security:
  execution_model: "mixed"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_network"]
  trust_notes: "Solutions are submitted to the hosted Codewars service and its community; do not submit secrets or private/proprietary code as solutions."
evidence:
  - {id: "ev-001", claim: "The official Codewars site presents kata as small community-crafted coding exercises in 55+ programming languages, ranked beginner to expert, with rank and honor progression.", source_url: "https://www.codewars.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Codewars docs describe choosing a training language per kata and that many kata are available in more than one language, with translations by privileged users.", source_url: "https://docs.codewars.com/concepts/kata/translations/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: Codewars Red premium subscription is $5 billed monthly (Annual $40 also listed) on the official subscription page; base kata practice is the free tier context. (accessed 2026-12-12).", "source_url": "https://www.codewars.com/subscription", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to resource:codewars: pricing.tiers (source: https://www.codewars.com/subscription).'
    source_url: https://www.codewars.com/subscription
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-005"
    claim: "Official Codewars Terms of Use govern use of the Codewars platform and its kata services."
    source_url: "https://www.codewars.com/about/terms-of-service"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official documentation repository for Codewars maintained by Codewars: repo description is The Codewars Docs and homepage is docs.codewars.com, the record documentation site."
    source_url: "https://github.com/codewars/docs"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-16"
unknowns:
  - "No single SPDX licence is pinned: Codewars is a proprietary hosted platform, so SPDX is null; kata-by-kata reuse terms were not pinned."
  - "Pricing/free-tier limits, kata counts, and language coverage (including beta languages) were not pinned; confirm current terms on the official site."
spec:
  resource_subtype: "learning_reference"
  format: "Hosted coding-practice platform: community-authored kata ranked by difficulty across 55+ programming languages, in-browser solving with rank/honor progression"
  intended_audience: "Developers building coding fluency, interview-prep learners, engineers practicing algorithms and language drills"
  standard_body: "Codewars"
  spec_version: null
  last_major_update: null
---

# Codewars

## Overview
Codewars is a hosted coding-practice platform built around kata: small community-authored coding exercises. The official site describes kata crafted to strengthen coding techniques in 55+ programming languages, ranked from beginner to expert, with rank and honor progression as higher-ranked kata are completed. Users can also author their own kata for the community.

## When to use
- You want repeated short coding drills (kata) ranked from beginner to expert in a language you already use.
- You prefer picking a training language per kata and completing the same challenge in several languages.

## When to avoid
- You need a sequenced curriculum, tutorials, or mentoring; Codewars is kata practice, so a structured course or mentored track fits better.
- You need an accredited credential; rank and honor on Codewars describe practice progress, not a certified qualification.

## Installation and setup
No installation is required: Codewars runs in the browser at codewars.com. Create an account there, pick a language, and start training on kata from the practice/kata pages:
```text
codewars.com -> sign up -> pick training language -> Kata Practice -> solve in browser
```

## Configuration and usage
Typical loop: choose a language and difficulty, attempt a kata in the browser editor, run its tests, submit, then review other solutions after solving:
```text
per-kata workflow: language -> kata (ranked kyu/dan) -> solve/test in browser -> submit -> unlock community solutions -> next kata
```
Official docs note that completing a kata in one language marks it solved, while solving it in other languages also progresses per-language rank where translations exist.

## Limitations and trade-offs
- Instant browser kata practice across 55+ languages, traded against self-direction and community-authored challenge quality variance.
- Not every kata exists in every language; some are available in only one or two languages until a translation is created and approved.
- Kata are small, self-contained drills; they do not replace project, team, or production-system experience.

## Security and trust
- Solutions are submitted to the hosted Codewars service and its community; do not submit secrets or private/proprietary code as solutions.
- Kata and community solutions are user-authored content; review code before copying it into real projects.
- No single SPDX licence covers the platform; check current terms before reusing kata content.

## Version notes
- No numbered latest_stable is recorded; kata, languages (including beta languages), and ranks roll continuously on the hosted platform.
- Pricing/free-tier limits were not pinned in this record; confirm current terms on the official site.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official site: community kata, 55+ languages, beginner-to-expert ranks | codewars.com | 2026-12-11 |
| `ev-002` | Official docs: per-language training and kata translations | docs.codewars.com | 2026-12-11 |

**Unknowns:** No single SPDX licence is pinned: Codewars is a proprietary hosted platform, so SPDX is null; kata-by-kata reuse terms were not pinned. Pricing/free-tier limits, kata counts, and language coverage (including beta languages) were not pinned; confirm current terms on the official site.
