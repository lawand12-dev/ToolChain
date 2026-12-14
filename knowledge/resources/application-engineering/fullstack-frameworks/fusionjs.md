---
schema_version: "2.0.0"
id: "tech:fusionjs"
record_revision: 1
kind: "framework"
name: "FusionJS"
aliases: []
summary: "Plugin-based full-stack JavaScript framework from Uber for building server-rendered React applications with a modular plugin architecture and unified client-server rendering."
primary_category: "application-engineering"
subcategory: "fullstack-frameworks"
tags: ["open-source", "javascript", "typescript", "frontend", "fullstack", "ssr", "http-framework"]
maintainer: {name: "FusionJS contributors", type: "community", url: "https://fusionjs.com"}
external_ids: {github_repo: "fusionjs/fusionjs"}
links: {official_site: "https://fusionjs.com", documentation: "https://fusionjs.com/docs", repository: "https://github.com/fusionjs/fusionjs", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source framework from Uber."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "browser"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "FusionJS is in maintenance: fusion-core was archived in 2019 and migrated into fusionjs/fusionjs, and upstream activity is low; treat new adoption cautiously."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: null
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2017-11-04'
    - major: '1'
      status: unknown
      released_at: '2018-02-09'
    - major: '2'
      status: current
      released_at: '2019-03-06'
fit:
  use_when:
    - {statement: "You maintain an existing FusionJS plugin-based React app and need its SSR and plugin lifecycle model.", evidence_ids: ["ev-002"]}
    - {statement: "Your team wants a modular plugin architecture for a server-rendered React application.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting greenfield development; mainstream full-stack React frameworks have larger ecosystems.", evidence_ids: ["ev-002"]}
    - {statement: "You need frequent framework releases; FusionJS upstream cadence is slow and in maintenance.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "FusionJS offers a clean plugin model and unified rendering, traded against a small ecosystem and maintenance-mode upstream.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:nextjs", relation: "alternative_to", status: "conditional", conditions: "Next.js is the mainstream full-stack React framework; FusionJS is the plugin-based alternative now in maintenance.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:react", relation: "works_with", status: "conditional", conditions: "FusionJS applications render React components on server and client.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["network_listen"]
  trust_notes: "FusionJS apps are Node server code: keep secrets in environment config, pin plugin versions, and treat plugins as trusted local code."
evidence:
  - {id: "ev-001", claim: "FusionJS is distributed under the MIT License in the fusionjs/fusionjs repository.", source_url: "https://github.com/fusionjs/fusionjs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official FusionJS site describes a modular, plugin-based React framework with server rendering.", source_url: "https://fusionjs.com", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:fusionjs: versions.tracked_majors (source: https://github.com/fusionjs/fusionjs/releases).'
    source_url: https://github.com/fusionjs/fusionjs/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/fusionjs/fusionjs/releases?per_page=100&page=1). github releases fusionjs/fusionjs: major 0 last tag v0.4.3 published 2018-02-04; major 2 first…'
    source_url: https://api.github.com/repos/fusionjs/fusionjs/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable FusionJS version was not verified in this revision; check official FusionJS releases."
  - "Exact current create-fusion-app scaffolding command was not pinned; follow the current FusionJS getting-started guide."
spec:
  domain: "fullstack_framework"
  primary_languages: ["TypeScript", "JavaScript"]
  rendering_or_execution_model: "Plugin-based React application rendered on the server and hydrated on the client, served by a Node/Koa-based server"
  install_command: "npm install fusion-core"
  routing_model: "plugin_registered_routes"
  deployment_targets: ["linux", "macos", "windows", "cloud"]
  built_in_capabilities: ["plugin_system", "ssr", "react_rendering", "dependency_injection"]
  starter_cli: "npx create-fusion-app my-app"
---
# FusionJS
## Overview
FusionJS is a modular full-stack framework from Uber for React applications.
Applications are composed from plugins registered with a dependency-injection container.
The framework renders React on the server and hydrates it on the client.
Plugins can provide services, middleware, routes, and rendering behaviour.
It targets large internal apps that want explicit plugin composition.
## When to use
- You maintain an existing FusionJS plugin-based React app and need its SSR and plugin lifecycle model.
- Your team wants a modular plugin architecture for a server-rendered React application.
- See the fit evidence IDs in the frontmatter for the documented basis.
## When to avoid
- You are starting greenfield development; mainstream full-stack React frameworks have larger ecosystems.
- You need frequent framework releases; FusionJS upstream cadence is slow and in maintenance.
## Installation and setup
Install the FusionJS core package:
```bash
npm install fusion-core
```
## Configuration and usage
Register a small plugin that provides a service to the app:
```typescript
import {createPlugin} from 'fusion-core';
export default createPlugin({
  provides() {
    return {greeting: 'hello from FusionJS'};
  },
});
```
Plugins receive dependencies from earlier plugins through the container.
## Limitations and trade-offs
- Upstream is in maintenance; the old fusion-core repository was archived in 2019.
- The plugin ecosystem is far smaller than mainstream React frameworks.
- Plugin ordering and dependency wiring need team conventions.
- Check the current FusionJS guide before scaffolding; tooling names have moved before.
## Security and trust
- FusionJS apps are Node server code: keep secrets in environment config, pin plugin versions, and treat plugins as trusted local code.
- License and pricing claims are evidenced by ev-001; product claims by ev-002.
## Version notes
- FusionJS is in maintenance; pin fusion-core and plugin versions together.
- Test SSR hydration after any Node or React major upgrade.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | FusionJS is distributed under the MIT License in the fusionjs/fusionjs repository. | https://github.com/fusionjs/fusionjs | 2026-12-11 |
| `ev-002` | The official FusionJS site describes a modular, plugin-based React framework with server rendering. | https://fusionjs.com | 2026-12-11 |
**Unknowns:** Exact latest stable FusionJS version was not verified in this revision; check official FusionJS releases. Exact current create-fusion-app scaffolding command was not pinned; follow the current FusionJS getting-started guide.
