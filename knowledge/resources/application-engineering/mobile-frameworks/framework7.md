---
schema_version: "2.0.0"
id: "tech:framework7"
record_revision: 1
kind: "library"
name: "Framework7"
aliases: []
summary: "Mobile app framework for building iOS and Android interfaces with HTML, CSS, and JavaScript, using native-looking components and hybrid app tooling."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["javascript", "mobile", "frontend", "components", "open-source", "cross-platform"]
maintainer: {name: "Framework7 contributors", type: "community", url: "https://framework7.io"}
external_ids: {npm_package: "framework7", purl: "pkg:npm/framework7", github_repo: "framework7io/framework7"}
links: {official_site: "https://framework7.io", documentation: "https://framework7.io/docs/", repository: "https://github.com/framework7io/framework7", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source mobile UI framework."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["ios", "android", "browser"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Framework7 React, Vue, and Svelte wrappers are separate packages; pin core and wrapper versions together."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "9.4.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2014-12-10'
    - major: '1'
      status: eol
      released_at: '2015-02-11'
      snapshot_path: "knowledge/versions/tech-framework7/1.md"
      migration_url: "https://registry.npmjs.org/framework7"
    - major: '2'
      status: eol
      released_at: '2017-12-03'
      snapshot_path: "knowledge/versions/tech-framework7/2.md"
      migration_url: "https://registry.npmjs.org/framework7"
    - major: '3'
      status: eol
      released_at: '2018-07-05'
      snapshot_path: "knowledge/versions/tech-framework7/3.md"
      migration_url: "https://registry.npmjs.org/framework7"
    - major: '4'
      status: eol
      released_at: '2019-02-07'
      snapshot_path: "knowledge/versions/tech-framework7/4.md"
      migration_url: "https://registry.npmjs.org/framework7"
    - major: '5'
      status: eol
      released_at: '2019-10-07'
      snapshot_path: "knowledge/versions/tech-framework7/5.md"
      migration_url: "https://registry.npmjs.org/framework7"
    - major: '6'
      status: eol
      released_at: '2020-12-31'
      snapshot_path: "knowledge/versions/tech-framework7/6.md"
      migration_url: "https://registry.npmjs.org/framework7"
    - major: '7'
      status: eol
      released_at: '2022-04-15'
      snapshot_path: "knowledge/versions/tech-framework7/7.md"
      migration_url: "https://registry.npmjs.org/framework7"
    - major: '8'
      status: unknown
      released_at: '2023-04-03'
    - major: '9'
      status: current
      released_at: '2025-11-25'
fit:
  use_when:
    - {statement: "You build a hybrid iOS/Android WebView app and want native-looking Framework7 components from HTML, CSS, and JavaScript.", evidence_ids: ["ev-002"]}
    - {statement: "Your mobile UI needs Framework7 views, routing, and components packaged through Cordova or Capacitor.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need truly native widgets and performance; React Native or Flutter fits better.", evidence_ids: ["ev-002"]}
    - {statement: "Your app is desktop-first rather than a mobile WebView interface.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Framework7 gives native-looking mobile UI quickly in the WebView, traded against WebView performance limits.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:ionic-framework", relation: "alternative_to", status: "conditional", conditions: "Ionic targets hybrid apps with Angular, React, or Vue; Framework7 provides its own mobile component set.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:flutter", relation: "alternative_to", status: "conditional", conditions: "Flutter renders its own UI from Dart; Framework7 builds mobile interfaces in a WebView from web technologies.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:capacitor", relation: "works_with", status: "conditional", conditions: "Framework7 apps are commonly packaged for devices with Capacitor or Cordova.", evidence_ids: ["ev-002"]}
  - target_id: tech:path-to-regexp
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Framework7 runs in a mobile WebView: sanitize user HTML, restrict remote content origins, and patch framework7 via npm audit."
evidence:
  - {id: "ev-001", claim: "The framework7io/framework7 repository distributes Framework7 under the MIT License.", source_url: "https://github.com/framework7io/framework7", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Framework7 documentation covers building iOS and Android apps with HTML, CSS, and JavaScript components.", source_url: "https://framework7.io/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms framework7 latest stable version 9.4.0 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/framework7","source_tier":"tier2_registry_advisory","version_scope":"9.4.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:framework7: versions.tracked_majors (source: https://registry.npmjs.org/framework7).'
    source_url: https://registry.npmjs.org/framework7
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:path-to-regexp for tech:framework7: npm registry dependencies of framework7@9.4.0: ^6.3.0 (source: https://registry.npmjs.org/framework7).'
    source_url: https://registry.npmjs.org/framework7
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/framework7). npm time: major 0 last published 2014-12-10; major 2 first published 2017-08-21; zero publishes since || npm time: major 1 last publ…'
    source_url: https://registry.npmjs.org/framework7
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable framework7 version was not pinned in this revision; check official Framework7 releases."
  - "Exact wrapper package versions for React, Vue, or Svelte were not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "framework7"
  install_command: "npm install framework7"
  module_formats: ["esm"]
  runtime_requirements: "Browser or WebView mobile app; package with Cordova or Capacitor for store builds"
  typescript_types: null
---
# Framework7

## Overview
Framework7 builds iOS and Android app interfaces for the web platform.
Interfaces look native while using HTML, CSS, and JavaScript.
Views, pages, and routes structure mobile navigation.
Components cover lists, toolbars, modals, and form controls.
Hybrid packaging runs the app in a device WebView.
Framework-specific wrappers target React, Vue, and Svelte.

For evaluation, compare Framework7 against the fit, licence, and platform conditions recorded in the frontmatter.
Recorded platforms are ["ios", "android", "browser"], with languages ["JavaScript", "TypeScript"].
The decision usually turns on fit and operating cost rather than feature lists alone.

## When to use
- Hybrid mobile apps built primarily with web technologies.
- Prototypes needing native-looking iOS and Android screens fast.
- Teams packaging web apps with Cordova or Capacitor.
- Mobile UIs using Framework7 views and page routing.
- See the fit evidence IDs in the frontmatter for the documented basis.

- Recorded licence position: spdx: "MIT" (see the licence evidence in the frontmatter).
- Platform fit: ["ios", "android", "browser"] environments matching the languages listed above.

## When to avoid
- Apps needing native widgets or maximum frame performance.
- Desktop-first products with no mobile WebView target.
- Teams standardized on Flutter or React Native codebases.
- Offline-first apps whose storage needs exceed WebView norms.

- Environments outside the recorded platforms need a different record or companion tooling.
- Teams that cannot accept the unknowns listed at the end of this record should verify them first.

## Installation and setup
Install Framework7 from npm:

```bash
npm install framework7
```

Pin the exact version you deploy and record it with your lockfile or deployment manifest.
Verify downloads or packages come from the official source linked in the frontmatter.
Test the pinned build in staging before promoting it to production.
- Record the installation source and version in your project documentation.
- Keep a clean-environment reinstall in your release checklist.

## Configuration and usage
Start from the basic Framework7 app layout:

```html
<div id="app">
  <div class="view view-main">
    <div class="page" data-name="home">
      <div class="navbar"><div class="navbar-inner">
        <div class="title">Home</div>
      </div></div>
      <div class="page-content">
        <p>Framework7 is running.</p>
      </div>
    </div>
  </div>
</div>
```
Initialize Framework7 in JavaScript per the pinned major docs.
Package the built app with Cordova or Capacitor for devices.

- Keep secrets and credentials out of examples copied into production configuration.
- Re-test the pinned version after framework or runtime upgrades.
- Document the local setup so a second operator can reproduce the build.
Keep this example aligned with the pinned major documented in Version notes.

## Limitations and trade-offs
- WebView rendering limits animation and list performance.
- Wrapper packages version separately from the core.
- Native platform behaviour still needs device testing.
- Hybrid store packaging adds its own release pipeline.

- Exact latest stable framework7 version was not pinned in this revision; check official Framework7 releases.
- Exact wrapper package versions for React, Vue, or Svelte were not pinned in this revision.

## Security and trust
- Framework7 code and content run inside a mobile WebView.
- Sanitize user HTML and restrict remote script origins.
- Keep secrets out of the packaged web bundle.
- Patch framework7 via npm audit and pin versions.

- Review the evidence links in the frontmatter before trusting licence or pricing claims.
- Re-check upstream advisories for the pinned version before each release.
- Treat the unknowns below as open checks, not as confirmed negatives.

## Version notes
- Core and framework wrappers publish on separate trains.
- Pin `framework7` together with any wrapper package.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
- Test WebView behaviour per OS release after upgrades.

- Review this record before the 180-day verification interval elapses.
- Major migrations should be rehearsed on a copy of real configuration first.
- Exact latest-stable versions are intentionally not invented where unverified.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Framework7 is MIT-licensed in framework7io/framework7. | https://github.com/framework7io/framework7 | 2026-12-11 |
| `ev-002` | Framework7 builds iOS/Android apps from HTML, CSS, and JavaScript. | https://framework7.io/docs/ | 2026-12-11 |

**Unknowns:** Exact latest stable framework7 version was not pinned in this revision; check official Framework7 releases.
Exact wrapper package versions for React, Vue, or Svelte were not pinned in this revision.
