---
schema_version: "2.0.0"
id: "tech:gluon"
record_revision: 1
kind: "framework"
name: "Gluon Mobile"
aliases: []
summary: "Java and JavaFX framework for building native iOS and Android applications from a single Java codebase, using the GluonFX Maven plugin for ahead-of-time native builds."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["java", "mobile", "cross-platform", "frontend"]
maintainer: {name: "Gluon", type: "company", url: "https://gluonhq.com"}
external_ids: {}
links: {official_site: "https://gluonhq.com/products/mobile/", documentation: "https://docs.gluonhq.com/", repository: null, changelog: null, pricing: null, security_advisories: null}
license:
  spdx: null
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Gluon mixes open-source JavaFX components with commercial Gluon offerings; verify current licensing and pricing before budgeting."
  status: "unknown"
  evidence_ids: ["ev-001"]
platforms: ["ios", "android", "linux", "macos", "windows"]
languages: ["Java"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Gluon Mobile is maintained on a slower cadence; check current GluonFX and JavaFX requirements before starting new work."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 6.1.0
  lts: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "You already write Java/JavaFX and want one codebase targeting iOS and Android natively.", evidence_ids: ["ev-002"]}
    - {statement: "Your team wants JavaFX scenes compiled ahead-of-time via the GluonFX Maven plugin.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your team does not write Java; Flutter or React Native ecosystems are larger.", evidence_ids: ["ev-002"]}
    - {statement: "You need frequent framework releases; Gluon Mobile moves on a maintenance cadence.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Gluon reuses Java/JavaFX skills for native mobile builds, traded against licensing complexity and a smaller ecosystem.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:java", relation: "requires", status: "verified", conditions: "Gluon Mobile applications are written in Java with JavaFX.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:flutter", relation: "alternative_to", status: "conditional", conditions: "Flutter renders Dart widgets to native mobile apps; Gluon Mobile compiles JavaFX scenes to native binaries.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["device_capabilities_via_javafx"]
  trust_notes: "Gluon apps run as native JavaFX binaries: request device permissions minimally, and verify the exact licence for every Gluon component you ship."
evidence:
  - {id: "ev-001", claim: "Gluon's official site presents Gluon Mobile for building native iOS and Android apps with Java and JavaFX.", source_url: "https://gluonhq.com/products/mobile/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Gluon documentation covers the GluonFX Maven plugin and JavaFX mobile deployment targets.", source_url: "https://docs.gluonhq.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: Gluon Mobile repo (gluonhq/mobile) is listed under the GPL-2.0 license, per official repo page; product page states no price. (accessed 2026-12-12).", "source_url": "https://github.com/gluonhq/mobile", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:gluon: versions.latest_stable (source: https://docs.gluonhq.com/).'
    source_url: https://docs.gluonhq.com/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable Gluon Mobile version was not verified in this revision; check official Gluon Mobile releases."
  - "Exact Gluon Mobile licence terms per component and commercial pricing were not verified in this revision."
spec:
  domain: "mobile_framework"
  primary_languages: ["Java"]
  rendering_or_execution_model: "JavaFX scenes compiled ahead-of-time to native iOS and Android binaries with GraalVM via the GluonFX Maven plugin"
  install_command: "mvn com.gluonhq:gluonfx-maven-plugin:compile"
  routing_model: "javafx_scenes"
  deployment_targets: ["ios", "android", "linux", "macos", "windows"]
  built_in_capabilities: ["javafx_ui", "native_aot_builds", "device_access", "desktop_targets"]
  starter_cli: null
---
# Gluon Mobile
## Overview
Gluon Mobile builds native iOS and Android apps from Java and JavaFX.
One Java codebase produces targets for mobile and desktop platforms.
The GluonFX Maven plugin drives ahead-of-time native compilation.
JavaFX scenes and controls form the user interface.
Licensing mixes open-source parts with commercial Gluon products.
## When to use
- You already write Java/JavaFX and want one codebase targeting iOS and Android natively.
- Your team wants JavaFX scenes compiled ahead-of-time via the GluonFX Maven plugin.
- See the fit evidence IDs in the frontmatter for the documented basis.
## When to avoid
- Your team does not write Java; Flutter or React Native ecosystems are larger.
- You need frequent framework releases; Gluon Mobile moves on a maintenance cadence.
## Installation and setup
Add the GluonFX Maven plugin to a JavaFX project, then compile a native target:
```bash
mvn com.gluonhq:gluonfx-maven-plugin:compile
mvn com.gluonhq:gluonfx-maven-plugin:run
```
## Configuration and usage
A minimal JavaFX entry point that GluonFX compiles for mobile:
```java
import javafx.application.Application;
import javafx.scene.Scene;
import javafx.scene.control.Label;
import javafx.stage.Stage;
export class MainApp extends Application {
  @Override public void start(Stage stage) {
    stage.setScene(new Scene(new Label("Hello Gluon")));
    stage.show();
  }
}
```
Replace the label scene with your JavaFX views and device services.
## Limitations and trade-offs
- Licence terms vary per Gluon component; verify what you may redistribute.
- Ahead-of-time compilation restricts reflection and dynamic class loading.
- The ecosystem and hiring pool are smaller than Flutter or React Native.
- GluonFX plugin coordinates and JavaFX versions must be pinned together.
## Security and trust
- Gluon apps run as native JavaFX binaries: request device permissions minimally, and verify the exact licence for every Gluon component you ship.
- License and pricing claims are evidenced by ev-001; product claims by ev-002.
## Version notes
- Pin Java, JavaFX, GraalVM, and the GluonFX plugin together.
- Native builds are sensitive to JDK and plugin majors; test on devices.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Gluon's official site presents Gluon Mobile for building native iOS and Android apps with Java and JavaFX. | https://gluonhq.com/products/mobile/ | 2026-12-11 |
| `ev-002` | Official Gluon documentation covers the GluonFX Maven plugin and JavaFX mobile deployment targets. | https://docs.gluonhq.com/ | 2026-12-11 |
**Unknowns:** Exact latest stable Gluon Mobile version was not verified in this revision; check official Gluon Mobile releases. Exact Gluon Mobile licence terms per component and commercial pricing were not verified in this revision.
