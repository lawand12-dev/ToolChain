---
schema_version: "2.0.0"
id: "tech:ractive"
record_revision: 2
kind: "library"
name: "Ractive.js"
aliases: ["Ractive"]
summary: "JavaScript library for building reusable components with templates, two-way data binding, and a component model predating modern framework conventions."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["javascript", "frontend", "components", "open-source", "state-management"]
maintainer: {name: "Ractive contributors", type: "community", url: "https://ractivejs.org"}
external_ids: {npm_package: "ractive", purl: "pkg:npm/ractive", github_repo: "ractivejs/ractive"}
links: {official_site: "https://ractivejs.org", documentation: "https://ractive.js.org/", repository: "https://github.com/ractivejs/ractive", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source JavaScript library."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser"]
languages: ["JavaScript"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Ractive is a mature maintenance-mode library; check current activity before adopting it for new products."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.4.4"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2013-04-18'
    - major: '1'
      status: current
      released_at: '2018-09-27'
    - major: '2'
      status: unknown
      released_at: '2020-10-25'
fit:
  use_when:
    - {statement: "You maintain a Ractive app built on its templates, components, and two-way binding model.", evidence_ids: ["ev-002"]}
    - {statement: "Your legacy widget needs Ractive component reuse without a framework rewrite.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You start a new frontend; Vue and Svelte are safer current defaults.", evidence_ids: ["ev-002"]}
    - {statement: "You need the largest current hiring and tooling ecosystem.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Ractive offers expressive templates and binding in maintenance mode, traded against a shrinking modern ecosystem.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:vue", relation: "alternative_to", status: "conditional", conditions: "Vue is the actively developed component framework; Ractive is its maintenance-mode predecessor in spirit.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:svelte", relation: "alternative_to", status: "conditional", conditions: "Svelte compiles components to vanilla JS today; Ractive interpreted templates at runtime.", evidence_ids: ["ev-002"]}
  - target_id: "tech:react"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Ractive and React both build component-based interfaces in the browser; Ractive uses runtime templates and data binding while React is the actively developed ecosystem standard."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Ractive renders templates in the browser: sanitize user-supplied HTML in templates, pin ractive, and patch via npm audit."
evidence:
  - {id: "ev-001", claim: "The ractivejs/ractive repository distributes Ractive under the MIT License.", source_url: "https://github.com/ractivejs/ractive", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Ractive site presents Ractive.js for building reusable JavaScript components with templates and data binding.", source_url: "https://ractivejs.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official ractivejs/ractive release v1.4.4 confirms version 1.4.4 in this record.", source_url: "https://github.com/ractivejs/ractive/releases/tag/v1.4.4", source_tier: "tier1_official_primary", version_scope: "1.4.4", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official ractivejs/ractive releases page publishes the Ractive release history used for tracked majors."
    source_url: "https://github.com/ractivejs/ractive/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official ractivejs/ractive releases page lists versioned Ractive releases with publication dates."
    source_url: "https://github.com/ractivejs/ractive/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official React site describes React as a library for building user interfaces out of components."
    source_url: "https://react.dev/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable ractive version was not pinned in this revision; check official Ractive releases."
  - "Exact current release activity level was not pinned beyond maintenance status here."
spec:
  package_ecosystem: "npm"
  package_name: "ractive"
  install_command: "npm install ractive"
  module_formats: ["esm"]
  runtime_requirements: "Browser JavaScript application"
  typescript_types: null
---
# Ractive.js

## Overview
Ractive.js builds reusable components in JavaScript.
Templates declare markup with mustache-style bindings.
Two-way data binding updates views and models together.
Components encapsulate template, data, and logic.
It predates modern framework conventions it influenced.
The library is now in maintenance mode.

For evaluation, compare Ractive.js against the fit, licence, and platform conditions recorded in the frontmatter.
Recorded platforms are ["browser"], with languages ["JavaScript"].
The decision usually turns on fit and operating cost rather than feature lists alone.

## When to use
- Maintaining existing Ractive applications.
- Legacy widgets built on Ractive templates and binding.
- Teams evaluating migration from Ractive components.
- Prototypes matching Ractive's component model exactly.
- See the fit evidence IDs in the frontmatter for the documented basis.

- Recorded licence position: spdx: "MIT" (see the licence evidence in the frontmatter).
- Platform fit: ["browser"] environments matching the languages listed above.

## When to avoid
- New frontend products choosing a framework today.
- Stacks standardized on Vue, Svelte, or React tooling.
- Apps needing current ecosystem hiring and plugins.
- Server-rendered products built around modern meta-frameworks.

- Environments outside the recorded platforms need a different record or companion tooling.
- Teams that cannot accept the unknowns listed at the end of this record should verify them first.

## Installation and setup
Install Ractive from npm:

```bash
npm install ractive
```

Pin the exact version you deploy and record it with your lockfile or deployment manifest.
Verify downloads or packages come from the official source linked in the frontmatter.
Test the pinned build in staging before promoting it to production.
- Record the installation source and version in your project documentation.
- Keep a clean-environment reinstall in your release checklist.

## Configuration and usage
Create a component with a template and data:

```javascript
import Ractive from "ractive";

const ractive = new Ractive({
  target: "#app",
  template: "<h1>Hello {{name}}</h1>",
  data: { name: "world" },
});

ractive.set("name", "Ractive");
```
Register reusable components with Ractive.extend patterns.
Keep user HTML out of templates unless sanitized.

- Keep secrets and credentials out of examples copied into production configuration.
- Re-test the pinned version after framework or runtime upgrades.
- Document the local setup so a second operator can reproduce the build.
Keep this example aligned with the pinned major documented in Version notes.

## Limitations and trade-offs
- Runtime template interpretation differs from compiled frameworks.
- Ecosystem and hiring pool are much smaller today.
- Maintenance-mode upstream limits new features.
- Migration eventually means rewriting components.

- Exact latest stable ractive version was not pinned in this revision; check official Ractive releases.
- Exact current release activity level was not pinned beyond maintenance status here.

## Security and trust
- Ractive templates execute in the browser runtime.
- Sanitize any user-supplied HTML rendered by templates.
- Pin ractive and patch vulnerabilities via npm audit.
- License claims are evidenced by ev-001; product claims by ev-002.

- Review the evidence links in the frontmatter before trusting licence or pricing claims.
- Re-check upstream advisories for the pinned version before each release.
- Treat the unknowns below as open checks, not as confirmed negatives.

## Version notes
- Pin the Ractive major your components target.
- Check changelogs for template and binding changes.
- Exact latest versions are not pinned where unverified; see Unknowns.
- Budget migration instead of new Ractive features.

- Review this record before the 180-day verification interval elapses.
- Major migrations should be rehearsed on a copy of real configuration first.
- Exact latest-stable versions are intentionally not invented where unverified.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Ractive is MIT-licensed in ractivejs/ractive. | https://github.com/ractivejs/ractive | 2026-12-11 |
| `ev-002` | Ractive builds components with templates and data binding. | https://ractivejs.org/ | 2026-12-11 |

**Unknowns:** Exact latest stable ractive version was not pinned in this revision; check official Ractive releases.
Exact current release activity level was not pinned beyond maintenance status here.
