---
schema_version: "2.0.0"
id: "tech:kaboom"
record_revision: 2
kind: "library"
name: "Kaboom"
aliases: ["Kaboom.js", "kaboom"]
summary: "JavaScript game programming library for making 2D games fast with sprites, physics, scenes, and effects in simple expressive code."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source", "javascript", "frontend"]
maintainer: {name: "Kaboom contributors", type: "community", url: "https://kaboomjs.com"}
external_ids: {npm_package: "kaboom", purl: "pkg:npm/kaboom", github_repo: "replit/kaboom"}
links: {official_site: "https://kaboomjs.com", documentation: "https://kaboomjs.com/doc/setup", repository: "https://github.com/replit/kaboom", changelog: null, pricing: null, security_advisories: null}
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
  state: "maintenance"
  replaced_by: null
  note: "The official Kaboom site states Kaboom.js is no longer maintained; treat this record as maintenance-stage and prefer maintained 2D engines for new games."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3000.1.17"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2021-05-11'
    - major: '2000'
      status: eol
      released_at: '2021-10-20'
    - major: '2001'
      status: eol
      released_at: '2022-01-23'
    - major: '3000'
      status: current
      released_at: '2023-05-25'
fit:
  use_when:
    - {statement: "You maintain an existing Kaboom game/jam prototype and need its kaboom() API, scenes, and components preserved.", evidence_ids: ["ev-002"]}
    - {statement: "You prototype tiny 2D browser games and explicitly accept unmaintained status.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting a new long-lived game; the official site says Kaboom.js is no longer maintained, so pick a maintained engine.", evidence_ids: ["ev-002"]}
    - {statement: "You need 3D, large-team tooling, or guaranteed security fixes on a release train.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Kaboom's expressive API makes tiny games fast, but official no-longer-maintained status makes it a poor default for new projects.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:pixijs", relation: "alternative_to", status: "conditional", conditions: "PixiJS is an actively developed renderer; Kaboom added game layers on canvas but is no longer maintained.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:typescript", relation: "works_with", status: "conditional", conditions: "Kaboom code is JavaScript-first; TypeScript users wrap or type the kaboom() API themselves.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:phaser", relation: "alternative_to", status: "conditional", conditions: "Both are HTML5 game frameworks; Phaser is actively maintained while Kaboom is no longer maintained upstream.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["browser_dom_access"]
  trust_notes: "Kaboom runs in the browser: the official site says it is no longer maintained, so pin the version, treat assets as untrusted, and plan migration."
evidence:
  - {id: "ev-001", claim: "Kaboom is distributed under the MIT License in the replit/kaboom repository on GitHub.", source_url: "https://github.com/replit/kaboom/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Kaboom site presents Kaboom.js as a JavaScript game programming library and states it is no longer maintained.", source_url: "https://kaboomjs.com", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official replit/kaboom package.json at HEAD records kaboom version 3000.1.17.","source_url":"https://github.com/replit/kaboom/blob/HEAD/package.json","source_tier":"tier1_official_primary","version_scope":"3000.1.17","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official replit/kaboom releases page publishes the release history used for tracked majors.'
    source_url: https://github.com/replit/kaboom/releases
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Official Kaboom documentation covers setting up a Kaboom project.'
    source_url: https://kaboomjs.com/doc/setup
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Kaboom releases."
  - "Any successor maintenance fork's status was not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "kaboom"
  install_command: "npm install kaboom"
  module_formats: ["esm"]
  typescript_types: "definitely_typed"
---

# Kaboom

## Overview
Kaboom is a JavaScript game programming library that helps you make 2D games fast and fun with a small expressive API for sprites, physics, scenes, particles, and effects. The official site states Kaboom.js is no longer maintained, so this record treats it honestly as maintenance-stage.

## When to use
- Maintenance of existing Kaboom games and documented jam prototypes.
- Short-lived learning projects that explicitly accept unmaintained status.

## When to avoid
- New long-lived games: choose a maintained engine such as Phaser, Excalibur, or PixiJS-based stacks.
- Products requiring security patching guarantees.

## Installation and setup
Install Kaboom from npm (pin the version; the library is no longer maintained):
```bash
npm install kaboom
```

## Configuration and usage
A minimal Kaboom scene:
```javascript
import kaboom from "kaboom";

const k = kaboom();
k.scene("hello", () => {
  k.add([k.text("Hello Kaboom"), k.pos(120, 40)]);
  k.onKeyPress("space", () => k.go("hello"));
});
k.go("hello");
```

## Limitations and trade-offs
- No longer maintained per the official site: no guaranteed fixes or releases.
- Small API surface suits tiny games, not large productions.
- plan migration to a maintained engine for anything shipping long-term.

## Security and trust
- Kaboom runs in the browser: the official site says it is no longer maintained, so pin the version, treat assets as untrusted, and plan migration.
- Pin kaboom exactly and audit assets/scripts loaded into the page; do not expect upstream security releases.
- License claims are evidenced by ev-001; the no-longer-maintained statement is evidenced by ev-002 (official site).

## Version notes
- Pin an exact Kaboom version in the lockfile; upgrade expectations should assume a maintained fork or migration.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Kaboom is distributed under the MIT License in the replit/kaboom repository on GitHub. | https://github.com/replit/kaboom/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Kaboom site presents Kaboom.js as a JavaScript game programming library and states it is no longer maintained. | https://kaboomjs.com | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Kaboom releases. Any successor maintenance fork's status was not pinned in this revision.
