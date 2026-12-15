---
schema_version: "2.0.0"
id: "tech:codenameone"
record_revision: 2
kind: "framework"
name: "Codename One"
aliases: []
summary: "Java framework for building native iOS and Android applications from one Java codebase with a WYSIWYG designer, native widgets, and cloud build services."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["java", "mobile", "cross-platform", "frontend"]
maintainer: {name: "Codename One", type: "company", url: "https://www.codenameone.com"}
external_ids: {github_repo: "codenameone/CodenameOne"}
links: {official_site: "https://www.codenameone.com", documentation: "https://www.codenameone.com/manual/", repository: "https://github.com/codenameone/CodenameOne", changelog: null, pricing: "https://www.codenameone.com/pricing.html", security_advisories: null}
license:
  spdx: "GPL-2.0-only WITH Classpath-exception-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Open-source framework under GPLv2 with classpath exception; paid plans add build and support features, with current prices not verified here."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: '$0: 100 build credits/month (8 per iOS cloud build), 4 MB user JAR limit, JavaScript cloud/local web builds; framework GPLv2 classpath exception, no royalties'
    - name: Basic
      price_usd_month: 25
      summary: '$25/month billed annually ($300/year; annual prices are monthly equivalents): unlimited build credits, native sources, 50 MB JAR, 5,000 pushes/mo, 5 automated submissions/mo'
    - name: Pro
      price_usd_month: 85
      summary: '$85/month billed annually ($1,020/year): everything in Basic plus concurrent builds, Crash Protection to GitHub Issues, 1M pushes/mo, email support'
    - name: Enterprise
      price_usd_month: 450
      summary: '$450/month billed annually ($5,400/year): everything in Pro plus high-priority builds/CI, on-device tests, 10M pushes/mo, phone support, annual invoicing'
    - name: Corporate
      price_usd_month: null
      summary: 'Starts at $25,000 USD/year scoped per deployment: private/on-prem Codename One cloud, dedicated isolated stack; talk to us in site chat (annual figure, no monthly price extracted)'
platforms: ["ios", "android", "linux", "macos", "windows"]
languages: ["Java"]
software_status:
  state: "active"
  replaced_by: null
  note: "Codename One continues to release; cloud build features sit behind paid plans."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "7.0.289"
  lts: null
  tracked_majors:
    - major: '3'
      status: eol
      released_at: '2015-09-23'
    - major: '4'
      status: eol
      released_at: '2018-03-20'
      snapshot_path: "knowledge/versions/tech-codenameone/4.md"
      migration_url: "https://api.github.com/repos/codenameone/CodenameOne/releases?per_page=100&page=1"
    - major: '5'
      status: eol
      released_at: '2018-09-19'
      snapshot_path: "knowledge/versions/tech-codenameone/5.md"
      migration_url: "https://api.github.com/repos/codenameone/CodenameOne/releases?per_page=100&page=1"
    - major: '6'
      status: eol
      released_at: '2019-02-27'
      snapshot_path: "knowledge/versions/tech-codenameone/6.md"
      migration_url: "https://api.github.com/repos/codenameone/CodenameOne/releases?per_page=100&page=1"
    - major: '7'
      status: current
      released_at: '2022-04-19'
fit:
  use_when:
    - {statement: "You write Java and want native iOS/Android apps from one codebase and designer workflow.", evidence_ids: ["ev-002"]}
    - {statement: "Your team wants native widgets and cloud builds without maintaining Xcode or Android Studio setups.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your stack is TypeScript/Dart; sharing code with a web app matters more than Java reuse.", evidence_ids: ["ev-002"]}
    - {statement: "You cannot accept GPLv2-with-classpath-exception distribution terms for your app.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Codename One gives native Java mobile apps with designer tooling, traded against licence constraints and a niche ecosystem.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:java", relation: "requires", status: "verified", conditions: "Codename One applications are written in Java.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:flutter", relation: "alternative_to", status: "conditional", conditions: "Flutter builds native mobile UI from Dart; Codename One builds native mobile UI from Java.", evidence_ids: ["ev-002"]}
  - target_id: "tech:react-native"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "React Native builds native mobile apps from JavaScript and TypeScript; Codename One builds native mobile apps from Java."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["device_capabilities_via_native_widgets"]
  trust_notes: "Codename One apps are native binaries: follow the GPL classpath-exception terms, keep signing keys out of source control, and review designer-generated code."
