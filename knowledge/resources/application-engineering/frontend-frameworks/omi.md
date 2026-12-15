---
schema_version: "2.0.0"
id: "tech:omi"
record_revision: 2
kind: "library"
name: "Omi"
aliases: ["Omi.js"]
summary: "Web Components framework from Tencent combining a virtual DOM, reactive rendering, and shadow-DOM component authoring for standards-based web applications."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source", "javascript", "typescript", "frontend", "components", "extensible"]
maintainer: {name: "Tencent", type: "company", url: "https://omi.js.org"}
external_ids: {npm_package: "omi", purl: "pkg:npm/omi", github_repo: "Tencent/omi"}
links: {official_site: "https://omi.js.org/", documentation: "https://github.com/Tencent/omi/blob/HEAD/README.md", repository: "https://github.com/Tencent/omi", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "7.7.17"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2017-01-04'
    - major: '1'
      status: eol
      released_at: '2017-03-21'
      snapshot_path: "knowledge/versions/tech-omi/1.md"
      migration_url: "https://registry.npmjs.org/omi"
    - major: '2'
      status: eol
      released_at: '2018-05-03'
      snapshot_path: "knowledge/versions/tech-omi/2.md"
      migration_url: "https://registry.npmjs.org/omi"
    - major: '3'
      status: eol
      released_at: '2018-05-03'
      snapshot_path: "knowledge/versions/tech-omi/3.md"
      migration_url: "https://registry.npmjs.org/omi"
    - major: '4'
      status: eol
      released_at: '2018-10-16'
      snapshot_path: "knowledge/versions/tech-omi/4.md"
      migration_url: "https://registry.npmjs.org/omi"
    - major: '5'
      status: eol
      released_at: '2018-11-25'
      snapshot_path: "knowledge/versions/tech-omi/5.md"
      migration_url: "https://registry.npmjs.org/omi"
    - major: '6'
      status: unknown
      released_at: '2019-03-14'
    - major: '7'
      status: current
      released_at: '2023-10-12'
fit:
  use_when:
    - {statement: "You are building standards-based Web Components and want a framework with virtual DOM rendering and shadow DOM support.", evidence_ids: ["ev-002"]}
    - {statement: "You need reusable custom elements that work across plain pages and framework hosts.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your team standardised on Lit's Web Components API and does not need Omi's additional framework layer.", evidence_ids: ["ev-002"]}
    - {statement: "You need React Server Components or the largest React/Preact component ecosystem.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Omi adds rendering and store conventions over Web Components, which helps at scale but differs from vanilla Lit patterns.", evidence_ids: ["ev-002"]}
    - {statement: "Its community and English documentation are smaller than Lit or React ecosystems.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:lit", relation: "alternative_to", status: "conditional", conditions: "Lit is a standards-first Web Components library; Omi layers its own rendering and framework conventions.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:preact", relation: "alternative_to", status: "conditional", conditions: "Preact renders React-like components; Omi renders standards-based custom elements with shadow DOM.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:react", relation: "alternative_to", conditions: "Omi renders standards-based Web Components with shadow DOM while React renders components into a virtual DOM it manages.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Omi renders in shadow DOM; still escape interpolated values and review attribute handling for untrusted input."
evidence:
  - {id: "ev-001", claim: "Omi is distributed under the MIT License in the Tencent/omi repository on GitHub.", source_url: "https://github.com/Tencent/omi/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Omi site describes Omi as a Web Components framework with virtual DOM and shadow DOM support.", source_url: "https://omi.js.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official Tencent/omi packages/omi/package.json declares omi version 7.7.17.", "source_url": "https://raw.githubusercontent.com/Tencent/omi/HEAD/packages/omi/package.json", "source_tier": "tier1_official_primary", "version_scope": "7.7.17", "observed_at": "2026-12-15"}
  - id: "ev-004"
    claim: "Official Tencent/omi releases page publishes the 7.x release history used for tracked majors."
    source_url: "https://github.com/Tencent/omi/releases"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Tencent/omi releases page lists versioned omi releases."
    source_url: "https://github.com/Tencent/omi/releases"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Omi releases."
  - "Documentation lives on the official site, so links.documentation is intentionally null in this record."
spec:
  package_ecosystem: "npm"
  package_name: "omi"
  install_command: "npm install omi"
  module_formats: ["esm", "cjs"]
---

# Omi

## Overview
Omi is Tencent's Web Components framework for building standards-based user interfaces. Components are custom elements rendered with a virtual DOM, optionally encapsulated in shadow DOM, and can be reused in plain pages or hosted inside other frameworks.

## When to use
- Design systems and embeddable widgets built as custom elements with scoped shadow-DOM styles.
- Teams that want Web Components plus a framework layer for rendering and cross-component state.

## When to avoid
- Projects already committed to Lit's API surface where Omi's conventions would be extra ceremony.
- React-centric applications that need the React ecosystem, hooks, or server components.

## Installation and setup
```bash
npm install omi
```

## Configuration and usage
Define a custom element and render it:

```javascript
import { define, render, Component, h } from "omi";

class HelloEl extends Component {
  render() {
    return h("span", null, "Hello from Omi");
  }
}

define("hello-el", HelloEl);
render(h("hello-el"), document.body);
```

## Limitations and trade-offs
- Omi's rendering and store patterns differ from vanilla custom elements and from Lit.
- Documentation and third-party components are less extensive than React or Lit ecosystems.
- Shadow DOM styling and interop need deliberate testing across hosts and browsers.

## Security and trust
- Treat attribute and property values from untrusted sources as data, not markup.
- Keep omi patched; shadow DOM encapsulation is not a substitute for input validation.
- License claims are evidenced by ev-001 and product claims by ev-002.

## Version notes
- Omi versions semantically; pin a major because component and rendering APIs evolve between majors.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Omi is distributed under the MIT License in the Tencent/omi repository on GitHub. | https://github.com/Tencent/omi/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | The official Omi site describes Omi as a Web Components framework with virtual DOM and shadow DOM support. | https://omi.js.org/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Omi releases. Documentation lives on the official site, so links.documentation is intentionally null in this record.
