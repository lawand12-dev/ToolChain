---
schema_version: "2.0.0"
id: "tech:polymer"
record_revision: 2
kind: "library"
name: "Polymer"
aliases: []
summary: "Google-originated JavaScript library for building web components with custom elements, property systems, and data binding, now superseded in practice by Lit and modern web standards."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source", "javascript", "frontend", "components"]
maintainer: {name: "Polymer contributors", type: "community", url: "https://www.polymer-project.org"}
external_ids: {npm_package: "@polymer/polymer", purl: "pkg:npm/%40polymer/polymer", github_repo: "Polymer/polymer"}
links: {official_site: "https://www.polymer-project.org", documentation: "https://www.polymer-project.org/3.0/docs/devguide/custom-elements", repository: "https://github.com/Polymer/polymer", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause open-source library from the Polymer project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser"]
languages: ["JavaScript"]
software_status:
  state: "archived"
  replaced_by: null
  note: "Polymer is archived/superseded: Google moved web-component guidance to Lit, and new projects should not start on Polymer 3."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.5.2"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2016-02-02"
    - major: '2'
      status: unknown
      released_at: "2017-05-15"
    - major: '3'
      status: current
      released_at: "2018-05-09"
fit:
  use_when:
    - {statement: "You maintain an existing Polymer 3 application built on custom elements.", evidence_ids: ["ev-002"]}
    - {statement: "You are migrating a legacy Polymer codebase and need its element model documented.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting a new web-component project; use Lit on standard custom elements.", evidence_ids: ["ev-002"]}
    - {statement: "You need active upstream fixes; Polymer is archived and superseded.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Polymer pioneered productive custom elements, traded against an archived upstream superseded by Lit.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:lit", relation: "alternative_to", status: "conditional", conditions: "Lit is the maintained successor library for web components from the Polymer team lineage.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:typescript", relation: "works_with", status: "conditional", conditions: "Polymer 3 codebases may use TypeScript or plain JavaScript modules.", evidence_ids: ["ev-002"]}
  - target_id: "tech:vue"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Vue can render and bind custom elements produced by Polymer because both use browser Web Components APIs."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["browser_dom_access"]
  trust_notes: "Polymer runs in the browser: sanitize data bound into templates, load elements only from trusted origins, and plan migration off the archived library."
evidence:
  - {id: "ev-001", claim: "The Polymer/polymer repository distributes Polymer under the BSD-3-Clause License.", source_url: "https://github.com/Polymer/polymer", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Polymer documentation covers Polymer 3 custom elements, properties, and data binding.", source_url: "https://www.polymer-project.org/3.0/docs/devguide/custom-elements", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official Polymer/polymer release v3.5.2 confirms latest stable version 3.5.2 published 2024-10-07.", source_url: https://github.com/Polymer/polymer/releases/tag/v3.5.2, source_tier: "tier1_official_primary", version_scope: "3.5.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official Polymer/polymer releases publish the 3.x release history."
    source_url: https://github.com/Polymer/polymer/releases
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Vue documentation describes consuming and interoperating with custom elements produced by Web Components libraries."
    source_url: https://vuejs.org/guide/extras/web-components.html
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-15"
unknowns:
  - "Exact final Polymer 3 patch versions were not pinned; check the Polymer releases before maintaining legacy apps."
spec:
  package_ecosystem: "npm"
  package_name: "@polymer/polymer"
  install_command: "npm install @polymer/polymer"
  module_formats: ["esm"]
  runtime_requirements: "Evergreen browser with ES modules and custom-elements support"
  typescript_types: null
  zero_dependencies: false
---
# Polymer
## Overview
Polymer is a JavaScript library for web components.
It builds on standard custom elements and shadow DOM.
PolymerElement adds properties, observers, and data binding.
Polymer 3 uses ES modules instead of HTML imports.
The project is archived and superseded by Lit.
## When to use
- You maintain an existing Polymer 3 application built on custom elements.
- You are migrating a legacy Polymer codebase and need its element model documented.
- See the fit evidence IDs in the frontmatter for the documented basis.
## When to avoid
- You are starting a new web-component project; use Lit on standard custom elements.
- You need active upstream fixes; Polymer is archived and superseded.
## Installation and setup
Install Polymer 3 from npm for legacy maintenance:
```bash
npm install @polymer/polymer
```
## Configuration and usage
Define a Polymer element with a bound property:
```javascript
import {PolymerElement, html} from '@polymer/polymer';
class Greeter extends PolymerElement {
  static get properties() { return {name: {type: String, value: 'world'}}; }
  render() { return html`<span>Hello [[name]]</span>`; }
}
customElements.define('my-greeter', Greeter);
```
Use `<my-greeter name="team"></my-greeter>` in pages that still run Polymer.
## Limitations and trade-offs
- Archived upstream; no new features or security fixes are expected.
- New projects should adopt Lit and standard elements instead.
- HTML Imports era code needs migration to Polymer 3 modules.
- Browser support assumes modern custom-elements implementations.
## Security and trust
- Polymer runs in the browser: sanitize data bound into templates, load elements only from trusted origins, and plan migration off the archived library.
- License and pricing claims are evidenced by ev-001; product claims by ev-002.
## Version notes
- Polymer is archived at the 3.x line; pin @polymer/polymer exactly.
- Plan migration to Lit rather than compounding Polymer majors.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The Polymer/polymer repository distributes Polymer under the BSD-3-Clause License. | https://github.com/Polymer/polymer | 2026-12-11 |
| `ev-002` | Official Polymer documentation covers Polymer 3 custom elements, properties, and data binding. | https://www.polymer-project.org/3.0/docs/devguide/custom-elements | 2026-12-11 |
**Unknowns:** Exact final Polymer 3 patch versions were not pinned; check the Polymer releases before maintaining legacy apps.
