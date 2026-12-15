---
schema_version: "2.0.0"
id: "resource:mdn-web-docs"
record_revision: 3
kind: "engineering_resource"
name: "MDN Web Docs"
aliases: ["mdn", "MDN Content"]
summary: "Authoritative Mozilla-maintained web platform reference for HTML, CSS, JavaScript, Web APIs, and browser compatibility data."
primary_category: "engineering-resources"
subcategory: "learning-references"
tags: ["reference", "documentation", "frontend", "javascript", "css"]
maintainer:
  name: "Mozilla / MDN contributors"
  type: "foundation"
  url: "https://developer.mozilla.org"
external_ids:
  github_repo: "mdn/content"
  context7_id: "/mdn/content"
links:
  official_site: "https://developer.mozilla.org"
  documentation: "https://developer.mozilla.org/en-US/docs/Web"
  repository: "https://github.com/mdn/content"
  changelog: null
  security_advisories: null
license:
  spdx: "CC-BY-SA-2.5"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Free public reference; prose is CC-BY-SA-2.5 and code examples are CC0, per mdn/content LICENSE.md."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser", "cross-platform"]
languages: ["Markdown", "HTML", "CSS", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Continuously updated evergreen reference; the mdn/content repository publishes no versioned releases."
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
    - statement: "You need authoritative syntax, semantics, or compatibility facts for HTML, CSS, JavaScript, or Web APIs."
      evidence_ids: ["ev-002"]
    - statement: "You are reviewing web-platform API usage and want browser compatibility tables in the same reference."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need framework-specific guidance (React, Vue, Next.js) rather than the underlying web platform."
      evidence_ids: ["ev-002"]
    - statement: "You need a pinned, citable snapshot version for a compliance document; link the live page with an access date instead."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "Best-in-class accuracy and compatibility data, traded against prose being share-alike licensed while code snippets are CC0."
      evidence_ids: ["ev-001"]
relationships:
  - target_id: "resource:web-dev"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "web.dev is Google's performance/best-practice learning site; MDN is the encyclopedic API reference."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:react"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "MDN documents the web platform APIs and HTML, CSS, and JavaScript behavior that React applications run on."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:vue"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "MDN documents the web platform APIs and HTML, CSS, and JavaScript behavior that Vue applications run on."
    status: "verified"
    evidence_ids: ["ev-003"]
security:
  execution_model: "static_reference"
  osv_ecosystem: null
  openssf_scorecard: 7.9
  permissions_required: []
  trust_notes: "Reference only; verify security-sensitive API guidance against primary specs and test in browsers before shipping."
evidence:
  - id: "ev-001"
    claim: "mdn/content LICENSE.md licenses prose under CC-BY-SA-2.5 and code examples under CC0; the repo has no versioned releases."
    source_url: "https://github.com/mdn/content/blob/main/LICENSE.md"
    source_tier: "tier1_official_primary"
    version_scope: "evergreen"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "MDN Web Docs provides HTML, CSS, JavaScript, and Web API references with browser compatibility data."
    source_url: "https://developer.mozilla.org/en-US/docs/Web"
    source_tier: "tier1_official_primary"
    version_scope: "evergreen"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official site for MDN Web Docs describes the product, its features, and intended use."
    source_url: "https://developer.mozilla.org"
    source_tier: "tier1_official_primary"
    version_scope: "evergreen"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official repository for MDN Web Docs contains source code, README, and project documentation."
    source_url: "https://github.com/mdn/content"
    source_tier: "tier1_official_primary"
    version_scope: "evergreen"
    observed_at: "2026-12-11"
unknowns:
  - "Individual page revision dates vary; check each page's last-modified note when citing MDN in dated documents."
spec:
  resource_subtype: "learning_reference"
  format: "Web reference site (Markdown source in mdn/content)"
  intended_audience: "web developers, frontend engineers, technical writers"
  included_stack_ids: []
  spec_version: null
  standard_body: "Mozilla / MDN contributors"
  last_major_update: null
---

# MDN Web Docs

## Overview
MDN Web Docs is the Mozilla-maintained reference for the web platform: HTML elements, CSS properties, JavaScript language and APIs, Web APIs, SVG, and accessibility. Pages pair normative summaries with compatibility tables, live examples, and links to specifications. The source lives in the `mdn/content` repository as Markdown and is published continuously with no versioned releases.

## When to use
- Checking exact syntax, defaults, or browser support for a web API before using it.
- Reviewing front-end code for outdated or non-standard platform usage.
- Learning a Web API deeply from one authoritative page (including examples).

## When to avoid
- Framework tutorials and opinionated product guidance (use framework docs or web.dev).
- Citing a fixed MDN "version" in a contract; MDN is evergreen.

## Installation and setup
No installation is required; read the reference at `developer.mozilla.org`. To work on the source locally:

```bash
git clone https://github.com/mdn/content.git
cd content
# Follow files/md contribution docs in the repo to build the site locally
```

## Configuration and usage
There is no client configuration. For a quick local check of an API's support, open its MDN page and read the "Browser compatibility" table; for code, copy CC0 examples freely and attribute prose reuse under CC-BY-SA-2.5.

```javascript
// Example from MDN-style reference usage: feature-detect before calling
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => { /* ... */ });
  io.observe(document.querySelector("#target"));
}
```

## Limitations and trade-offs
- Coverage depth varies by API area; newer APIs may have thinner pages.
- Evergreen updates mean page content can change under a citation.
- Compatibility reflects MDN's browser data, which occasionally lags spec changes.

## Security and trust
- MDN is a reference, not a security authority: confirm cryptographic, permissions, and sandboxing guidance against specs and browser behaviour.
- Code examples are CC0, but prose reuse carries share-alike obligations.

## Version notes
- MDN Content uses a rolling/evergreen scheme with `latest_stable: "evergreen"`; there are no GitHub releases to pin.
- Record the access date (2026-12-11 here) when citing MDN pages.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | CC-BY-SA-2.5 prose / CC0 code; no releases | mdn/content LICENSE.md | 2026-12-11 |
| `ev-002` | Web platform reference with compatibility tables | developer.mozilla.org/docs/Web | 2026-12-11 |
| `ev-003` | Official site | Official site | 2026-12-11 |
| `ev-004` | Official repository | GitHub repository | 2026-12-11 |

**Unknowns:** Per-page last-modified dates vary; check the page itself when citing.
