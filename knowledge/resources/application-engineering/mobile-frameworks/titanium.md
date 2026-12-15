---
schema_version: "2.0.0"
id: "tech:titanium"
record_revision: 2
kind: "framework"
name: "Appcelerator Titanium"
aliases: ["Titanium SDK", "Appcelerator Titanium SDK"]
summary: "Cross-platform mobile framework that compiles JavaScript and TypeScript applications against native iOS and Android APIs instead of a WebView."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["mobile", "javascript", "typescript", "cross-platform", "open-source"]
maintainer: {name: "Appcelerator", type: "company", url: "https://www.appcelerator.com"}
external_ids: {github_repo: "appcelerator/titanium_mobile"}
links: {official_site: "https://www.appcelerator.com", documentation: "https://github.com/appcelerator/titanium_mobile/blob/HEAD/README.md", repository: "https://github.com/appcelerator/titanium_mobile", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 SDK; original Appcelerator commercial services are no longer the distribution channel."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["ios", "android"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "archived"
  replaced_by: null
  note: "This record covers the original Appcelerator Titanium line, now archived; any community continuation is a separate stewardship."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "14.0.1.GA"
  lts: null
  tracked_majors:
    - major: "14"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "You maintain a legacy Appcelerator Titanium app already built against native iOS and Android APIs.", evidence_ids: ["ev-002"]}
    - {statement: "Your existing Titanium codebase maps JavaScript UI calls to real platform widgets.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You start a new mobile app; the original Appcelerator Titanium line is archived and mainstream frameworks fit better.", evidence_ids: ["ev-002"]}
    - {statement: "You need HTML WebView development; Framework7 or Cordova-style stacks target that model.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Titanium gave native widgets from JavaScript, traded here against an archived original line and migration risk.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react-native", relation: "alternative_to", status: "conditional", conditions: "React Native builds native mobile UI from JavaScript with the React model; Titanium used its own native API mapping.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:flutter", relation: "alternative_to", status: "conditional", conditions: "Flutter targets mobile from Dart with its own rendering; archived Titanium targeted native APIs from JavaScript.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:capacitor", relation: "alternative_to", status: "conditional", conditions: "Both let web developers ship mobile apps; archived Titanium compiled JavaScript against native APIs while Capacitor wraps web apps in native shells.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_access", "network_socket"]
  trust_notes: "Titanium apps run on device with platform permissions: keep secrets in platform secure storage and do not ship archived SDK builds without a migration plan."
