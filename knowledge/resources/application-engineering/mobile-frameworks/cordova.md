---
schema_version: "2.0.0"
id: "tech:cordova"
record_revision: 3
kind: "framework"
name: "Apache Cordova"
aliases: ["Cordova", "PhoneGap (historical)"]
summary: "Apache Cordova is a mobile framework that wraps HTML/CSS/JavaScript apps in native iOS/Android shells with plugins for device APIs; its parts are deprecated/archived and Capacitor is the successor for new apps."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["open-source", "javascript", "mobile", "cross-platform", "frontend"]
maintainer: {name: "Apache Software Foundation", type: "foundation", url: "https://cordova.apache.org"}
external_ids: {npm_package: "cordova", purl: "pkg:npm/cordova", github_repo: "apache/cordova-cli"}
links: {official_site: "https://cordova.apache.org", documentation: "https://cordova.apache.org/docs/en/latest/", repository: "https://github.com/apache/cordova-cli", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["ios", "android"]
languages: ["JavaScript"]
software_status:
  state: "archived"
  replaced_by: "tech:capacitor"
  note: "Cordova parts are deprecated/archived per Apache policy; Capacitor (tech:capacitor) is the successor for new web-to-native apps."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "13.0.0"
  lts: null
  tracked_majors: [{"major": "13", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You maintain an existing Cordova app/plugin and must keep its WebView shell and plugin APIs working.", evidence_ids: ["ev-002"]}
    - {statement: "Your legacy Cordova plugin ecosystem has no Capacitor/Core plugin equivalent yet and you accept maintenance risk.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting a new web-to-native mobile app; use Capacitor (tech:capacitor) instead of Cordova's deprecated/archived parts.", evidence_ids: ["ev-002"]}
    - {statement: "You need native-rendered UI performance; Cordova hosts the app in a WebView like its successor.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Cordova pioneered WebView hybrid apps, but Apache deprecation/archiving makes it a maintenance path for new work, not a greenfield choice.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:capacitor", relation: "alternative_to", status: "conditional", conditions: "Capacitor is the verified catalog successor (tech:capacitor) recommended for new Cordova-style web-to-native apps.", evidence_ids: ["ev-002"]}
  - target_id: "tech:ionic-framework"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Ionic Framework apps can run on Cordova or Capacitor native runtimes."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:nodejs"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "The Cordova CLI is installed through npm and runs on Node.js."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["filesystem_access", "device_capabilities_via_plugins"]
  trust_notes: "Audit every Cordova plugin's native code and permissions; plugins run with native privileges inside the app shell."
evidence:
  - {id: "ev-001", claim: "Apache Cordova (cordova-cli) is distributed under the Apache-2.0 License in the apache/cordova-cli repository.", source_url: "https://github.com/apache/cordova-cli/blob/master/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Apache Cordova documentation and deprecation policy describe Cordova projects, plugins, platforms, and archived/deprecated parts.", source_url: "https://cordova.apache.org/deprecation_policy.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official apache/cordova-cli release 13.0.0 confirms latest stable version 13.0.0.", source_url: "https://github.com/apache/cordova-cli/releases/tag/13.0.0", source_tier: "tier1_official_primary", version_scope: "13.0.0", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official Capacitor documentation describes Capacitor as a cross-platform native runtime for web apps.", source_url: "https://capacitorjs.com/docs", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-005", claim: "Official Ionic documentation describes building cross-platform apps with web technology.", source_url: "https://ionicframework.com/docs", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official Cordova CLI guide documents installing the cordova command-line tool through npm on Node.js."
    source_url: "https://cordova.apache.org/docs/en/latest/guide/cli/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Which individual Cordova repositories/plugins remain maintained was not pinned in this revision; check apache/cordova deprecated.md."
spec:
  domain: "cross_platform_mobile"
  primary_languages: ["JavaScript"]
  rendering_or_execution_model: "WebView-hosted web app with Cordova plugin bridge on iOS/Android"
  install_command: "npm install -g cordova"
  routing_model: "web_app_routing_inside_webview"
  deployment_targets: ["ios", "android"]
  built_in_capabilities: ["cordova_plugins", "platform_projects", "device_api_bridge"]
  starter_cli: "cordova create"
---

# Apache Cordova

## Overview
Apache Cordova wraps an HTML/CSS/JavaScript app in native iOS and Android projects and bridges device capabilities through a plugin API. Apache now documents deprecation and archiving for unused or outdated Cordova parts, so this record marks Cordova archived with Capacitor (tech:capacitor, verified in the catalog) as the successor for new apps; existing Cordova apps should plan maintenance or migration.

## When to use
- You maintain an existing Cordova app/plugin and must keep its WebView shell and plugin APIs working.
- Your legacy Cordova plugin ecosystem has no Capacitor/Core plugin equivalent yet and you accept maintenance risk.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- You are starting a new web-to-native mobile app; use Capacitor (tech:capacitor) instead of Cordova's deprecated/archived parts.
- You need native-rendered UI performance; Cordova hosts the app in a WebView like its successor.

## Installation and setup
Create and platform a Cordova project (maintenance path only):

```bash
npm install -g cordova
cordova create myApp com.example.myApp MyApp
```

## Configuration and usage
```bash
cd myApp
cordova platform add android
cordova platform add ios
cordova build
```

## Limitations and trade-offs
- Cordova pioneered WebView hybrid apps, but Apache deprecation/archiving makes it a maintenance path for new work, not a greenfield choice.
- New projects inherit deprecated/archived tooling and an aging plugin ecosystem; budget migration to Capacitor.
- WebView differences and plugin permissions require per-platform testing, as with any hybrid shell.

## Security and trust
- Audit every Cordova plugin's native code and permissions; plugins run with native privileges inside the app shell.
- Review every plugin's native code and permissions, keep platform WebViews updated by the OS, and never embed secrets in the packaged web assets.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Cordova is recorded as archived per Apache deprecation/archiving policy; do not pin new work to Cordova releases without checking apache/cordova deprecated.md.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Apache Cordova (cordova-cli) is distributed under the Apache-2.0 License in the apache/cordova-cli repository. | https://github.com/apache/cordova-cli/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | Apache Cordova documentation and deprecation policy describe Cordova projects, plugins, platforms, and archived/deprecated parts. | https://cordova.apache.org/deprecation_policy.html | 2026-12-11 |

**Unknowns:** Which individual Cordova repositories/plugins remain maintained was not pinned in this revision; check apache/cordova deprecated.md.
