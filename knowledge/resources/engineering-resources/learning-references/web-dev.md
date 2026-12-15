---
schema_version: "2.0.0"
id: "resource:web-dev"
record_revision: 3
kind: "engineering_resource"
name: "web.dev"
aliases: ["webdev", "Chrome web.dev"]
summary: "Google Chrome team's learning site for web performance, Core Web Vitals, accessibility, PWA, and modern platform best practices."
primary_category: "engineering-resources"
subcategory: "learning-references"
tags: ["reference", "documentation", "performance", "accessibility", "mobile"]
maintainer:
  name: "Google Chrome team"
  type: "company"
  url: "https://web.dev"
external_ids:
  github_repo: "GoogleChrome/web.dev"
  context7_id: "/googlechrome/web.dev"
links:
  official_site: "https://web.dev"
  documentation: "https://web.dev/learn"
  repository: "https://github.com/GoogleChrome/web.dev"
  changelog: null
  security_advisories: null
license:
  spdx: "CC-BY-3.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Free public learning site; content is CC-BY-3.0 and code samples are Apache-2.0, per the repository LICENSE."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser", "cross-platform"]
languages: ["HTML", "CSS", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Continuously updated evergreen site; the GoogleChrome/web.dev repository publishes no GitHub releases."
verification:
  status: "verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "rolling"
  latest_stable: "evergreen"
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "You need guidance on Core Web Vitals, performance budgets, image/font optimisation, or accessibility practices."
      evidence_ids: ["ev-002"]
    - statement: "You want structured learning paths (Learn Performance, Learn Accessibility, Learn PWA) for a team."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need encyclopedic API syntax or compatibility tables (use MDN Web Docs instead)."
      evidence_ids: ["ev-002"]
    - statement: "You need a pinned snapshot version; web.dev is evergreen and updates in place."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "Opinionated, measurement-driven best practices from the Chrome team, traded against evergreen content with no frozen versions."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "resource:mdn-web-docs"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "MDN is the API reference; web.dev teaches performance/quality practices on top of the platform."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "web.dev guidance on web platform capabilities applies to applications authored in TypeScript and compiled to the browser."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:nextjs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "web.dev performance and capability guidance informs how production Next.js web applications are built and measured."
    status: "verified"
    evidence_ids: ["ev-003"]
security:
  execution_model: "static_reference"
  osv_ecosystem: null
  openssf_scorecard: 4.3
  permissions_required: []
  trust_notes: "Guidance only; validate performance claims with your own field data (CrUX/RUM) before committing to budgets."
evidence:
  - id: "ev-001"
    claim: "GoogleChrome/web.dev LICENSE states site content is CC-BY-3.0 and code samples are Apache-2.0; the repo has no GitHub releases."
    source_url: "https://github.com/GoogleChrome/web.dev/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "evergreen"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "web.dev Learn paths cover performance, Core Web Vitals, accessibility, forms, and PWA best practices."
    source_url: "https://web.dev/learn"
    source_tier: "tier1_official_primary"
    version_scope: "evergreen"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official site for web.dev describes the product, its features, and intended use."
    source_url: "https://web.dev"
    source_tier: "tier1_official_primary"
    version_scope: "evergreen"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official repository for web.dev contains source code, README, and project documentation."
    source_url: "https://github.com/GoogleChrome/web.dev"
    source_tier: "tier1_official_primary"
    version_scope: "evergreen"
    observed_at: "2026-12-11"
unknowns:
  - "Individual course pages update in place without version numbers; record the access date when citing specific guidance."
spec:
  resource_subtype: "learning_reference"
  format: "Web learning site (Eleventy source in GoogleChrome/web.dev)"
  intended_audience: "frontend engineers, performance engineers, QA and accessibility practitioners"
  included_stack_ids: []
  spec_version: null
  standard_body: "Google Chrome team"
  last_major_update: null
---

# web.dev

## Overview
web.dev is Google Chrome's learning platform for building fast, accessible, resilient websites. Its Learn paths cover performance (including Core Web Vitals: LCP, INP, CLS), accessibility, forms, security headers, and progressive web apps, with codelabs and samples. Like MDN it is evergreen: the source repository publishes no releases, so the catalogue records it as rolling/evergreen.

## When to use
- Setting performance budgets and learning how to measure/improve LCP, INP, and CLS.
- Training a team with structured paths for accessibility, forms, or PWA offline behaviour.
- Checking Chrome-team recommendations before adopting a new platform feature.

## When to avoid
- Precise API reference or browser-compatibility lookup (use MDN).
- Audits requiring your own field data; web.dev guidance must be validated against real-user metrics.

## Installation and setup
No installation is required; read courses at `web.dev/learn`. Contributors can clone the Eleventy source:

```bash
git clone https://github.com/GoogleChrome/web.dev.git
cd web.dev
# Follow the repo README for local development (npm install && npm start)
```

## Configuration and usage
There is no client configuration. A typical workflow is to follow a Learn path, then apply its checks in your project. For example, the performance guidance pattern is: measure in the lab and field, then address the largest contentful element:

```javascript
// Web Vitals reporting pattern taught by web.dev
import { onINP, onLCP, onCLS } from "web-vitals";

onLCP((metric) => console.log("LCP", metric.value, metric.rating));
onINP((metric) => console.log("INP", metric.value, metric.rating));
onCLS((metric) => console.log("CLS", metric.value, metric.rating));
```

## Limitations and trade-offs
- Chrome-centric perspective: Safari/Firefox behaviour still needs direct testing.
- Evergreen updates mean old screenshots or thresholds in blog posts are superseded in place.
- Course completion does not substitute for measurement on your own properties.

## Security and trust
- Treat web.dev as expert guidance, not a security standard; pair it with OWASP ASVS for security requirements.
- Content reuse is CC-BY-3.0 (attribution required); code samples are Apache-2.0.

## Version notes
- web.dev uses a rolling/evergreen scheme with `latest_stable: "evergreen"`; the GitHub repository has no releases to pin.
- Cite the access date (2026-12-11 here) for specific guidance.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | CC-BY-3.0 content / Apache-2.0 samples; no releases | GoogleChrome/web.dev LICENSE | 2026-12-11 |
| `ev-002` | Learn paths for performance, accessibility, PWA | web.dev/learn | 2026-12-11 |
| `ev-003` | Official site | Official site | 2026-12-11 |
| `ev-004` | Official repository | GitHub repository | 2026-12-11 |

**Unknowns:** Per-course update dates are not versioned; check the page when citing.
