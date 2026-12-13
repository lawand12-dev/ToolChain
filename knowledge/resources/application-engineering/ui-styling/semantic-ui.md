---
schema_version: "2.0.0"
id: "tech:semantic-ui"
record_revision: 1
kind: "library"
name: "Semantic UI"
aliases: ["Semantic UI CSS/JS"]
summary: "jQuery-based UI component framework using expressive class-name syntax to define buttons, menus, forms, modals, and other interface elements."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["open-source", "javascript", "css", "frontend", "components"]
maintainer: {name: "Semantic Org", type: "community", url: "https://semantic-ui.com"}
external_ids: {npm_package: "semantic-ui", purl: "pkg:npm/semantic-ui", github_repo: "Semantic-Org/Semantic-UI"}
links: {official_site: "https://semantic-ui.com", documentation: "https://semantic-ui.com/introduction/getting-started.html", repository: "https://github.com/Semantic-Org/Semantic-UI", changelog: null, pricing: null, security_advisories: null}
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
  note: "Upstream Semantic UI development is slow and the community Fomantic-UI fork continues active development."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.5.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2014-06-25"
    - major: '1'
      status: unknown
      released_at: "2014-11-28"
    - major: '2'
      status: current
      released_at: "2015-07-01"
fit:
  use_when:
    - {statement: "You maintain an existing Semantic UI application whose markup and jQuery behaviours must stay intact.", evidence_ids: ["ev-002"]}
    - {statement: "You like Semantic UI's human-readable class syntax for menus, forms, modals, and dropdowns in server-rendered pages.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting a new project and should evaluate the actively developed Fomantic-UI fork or a modern component library.", evidence_ids: ["ev-002"]}
    - {statement: "Your stack is React-first with typed components and you do not want jQuery-driven behaviours.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Semantic UI's expressive markup is quick to read, but upstream maintenance status pushes new work toward Fomantic-UI.", evidence_ids: ["ev-002"]}
    - {statement: "jQuery behaviours and a large CSS/JS surface age poorly beside framework component libraries.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:bootstrap", relation: "alternative_to", status: "conditional", conditions: "Bootstrap is the actively developed CSS/JS alternative; Semantic UI offers distinct class-name syntax and behaviours.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:mui", relation: "alternative_to", status: "conditional", conditions: "Semantic UI is framework-agnostic jQuery UI; MUI is a React component library implementing Material Design.", evidence_ids: ["ev-002"]}
  - target_id: tech:mkdirp
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Semantic UI behaviours manipulate the DOM with jQuery; keep semantic-ui and jQuery patched and sanitise dynamic content."
evidence:
  - {id: "ev-001", claim: "Semantic UI is distributed under the MIT License in the Semantic-Org/Semantic-UI repository on GitHub.", source_url: "https://github.com/Semantic-Org/Semantic-UI/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Semantic UI documentation describes installation and components such as menus, forms, modals, and dropdowns.", source_url: "https://semantic-ui.com/introduction/getting-started.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms semantic-ui latest stable version 2.5.0 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/semantic-ui","source_tier":"tier2_registry_advisory","version_scope":"2.5.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:semantic-ui: versions.tracked_majors (source: https://registry.npmjs.org/semantic-ui).'
    source_url: https://registry.npmjs.org/semantic-ui
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:mkdirp for tech:semantic-ui: npm registry dependencies of semantic-ui@2.5.0: ^1.0.4 (source: https://registry.npmjs.org/semantic-ui).'
    source_url: https://registry.npmjs.org/semantic-ui
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Semantic UI releases."
  - "The Fomantic-UI community fork continues Semantic UI development; whether changes merge back upstream was not pinned here."
spec:
  package_ecosystem: "npm"
  package_name: "semantic-ui"
  install_command: "npm install semantic-ui"
  module_formats: ["esm", "cjs"]
---

# Semantic UI

## Overview
Semantic UI is a jQuery-based UI component framework. Its class-name syntax describes interface elements in plain language — `ui button`, `ui dropdown`, `ui modal` — and its JavaScript behaviours initialise those elements on server-rendered pages.

## When to use
- Maintaining existing Semantic UI applications whose markup and behaviours are already in production.
- Server-rendered pages where readable class syntax and bundled behaviours speed up UI assembly.

## When to avoid
- New projects, where the Fomantic-UI fork or a modern component library is the safer starting point.
- React or Vue applications that want typed components instead of jQuery initialisation.

## Installation and setup
```bash
npm install semantic-ui
```

## Configuration and usage
Mark up an element with Semantic UI classes and initialise it:

```html
<button class="ui primary button">Save</button>
<div class="ui dropdown">
  <div class="text">File</div>
  <div class="menu"><div class="item">Open</div></div>
</div>
<script>$('.ui.dropdown').dropdown();</script>
```

## Limitations and trade-offs
- Upstream development is slow; the Fomantic-UI fork carries active development separately.
- jQuery behaviours require manual initialisation and cleanup on dynamic pages.
- The full CSS/JS surface is heavy for applications needing only a few components.

## Security and trust
- Keep semantic-ui and jQuery patched; DOM behaviours amplify XSS if untrusted HTML is injected.
- Escape or sanitise user content before placing it inside Semantic UI elements.
- License claims are evidenced by ev-001 and product claims by ev-002.

## Version notes
- Semantic UI 2.x is the long-lived line; new development largely happens in the Fomantic-UI fork.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Semantic UI is distributed under the MIT License in the Semantic-Org/Semantic-UI repository on GitHub. | https://github.com/Semantic-Org/Semantic-UI/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Semantic UI documentation describes installation and components such as menus, forms, modals, and dropdowns. | https://semantic-ui.com/introduction/getting-started.html | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Semantic UI releases. The Fomantic-UI community fork continues Semantic UI development; whether changes merge back upstream was not pinned here.
