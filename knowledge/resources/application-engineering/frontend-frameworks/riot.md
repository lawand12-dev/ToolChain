---
schema_version: "2.0.0"
id: "tech:riot"
record_revision: 2
kind: "library"
name: "Riot.js"
aliases: ["Riot"]
summary: "Component-based UI library using custom elements and a small compiler for reusable browser interfaces with a simpler mental model than larger frameworks."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source", "javascript", "frontend", "components"]
maintainer: {name: "Riot.js contributors", type: "community", url: "https://riot.js.org"}
external_ids: {npm_package: "riot", purl: "pkg:npm/riot", github_repo: "riot/riot"}
links: {official_site: "https://riot.js.org", documentation: "https://riot.js.org/guide/", repository: "https://github.com/riot/riot", changelog: null, pricing: null, security_advisories: null}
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
languages: ["JavaScript"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Upstream release cadence and ecosystem activity are slower than major frameworks. Pin the exact major, check recent releases, and budget for maintenance if adopting Riot for a new long-lived app."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "10.1.7"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2014-06-04'
    - major: '2'
      status: eol
      released_at: '2015-01-22'
      snapshot_path: "knowledge/versions/tech-riot/2.md"
      migration_url: "https://registry.npmjs.org/riot"
    - major: '3'
      status: eol
      released_at: '2016-11-22'
      snapshot_path: "knowledge/versions/tech-riot/3.md"
      migration_url: "https://registry.npmjs.org/riot"
    - major: '4'
      status: eol
      released_at: '2019-05-30'
      snapshot_path: "knowledge/versions/tech-riot/4.md"
      migration_url: "https://registry.npmjs.org/riot"
    - major: '5'
      status: eol
      released_at: '2020-10-18'
      snapshot_path: "knowledge/versions/tech-riot/5.md"
      migration_url: "https://registry.npmjs.org/riot"
    - major: '6'
      status: eol
      released_at: '2021-07-11'
      snapshot_path: "knowledge/versions/tech-riot/6.md"
      migration_url: "https://registry.npmjs.org/riot"
    - major: '7'
      status: eol
      released_at: '2022-08-02'
      snapshot_path: "knowledge/versions/tech-riot/7.md"
      migration_url: "https://registry.npmjs.org/riot"
    - major: '9'
      status: unknown
      released_at: '2023-07-30'
    - major: '10'
      status: current
      released_at: '2025-08-22'
fit:
  use_when:
    - {statement: "You want small reusable browser components built from custom elements and single-file component templates without a full framework stack.", evidence_ids: ["ev-002"]}
    - {statement: "Your team values a compact API and is comfortable pinning a slower-moving library with a smaller ecosystem.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a large hiring pool, extensive plugin ecosystem, or frequent upstream releases; mainstream frameworks are safer defaults.", evidence_ids: ["ev-002"]}
    - {statement: "Your app depends on deep SSR, routing, or data-fetching framework integrations mainstream frameworks provide out of the box.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Riot offers a simple component model with low ceremony, traded against a smaller ecosystem and slower, less predictable maintenance than major alternatives.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:preact", relation: "alternative_to", status: "conditional", conditions: "Preact is a React-compatible micro-library with a larger ecosystem; Riot uses its own .riot component syntax and compiler.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:vue", relation: "alternative_to", status: "conditional", conditions: "Vue is a mainstream progressive framework with a large ecosystem; Riot is a smaller component library with custom-element components.", evidence_ids: ["ev-002"]}
  - target_id: "tech:angular"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Riot and Angular both build component-based web UIs; Riot is a small component library with custom elements while Angular is a full TypeScript framework."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Riot components run in the browser: compile templates from trusted sources only, sanitize user-supplied HTML, and patch the riot package through npm audit."
evidence:
  - {id: "ev-001", claim: "The riot/riot repository distributes Riot.js under the MIT License.", source_url: "https://github.com/riot/riot", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Riot.js site describes Riot as a simple, elegant component-based UI library built around custom elements.", source_url: "https://riot.js.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official riot/riot release v10.1.7 confirms version 10.1.7 in this record.", source_url: "https://github.com/riot/riot/releases/tag/v10.1.7", source_tier: "tier1_official_primary", version_scope: "10.1.7", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official riot/riot releases page publishes the Riot release history used for tracked majors."
    source_url: "https://github.com/riot/riot/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official riot/riot releases page lists versioned Riot releases with publication dates."
    source_url: "https://github.com/riot/riot/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Angular site describes Angular as a framework for building web applications with TypeScript."
    source_url: "https://angular.dev/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Riot version was not verified in this revision; check the official Riot releases before pinning."
  - "Recent upstream release cadence was not pinned in this revision; maintenance state is recorded conservatively from the slower release history."
spec:
  package_ecosystem: "npm"
  package_name: "riot"
  install_command: "npm install riot"
  module_formats: ["esm"]
  runtime_requirements: "Browser environment with custom element support; .riot components are compiled by the Riot compiler"
  typescript_types: null
---

# Riot.js

## Overview
Riot.js is a component-based UI library for the browser.
Components are custom elements defined in `.riot` files.
Markup, logic, and styles live together in one component file.
The Riot compiler turns those files into JavaScript modules.
A tiny runtime mounts components and updates them on state change.
Riot aims for a simpler mental model than larger frameworks.
That simplicity is the main reason teams still choose it.

## When to use
- Small to mid-sized browser UIs built from reusable components.
- Teams that prefer custom-element thinking over JSX or SFC conventions.
- Widgets, prototypes, and internal tools where Riot's small API helps.
- Projects that can pin one major version and audit compiler output.
- Existing Riot codebases that already work for the team.
- See the fit evidence IDs in the frontmatter for the documented basis.

## When to avoid
- New long-lived products needing a large ecosystem or deep hiring pool.
- Applications depending on mature SSR, routing, or data-fetching integrations.
- Teams that require frequent upstream releases and fast security patching.
- Stacks standardized on React, Vue, Angular, or Svelte conventions.

## Installation and setup
Install Riot and its compiler from npm:

```bash
npm install riot
npm install -D @riotjs/cli
```

## Configuration and usage
A minimal counter component in a `.riot` file:

```riot
<my-counter>
  <button onclick={increment}>Clicked {state.count} times</button>

  <script>
    export default {
      state: { count: 0 },
      increment() {
        this.update({ count: this.state.count + 1 })
      }
    }
  </script>
</my-counter>
```

Mount it from JavaScript with the Riot runtime:

```typescript
import { mount } from "riot";
import MyCounter from "./my-counter.riot";

mount("my-counter");
```

## Limitations and trade-offs
- Riot gives a simple component model, but the ecosystem is much smaller.
- Release cadence is slower than mainstream frameworks; do not assume active development.
- Tooling, lint rules, and editor support trail React and Vue equivalents.
- Long-lived apps carry more maintenance risk if upstream slows further.
- Compiler output should be reviewed and pinned in the lockfile.

## Security and trust
- Riot components run in the browser: compile templates from trusted sources only.
- Sanitize user-supplied HTML rendered through Riot expressions.
- Patch the riot package via npm audit and pin compiler versions.
- License and pricing claims are evidenced by ev-001; product claims by ev-002.

## Version notes
- Riot majors have changed component syntax before; pin the major you compile with.
- Exact latest-stable patch versions are not pinned where unverified; see Unknowns.
- Check recent releases and commit activity before adopting Riot for new work.
- Budget a migration path if upstream maintenance stalls further.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Riot.js is MIT-licensed in riot/riot. | https://github.com/riot/riot | 2026-12-11 |
| `ev-002` | Riot is a component-based UI library built around custom elements. | https://riot.js.org/ | 2026-12-11 |

**Unknowns:** Exact latest stable Riot version was not verified in this revision; check the official Riot releases before pinning. Recent upstream release cadence was not pinned in this revision; maintenance state is recorded conservatively from the slower release history.