evidence:
  - {id: "ev-001", claim: "The appcelerator/titanium_mobile repository is the historical source for Appcelerator Titanium under Apache-2.0 terms.", source_url: "https://github.com/appcelerator/titanium_mobile", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Appcelerator Titanium documentation historically presented JavaScript apps compiled against native iOS and Android platform APIs.", source_url: "https://www.appcelerator.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 14.0.1.GA confirmed via Official Titanium GitHub releases: '14.0.1.GA' marked Latest (record repo URL redirects to tidev/titanium-sdk; tag 14_0_1_GA). (accessed 2026-12-12).", "source_url": "https://github.com/appcelerator/titanium_mobile/releases", "source_tier": "tier1_official_primary", "version_scope": "14.0.1.GA", "observed_at": "2026-12-12"}
unknowns:
  - "Exact final Appcelerator Titanium SDK version was not pinned in this revision; check the historical repository."
  - "Current community Titanium continuation terms were not pinned; this record covers the archived Appcelerator line."
spec:
  domain: "cross_platform_mobile"
  primary_languages: ["JavaScript", "TypeScript"]
  rendering_or_execution_model: "JavaScript compiled to native iOS and Android widgets via Titanium APIs, not a WebView"
  install_command: "Install the Titanium CLI and SDK for your target platforms (see body)"
  routing_model: "native_window_controller"
  deployment_targets: ["ios", "android"]
  built_in_capabilities: ["native_ui_widgets", "alloy_mvc", "module_system", "platform_apis"]
  starter_cli: "titanium"
---
# Appcelerator Titanium

## Overview
Appcelerator Titanium built cross-platform mobile apps from JavaScript.
A Titanium button became a real native platform widget.
Apps targeted iOS and Android without a WebView UI layer.
Alloy provided an MVC structure over Titanium APIs.
Modules extended apps with native platform capabilities.
The original Appcelerator line is now archived.

For evaluation, compare Appcelerator Titanium against the fit, licence, and platform conditions recorded in the frontmatter.
Recorded platforms are ["ios", "android"], with languages ["JavaScript", "TypeScript"].
The decision usually turns on fit and operating cost rather than feature lists alone.

## When to use
- Maintaining legacy Titanium apps already in production.
- Existing Alloy codebases that cannot migrate immediately.
- Apps depending on Titanium native modules.
- Historical rebuilds pinned to the final Appcelerator SDK.
- See the fit evidence IDs in the frontmatter for the documented basis.

- Recorded licence position: spdx: "Apache-2.0" (see the licence evidence in the frontmatter).
- Platform fit: ["ios", "android"] environments matching the languages listed above.

## When to avoid
- New mobile products choosing a framework today.
- Teams needing current vendor support and store compliance.
- Apps whose toolchains depend on unsupported OS releases.
- Products unwilling to fund a migration off the archived line.

- Environments outside the recorded platforms need a different record or companion tooling.
- Teams that cannot accept the unknowns listed at the end of this record should verify them first.

## Installation and setup
The archived Appcelerator line is not recommended for new installs.
Legacy projects used the Titanium CLI roughly as:

```bash
# Historical Appcelerator Titanium workflow (archived line)
titanium create --platforms=ios,android --name=LegacyApp
```

Pin the exact version you deploy and record it with your lockfile or deployment manifest.
Verify downloads or packages come from the official source linked in the frontmatter.
Test the pinned build in staging before promoting it to production.
- Record the installation source and version in your project documentation.
- Keep a clean-environment reinstall in your release checklist.

## Configuration and usage
Titanium mapped JavaScript calls to native widgets:

```javascript
const win = Ti.UI.createWindow({ title: "Legacy App" });
const label = Ti.UI.createLabel({ text: "Hello from Titanium" });
win.add(label);
win.open();
```
Alloy projects compile XML views and JS controllers to Titanium calls.
Plan migration instead of extending the archived SDK.

- Keep secrets and credentials out of examples copied into production configuration.
- Re-test the pinned version after framework or runtime upgrades.
- Document the local setup so a second operator can reproduce the build.
Keep this example aligned with the pinned major documented in Version notes.

## Limitations and trade-offs
- Original Appcelerator stewardship and services have ended.
- Modern OS and store requirements can outrun the archived SDK.
- Native module ecosystem is frozen for the Appcelerator line.
- Migration to a supported framework is usually required.

- Exact final Appcelerator Titanium SDK version was not pinned in this revision; check the historical repository.
- Current community Titanium continuation terms were not pinned; this record covers the archived Appcelerator line.

## Security and trust
- Titanium apps carry full device permissions from their manifests.
- Store credentials only in platform secure storage.
- Do not ship unsupported SDK builds to current stores.
- License claims are evidenced by ev-001; product claims by ev-002.

- Review the evidence links in the frontmatter before trusting licence or pricing claims.
- Re-check upstream advisories for the pinned version before each release.
- Treat the unknowns below as open checks, not as confirmed negatives.

## Version notes
- This record is pinned to the archived Appcelerator line.
- Final-version details must be checked in the historical repo.
- Exact versions are not pinned where unverified; see Unknowns.
- Budget a framework migration instead of SDK upgrades.

- Review this record before the 180-day verification interval elapses.
- Major migrations should be rehearsed on a copy of real configuration first.
- Exact latest-stable versions are intentionally not invented where unverified.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Historical Titanium source is Apache-2.0 in appcelerator/titanium_mobile. | https://github.com/appcelerator/titanium_mobile | 2026-12-11 |
| `ev-002` | Titanium compiled JavaScript apps to native iOS/Android APIs. | https://www.appcelerator.com/ | 2026-12-11 |

**Unknowns:** Exact final Appcelerator Titanium SDK version was not pinned in this revision; check the historical repository.
Current community Titanium continuation terms were not pinned; this record covers the archived Appcelerator line.