evidence:
  - {id: "ev-001", claim: "The codenameone/CodenameOne repository distributes Codename One under GPL version 2 with the Classpath Exception.", source_url: "https://github.com/codenameone/CodenameOne", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Codename One site presents native iOS and Android development in Java with a designer and cloud builds.", source_url: "https://www.codenameone.com", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official codenameone/CodenameOne release 7.0.289 confirms latest stable version 7.0.289.", source_url: "https://github.com/codenameone/CodenameOne/releases/tag/7.0.289", source_tier: "tier1_official_primary", version_scope: "7.0.289", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official codenameone/CodenameOne releases page publishes the 7.x release history used for tracked majors."
    source_url: "https://github.com/codenameone/CodenameOne/releases"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Codename One pricing page presents plan tiers with build credits and cloud-build features."
    source_url: "https://www.codenameone.com/pricing.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official codenameone/CodenameOne releases page lists versioned Codename One releases."
    source_url: "https://github.com/codenameone/CodenameOne/releases"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Codename One version was not verified in this revision; check official Codename One releases."
  - "Exact Codename One plan limits and pricing tiers were not verified in this revision; check codenameone.com pricing."
spec:
  domain: "mobile_framework"
  primary_languages: ["Java"]
  rendering_or_execution_model: "Java compiled and translated to native iOS and Android applications with platform widgets"
  install_command: "mvn install -DskipTests"
  routing_model: "codename_one_forms"
  deployment_targets: ["ios", "android", "windows", "macos", "linux"]
  built_in_capabilities: ["wysiwyg_designer", "native_widgets", "cloud_builds", "device_access"]
  starter_cli: null
---
# Codename One
## Overview
Codename One targets native iOS and Android apps written in Java.
The WYSIWYG designer lays out forms visually and generates UI code.
Widgets map to native platform controls where available.
Cloud build services compile and package apps for store submission.
The framework is GPLv2 with the Classpath Exception.
## When to use
- You write Java and want native iOS/Android apps from one codebase and designer workflow.
- Your team wants native widgets and cloud builds without maintaining Xcode or Android Studio setups.
- See the fit evidence IDs in the frontmatter for the documented basis.
## When to avoid
- Your stack is TypeScript/Dart; sharing code with a web app matters more than Java reuse.
- You cannot accept GPLv2-with-classpath-exception distribution terms for your app.
## Installation and setup
Clone the framework or add Codename One dependencies through Maven, then build with the Codename One tooling:
```bash
git clone https://github.com/codenameone/CodenameOne.git
mvn install -DskipTests
```
## Configuration and usage
A minimal Codename One form shown at startup:
```java
import com.codenameone.ui.Form;
import com.codenameone.ui.Label;
public class HelloApp {
  public void start() {
    Form hi = new Form("Hello");
    hi.add(new Label("Hello Codename One"));
    hi.show();
  }
}
```
The generated project wires `start()` into the platform entry points.
## Limitations and trade-offs
- GPL distribution terms must be honoured for shipped applications.
- Cloud build limits sit behind paid plans.
- The Java mobile ecosystem is smaller than Flutter or React Native.
- Designer-generated code needs review like any other source.
## Security and trust
- Codename One apps are native binaries: follow the GPL classpath-exception terms, keep signing keys out of source control, and review designer-generated code.
- License and pricing claims are evidenced by ev-001; product claims by ev-002.
## Version notes
- Pin Codename One, JDK, and platform SDK versions together.
- Store submission tooling changes often; re-test builds per release.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The codenameone/CodenameOne repository distributes Codename One under GPL version 2 with the Classpath Exception. | https://github.com/codenameone/CodenameOne | 2026-12-11 |
| `ev-002` | The official Codename One site presents native iOS and Android development in Java with a designer and cloud builds. | https://www.codenameone.com | 2026-12-11 |
**Unknowns:** Exact latest stable Codename One version was not verified in this revision; check official Codename One releases. Exact Codename One plan limits and pricing tiers were not verified in this revision; check codenameone.com pricing.
