---
schema_version: "2.0.0"
id: "tech:wave"
record_revision: 2
kind: "developer_tool"
name: "WAVE"
aliases: ["webaim-wave", "web-accessibility-evaluation-tool"]
summary: "WAVE (WebAIM) is a web accessibility evaluation tool offered as an online service and browser extensions that visualises WCAG errors, alerts, and structural cues on live pages."
primary_category: "quality-security"
subcategory: "accessibility-testing"
tags: ["accessibility", "testing", "frontend", "browser-automation", "managed-saas"]
maintainer:
  name: "WebAIM"
  type: "unknown"
  url: "https://webaim.org"
links:
  official_site: "https://wave.webaim.org/"
  documentation: null
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "WebAIM WAVE online evaluation/extension offering; exact current limits/licence terms were not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: WAVE AIM assessment report $500 for up to 20,000 pages, plus $100 per additional 20,000 pages (page tiers rise to $900 at 100,000 pages).
platforms: ["browser", "linux", "macos", "windows"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: "id tech:wave denotes WebAIM WAVE (not a same-named package); evaluation runs on WebAIM-hosted service or extensions."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 3.3.4.0
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "A developer/designer wants fast visual page-level WCAG feedback in-browser on staging/live-like pages during development."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "CI-gated automated suites needing programmatic results (axe-core/Pa11y/Lighthouse fit) or pages that cannot be sent to a hosted evaluator."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Excellent visual explanation of issues in context, balanced against hosted-service data exposure and no test-runner API."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:axe-core"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare WAVE's visual hosted evaluation with axe-core library automation in tests."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:lighthouse"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare WAVE page overlays with Lighthouse accessibility audit scores."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:pa11y"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare WAVE's visual hosted evaluation with Pa11y CLI/CI WCAG auditing for overlapping automated accessibility checks."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "mixed"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_network", "browser_extension"]
  trust_notes: "Online WAVE sends the evaluated URL/page context to WebAIM; only evaluate public/staging pages you are authorised to disclose, prefer extensions for sensitive pages."
evidence:
  - id: "ev-001"
    claim: "WAVE is a WebAIM accessibility evaluation tool offered via wave.webaim.org and browser extensions; no SPDX licence applies to the hosted service."
    source_url: "https://wave.webaim.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "The WAVE site describes evaluating web pages for WCAG accessibility errors, alerts, and features with visual indicators."
    source_url: "https://wave.webaim.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:wave: license.spdx (source: https://wave.webaim.org/terms).'
    source_url: https://wave.webaim.org/terms
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:wave: versions.latest_stable (source: https://chromewebstore.google.com/detail/wave-evaluation-tool/jbbplnpkjmmeebjpijfedlgcdilocofh).'
    source_url: https://chromewebstore.google.com/detail/wave-evaluation-tool/jbbplnpkjmmeebjpijfedlgcdilocofh
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:wave: pricing.tiers (source: https://wave.webaim.org/aimscore).'
    source_url: https://wave.webaim.org/aimscore
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact current WAVE service limits/licence terms were not pinned here; confirm with WebAIM."
  - "Whether pages are fetched by WebAIM servers or evaluated locally depends on online vs extension mode; check current docs."
spec:
  interface: "browser"
  install_methods: ["browser_extension", "web_service"]
  primary_workflows: ["accessibility_audit", "visual_review"]
  config_files: []
  ci_integration: false
  offline_capable: false
  lsp_or_ide_support: false
---

# WAVE

## Overview
WAVE, from WebAIM, is a web accessibility evaluation tool. You submit a page URL (online tool) or activate a browser extension, and WAVE renders the page with icons/overlays identifying errors, alerts, accessibility features, and structural elements against WCAG-derived checks, aimed at developers and designers fixing pages in context.

## When to use
- Ad-hoc developer/designer review of staging pages during accessibility fixes.
- Explaining issues visually to content authors with annotated page views.

## When to avoid
- Headless CI assertions in pull requests; use a programmatic runner there.
- Auth-gated or sensitive pages that cannot be exposed to a hosted evaluator.

## Installation and setup
Use the online evaluator or install a WAVE browser extension:

```bash
# Online: https://wave.webaim.org/ (submit an authorised/staging URL)
# Or install the WAVE extension for Chrome/Firefox/Edge
```

## Configuration and usage
Evaluate workflow:

```
# 1. Open staging page (extension) or submit URL (online)
# 2. Review Errors/Alerts/Features panels and in-page icons
# 3. Fix source, reload, re-evaluate until clean
```

Record findings into tickets/manual test notes; WAVE does not replace screen-reader testing.

## Limitations and trade-offs
- Hosted evaluation exposes the target to WebAIM infrastructure; disclosure policy matters.
- No programmatic API/CI gate comparable to axe-core/Pa11y runners.

## Security and trust
- Only evaluate pages you are authorised to disclose to a third-party service.
- Extensions run in your browser profile; install from official stores and review permissions.

## Version notes
- WAVE rules evolve with WCAG guidance; re-check results after major page/framework changes rather than pinning a version.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | WAVE is a WebAIM accessibility evaluation tool offered via wave.webaim.org and browser extensions; no SPDX licence applies to the hosted service. | https://wave.webaim.org/ | 2026-12-11 |
| `ev-002` | The WAVE site describes evaluating web pages for WCAG accessibility errors, alerts, and features with visual indicators. | https://wave.webaim.org/ | 2026-12-11 |

**Unknowns:** Exact current WAVE service limits/licence terms were not pinned here; confirm with WebAIM. Whether pages are fetched by WebAIM servers or evaluated locally depends on online vs extension mode; check current docs.
