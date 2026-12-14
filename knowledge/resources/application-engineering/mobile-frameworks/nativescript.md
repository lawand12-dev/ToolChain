---
schema_version: "2.0.0"
id: "tech:nativescript"
record_revision: 1
kind: "framework"
name: "NativeScript"
aliases: ["NativeScript Core"]
summary: "Open-source framework for building native iOS and Android apps from TypeScript/JavaScript with direct access to platform APIs and UI widgets."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["open-source", "typescript", "javascript", "mobile", "cross-platform", "components"]
maintainer: {name: "NativeScript contributors", type: "community", url: "https://nativescript.org"}
external_ids: {npm_package: "nativescript", purl: "pkg:npm/nativescript", github_repo: "NativeScript/NativeScript"}
links: {official_site: "https://nativescript.org", documentation: "https://docs.nativescript.org/", repository: "https://github.com/NativeScript/NativeScript", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["ios", "android"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "9.1.2"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2015-04-28'
    - major: '1'
      status: eol
      released_at: '2015-04-29'
      snapshot_path: "knowledge/versions/tech-nativescript/1.md"
      migration_url: "https://registry.npmjs.org/nativescript"
    - major: '2'
      status: eol
      released_at: '2016-04-27'
      snapshot_path: "knowledge/versions/tech-nativescript/2.md"
      migration_url: "https://registry.npmjs.org/nativescript"
    - major: '3'
      status: eol
      released_at: '2017-05-22'
      snapshot_path: "knowledge/versions/tech-nativescript/3.md"
      migration_url: "https://registry.npmjs.org/nativescript"
    - major: '4'
      status: eol
      released_at: '2018-04-12'
      snapshot_path: "knowledge/versions/tech-nativescript/4.md"
      migration_url: "https://registry.npmjs.org/nativescript"
    - major: '6'
      status: current
      released_at: '2019-07-17'
    - major: '7'
      status: unknown
      released_at: '2020-09-03'
fit:
  use_when:
    - {statement: "You want truly native iOS/Android controls and direct platform API access from one TypeScript codebase.", evidence_ids: ["ev-002"]}
    - {statement: "Your team prefers native widgets over WebView wrappers for mobile apps.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You standardize on Flutter/React Native and their ecosystems and hiring pools.", evidence_ids: ["ev-002"]}
    - {statement: "You need the deepest native gesture/animation fidelity that only per-platform native code gives.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "NativeScript gives native UI/APIs without a rewrite, but its ecosystem is smaller than React Native/Flutter.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react-native", relation: "alternative_to", status: "conditional", conditions: "React Native renders native views from a React runtime; NativeScript exposes native APIs more directly.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:capacitor", relation: "alternative_to", status: "conditional", conditions: "Capacitor wraps web apps in a WebView; NativeScript uses native platform UI.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:typescript", relation: "works_with", status: "verified", conditions: "NativeScript apps are commonly written in TypeScript.", evidence_ids: ["ev-002"]}
  - target_id: tech:axios
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:chokidar
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:lodash
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:log4js
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:marked
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:minimatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:mkdirp
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:open
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:ora
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:prettier
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:prompts
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:simple-git
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:uuid
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:ws
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:xml2js
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:yargs
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "NativeScript code runs with full native privileges: audit plugins, protect stored secrets with platform keychain/keystore."
evidence:
  - {id: "ev-001", claim: "NativeScript is distributed under the Apache-2.0 License in the NativeScript/NativeScript repository on GitHub.", source_url: "https://github.com/NativeScript/NativeScript/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official NativeScript documentation covers environment setup, creating apps, and platform APIs.", source_url: "https://docs.nativescript.org/getting-started.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms nativescript latest stable version 9.1.2 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/nativescript","source_tier":"tier2_registry_advisory","version_scope":"9.1.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:axios for tech:nativescript: npm registry dependencies of nativescript@9.1.2: axios 1.18.1 (source: https://registry.npmjs.org/nativescript).'
    source_url: https://registry.npmjs.org/nativescript
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:chokidar for tech:nativescript: npm registry dependencies of nativescript@9.1.2: chokidar ^3.6.0 (source: https://registry.npmjs.org/nativescript).'
    source_url: https://registry.npmjs.org/nativescript
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:lodash for tech:nativescript: npm registry dependencies of nativescript@9.1.2: lodash 4.18.1 (source: https://registry.npmjs.org/nativescript).'
    source_url: https://registry.npmjs.org/nativescript
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:log4js for tech:nativescript: npm registry dependencies of nativescript@9.1.2: log4js 6.9.1 (source: https://registry.npmjs.org/nativescript).'
    source_url: https://registry.npmjs.org/nativescript
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:marked for tech:nativescript: npm registry dependencies of nativescript@9.1.2: marked 15.0.12 (source: https://registry.npmjs.org/nativescript).'
    source_url: https://registry.npmjs.org/nativescript
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:minimatch for tech:nativescript: npm registry dependencies of nativescript@9.1.2: minimatch 10.2.6 (source: https://registry.npmjs.org/nativescript).'
    source_url: https://registry.npmjs.org/nativescript
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:mkdirp for tech:nativescript: npm registry dependencies of nativescript@9.1.2: mkdirp 3.0.1 (source: https://registry.npmjs.org/nativescript).'
    source_url: https://registry.npmjs.org/nativescript
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:open for tech:nativescript: npm registry dependencies of nativescript@9.1.2: open 8.4.2 (source: https://registry.npmjs.org/nativescript).'
    source_url: https://registry.npmjs.org/nativescript
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:ora for tech:nativescript: npm registry dependencies of nativescript@9.1.2: ora 5.4.1 (source: https://registry.npmjs.org/nativescript).'
    source_url: https://registry.npmjs.org/nativescript
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:prettier for tech:nativescript: npm registry dependencies of nativescript@9.1.2: prettier 3.9.6 (source: https://registry.npmjs.org/nativescript).'
    source_url: https://registry.npmjs.org/nativescript
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:prompts for tech:nativescript: npm registry dependencies of nativescript@9.1.2: prompts 2.4.2 (source: https://registry.npmjs.org/nativescript).'
    source_url: https://registry.npmjs.org/nativescript
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:semver for tech:nativescript: npm registry dependencies of nativescript@9.1.2: semver 7.7.3 (source: https://registry.npmjs.org/nativescript).'
    source_url: https://registry.npmjs.org/nativescript
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:simple-git for tech:nativescript: npm registry dependencies of nativescript@9.1.2: simple-git 3.36.0 (source: https://registry.npmjs.org/nativescript).'
    source_url: https://registry.npmjs.org/nativescript
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:uuid for tech:nativescript: npm registry dependencies of nativescript@9.1.2: uuid 11.1.1 (source: https://registry.npmjs.org/nativescript).'
    source_url: https://registry.npmjs.org/nativescript
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:ws for tech:nativescript: npm registry dependencies of nativescript@9.1.2: ws 8.21.1 (source: https://registry.npmjs.org/nativescript).'
    source_url: https://registry.npmjs.org/nativescript
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:xml2js for tech:nativescript: npm registry dependencies of nativescript@9.1.2: xml2js 0.6.2 (source: https://registry.npmjs.org/nativescript).'
    source_url: https://registry.npmjs.org/nativescript
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:yargs for tech:nativescript: npm registry dependencies of nativescript@9.1.2: yargs 17.7.2 (source: https://registry.npmjs.org/nativescript).'
    source_url: https://registry.npmjs.org/nativescript
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: registry draft applied to tech:nativescript: versions.tracked_majors (source: https://github.com/NativeScript/NativeScript/releases).'
    source_url: https://github.com/NativeScript/NativeScript/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/nativescript). npm time: major 0 last published 2015-04-21; major 3 first published 2017-02-09; zero publishes since || npm time: major 1 last pu…'
    source_url: https://registry.npmjs.org/nativescript
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official NativeScript releases."
  - "Exact current template/flavor support (plain TS, Vue, Angular) was not pinned in this revision."
spec:
  domain: "cross_platform_mobile"
  primary_languages: ["TypeScript", "JavaScript"]
  rendering_or_execution_model: "Single TypeScript codebase driving native iOS/Android UI widgets and APIs"
  install_command: "npm install -g nativescript"
  routing_model: "page_navigation_stack"
  deployment_targets: ["ios", "android"]
  built_in_capabilities: ["native_ui_widgets", "platform_api_access", "plugins"]
  starter_cli: "ns create"
---

# NativeScript

## Overview
NativeScript is an open-source framework for building native mobile applications from a single TypeScript/JavaScript codebase. It renders real platform UI widgets on iOS and Android and exposes native APIs directly, rather than hosting a WebView.

## When to use
- Native iOS/Android apps from one TypeScript codebase.
- Apps needing direct platform APIs and native controls.

## When to avoid
- WebView-based strategies (Capacitor) or React Native standardization.
- Apps requiring the largest mobile plugin ecosystem.

## Installation and setup
Install the NativeScript CLI and create an app:

```bash
npm install -g nativescript
ns create my-app
cd my-app
ns run ios
```

## Configuration and usage
NativeScript markup for a page (`app-root.xml`):

```xml
<Page>
  <ActionBar title="Hello" />
  <StackLayout>
    <Label text="Hello from NativeScript" />
  </StackLayout>
</Page>
```

## Limitations and trade-offs
- NativeScript gives native UI/APIs without a rewrite, but its ecosystem is smaller than React Native/Flutter.
- Smaller ecosystem than React Native/Flutter.
- Native debugging and platform quirks remain per-OS work.

## Security and trust
- NativeScript code runs with full native privileges: audit plugins, protect stored secrets with platform keychain/keystore.
- Audit every plugin's native code and store secrets in platform keychain/keystore, never in source.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- NativeScript versions semantically; check migration notes for CLI/core majors.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | NativeScript is distributed under the Apache-2.0 License in the NativeScript/NativeScript repository on GitHub. | https://github.com/NativeScript/NativeScript/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official NativeScript documentation covers environment setup, creating apps, and platform APIs. | https://docs.nativescript.org/getting-started.html | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official NativeScript releases. Exact current template/flavor support (plain TS, Vue, Angular) was not pinned in this revision.
