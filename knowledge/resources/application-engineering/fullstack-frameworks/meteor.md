---
schema_version: 2.0.0
id: tech:meteor
record_revision: 3
kind: framework
name: Meteor
aliases:
  - Meteor JS
  - Meteor.js
summary: Full-stack JavaScript framework with isomorphic code, reactive data over DDP/WebSockets, and integrated build tooling for real-time web apps.
primary_category: application-engineering
subcategory: fullstack-frameworks
tags:
  - open-source
  - javascript
  - typescript
  - fullstack
  - messaging
  - ssr
maintainer:
  name: Meteor Software
  type: company
  url: https://www.meteor.com
external_ids:
  github_repo: meteor/meteor
links:
  official_site: https://www.meteor.com
  documentation: https://docs.meteor.com/
  repository: https://github.com/meteor/meteor
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed open-source framework; Galaxy hosting is commercial.
  status: verified
  evidence_ids:
    - ev-001
platforms:
  - linux
  - macos
  - windows
languages:
  - JavaScript
  - TypeScript
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: 3.6.3
  lts: null
  tracked_majors:
    - major: '3'
      status: current
      released_at: null
fit:
  use_when:
    - statement: You build real-time JavaScript apps and want reactive data synchronization between client and server.
      evidence_ids:
        - ev-002
    - statement: You value one isomorphic codebase, integrated bundling, and accounts/packages in a single framework.
      evidence_ids:
        - ev-002
  avoid_when:
    - statement: You need fine-grained control over transport/HTTP APIs or a React-first RSC architecture.
      evidence_ids:
        - ev-002
    - statement: Your team prefers composing separate frontend/backend frameworks over an integrated stack.
      evidence_ids:
        - ev-002
  tradeoffs:
    - statement: Meteor reactivity accelerates realtime apps, but its integrated stack and DDP model are a distinct paradigm.
      evidence_ids:
        - ev-002
relationships:
  - target_id: tech:nextjs
    relation: alternative_to
    status: conditional
    conditions: Next.js is a React framework with RSC/SSR; Meteor is an integrated realtime full-stack framework.
    evidence_ids:
      - ev-002
  - target_id: tech:react
    relation: works_with
    status: conditional
    conditions: Meteor applications commonly use React views on its reactive data layer.
    evidence_ids:
      - ev-002
  - target_id: tech:nuxt
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Both are full-stack JavaScript frameworks for web applications, with Meteor providing integrated reactivity and Nuxt providing a Vue-based full-stack framework.
    status: conditional
    evidence_ids:
      - ev-002
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required: []
  trust_notes: 'Meteor methods/publications are the trust boundary: validate arguments server-side and never trust client stubs.'
evidence:
  - id: ev-001
    claim: Meteor is distributed under the MIT License in the meteor/meteor repository on GitHub.
    source_url: https://github.com/meteor/meteor/blob/HEAD/LICENSE
    source_tier: tier1_official_primary
    version_scope: all
    observed_at: '2026-12-11'
  - id: ev-002
    claim: Official Meteor documentation covers the framework overview, reactivity, accounts, and app structure.
    source_url: https://docs.meteor.com/about/what-is-meteor.html
    source_tier: tier1_official_primary
    version_scope: current
    observed_at: '2026-12-11'
  - id: ev-003
    claim: Latest stable version 3.6.3 confirmed via npm registry dist-tag latest for meteor = 3.6.3 (GitHub release/METEOR@3.6.3 agrees). (accessed 2026-12-12).
    source_url: https://registry.npmjs.org/meteor/latest
    source_tier: tier2_registry_advisory
    version_scope: 3.6.3
    observed_at: '2026-12-12'
unknowns:
  - Exact latest stable patch version was not verified in this revision; check the official Meteor releases.
  - Current Galaxy hosting pricing was not verified in this revision.
spec:
  domain: fullstack_realtime_web
  primary_languages:
    - JavaScript
    - TypeScript
  rendering_or_execution_model: Node.js server with reactive DDP data synchronization and isomorphic bundles
  install_command: meteor create my-app
  routing_model: client_router_plus_server_methods_publications
  deployment_targets:
    - nodejs
    - galaxy
    - docker
  built_in_capabilities:
    - reactive_data
    - accounts
    - build_tooling
    - mobile_packaging
  starter_cli: meteor create
---

# Meteor

## Overview
Meteor is a full-stack JavaScript framework for real-time applications. Code is largely isomorphic, data syncs reactively over DDP/WebSockets, and the tooling integrates bundling, packages, accounts, and mobile packaging.

## When to use
- Real-time JavaScript apps needing live data synchronization.
- Teams wanting an integrated client+server framework and tooling.

## When to avoid
- React RSC architectures requiring server-component streaming.
- Apps needing explicit REST/HTTP-first API design.

## Installation and setup
Install Meteor, then create an app:

```bash
curl https://install.meteor.com/ | sh
meteor create my-app
cd my-app
meteor run
```

## Configuration and usage
A server method boundary (validate on the server):

```javascript
import { Meteor } from "meteor/meteor";

Meteor.methods({
  "links.insert"(url) {
    if (!/^https:/.test(url)) throw new Meteor.Error("bad-url");
    return url;
  },
});
```

## Limitations and trade-offs
- Meteor reactivity accelerates realtime apps, but its integrated stack and DDP model are a distinct paradigm.
- Integrated-stack lock-in is stronger than composable frameworks.
- DDP-centric design maps poorly to public REST APIs.

## Security and trust
- Meteor methods/publications are the trust boundary: validate arguments server-side and never trust client stubs.
- Server methods/publications must authorize and validate every argument; stubs are untrusted.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Meteor majors can require migration work on the bundled build tooling.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Meteor is distributed under the MIT License in the meteor/meteor repository on GitHub. | https://github.com/meteor/meteor/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Meteor documentation covers the framework overview, reactivity, accounts, and app structure. | https://docs.meteor.com/about/what-is-meteor.html | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Meteor releases. Current Galaxy hosting pricing was not verified in this revision.
