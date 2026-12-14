---
schema_version: "2.0.0"
id: "tech:javafx"
record_revision: 1
kind: "framework"
name: "JavaFX"
aliases: ["OpenJFX", "JavaFX (OpenJFX)"]
summary: "Java desktop UI framework (OpenJFX) providing a retained-mode scene graph, controls, CSS styling, and FXML for cross-platform desktop applications."
primary_category: "application-engineering"
subcategory: "desktop-frameworks"
tags: ["desktop", "cross-platform", "components", "open-source", "gpl"]
maintainer: {name: "OpenJFX (OpenJDK Project)", type: "foundation", url: "https://openjfx.io"}
external_ids: {github_repo: "openjdk/jfx"}
links: {official_site: "https://openjfx.io", documentation: "https://openjdk.org/projects/openjfx/", repository: "https://github.com/openjdk/jfx", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "GPL-2.0"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "OpenJFX is free software under GPL-2.0-only with the Classpath exception; spdx is kept null because the exception string is risky to encode."
  status: "unknown"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Java"]
software_status:
  state: "active"
  replaced_by: null
  note: "JavaFX is developed as OpenJFX under the OpenJDK Project and consumed as org.openjfx modules via Maven/Gradle or SDK distributions."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 25.0.5.1
  lts: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "You build a Java desktop application needing a retained-mode scene graph, rich controls, CSS, and FXML on Windows, macOS, and Linux.", evidence_ids: ["ev-002"]}
    - {statement: "Your team is Java-based and wants a mature desktop toolkit integrated with Maven/Gradle module dependencies (org.openjfx).", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want a web-UI desktop shell reusing HTML/CSS/JS (Electron/Tauri/Photino-style) rather than a native widget toolkit.", evidence_ids: ["ev-002"]}
    - {statement: "Your licensing constraints cannot accommodate GPL-2.0-only with Classpath exception terms for your distribution model.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "JavaFX gives Java teams a complete native controls toolkit, traded against per-platform packaging and GPL-with-exception review.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:java", relation: "requires", status: "verified", conditions: "JavaFX applications are Java applications using org.openjfx modules on a JDK 11+ runtime model.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:avalonia", relation: "alternative_to", status: "conditional", conditions: "Avalonia is a .NET XAML framework rendered by Skia; JavaFX is a Java retained-mode toolkit with its own controls/CSS.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:photino", relation: "alternative_to", status: "conditional", conditions: "Photino hosts a web UI in the OS WebView from .NET; JavaFX renders native Java controls without a browser engine.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "Maven"
  openssf_scorecard: null
  permissions_required: ["filesystem_access", "network_socket"]
  trust_notes: "Confirm GPL-2.0-only with Classpath exception obligations for your distribution, patch JavaFX/JDK promptly, and treat FXML/loaded content as trusted code."
evidence:
  - {id: "ev-001", claim: "The openjdk/jfx repository states OpenJFX is free software licensed under GPL v2 with the Classpath exception, like the JDK.", source_url: "https://github.com/openjdk/jfx", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official OpenJFX site presents JavaFX (OpenJFX) as free software under the GPL with the classpath exception and describes developing JavaFX desktop apps.", source_url: "https://openjfx.io/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms openjdk/jfx license GPL-2.0 (accessed 2026-12-12).","source_url":"https://github.com/openjdk/jfx/releases/latest","source_tier":"tier2_registry_advisory","version_scope":null,"observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: README: OpenJFX is free software, licensed under GPL v2 with the Classpath exception; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/openjdk/jfx", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:javafx: links.documentation (source: https://github.com/openjdk/jfx).'
    source_url: https://github.com/openjdk/jfx
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:javafx: versions.latest_stable (source: https://gluonhq.com/products/javafx/openjfx-25-release-notes/).'
    source_url: https://gluonhq.com/products/javafx/openjfx-25-release-notes/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable JavaFX/OpenJFX version was not verified in this revision; check the official OpenJFX releases."
  - "SPDX is intentionally null: GPL-2.0-only with the Classpath exception was not encoded as an spdx string in this revision; confirm exception terms in the OpenJFX licence files."
spec:
  domain: "cross_platform_desktop"
  primary_languages: ["Java"]
  rendering_or_execution_model: "Retained-mode scene graph (Stage/Scene/nodes) rendered per platform with Prism, styled by CSS and optionally FXML"
  install_command: "Add the org.openjfx:javafx-controls dependency via Maven or Gradle (see body)"
  routing_model: "stage_scene_navigation"
  deployment_targets: ["windows", "macos", "linux", "jpackage_native_installers"]
  built_in_capabilities: ["scene_graph", "controls", "css_styling", "fxml", "media_webview_modules"]
  starter_cli: null
---

# JavaFX
## Overview
JavaFX, developed as OpenJFX under the OpenJDK Project, is a Java desktop UI framework.
It provides a retained-mode scene graph of stages, scenes, and nodes, a rich control set, CSS styling, and FXML for declarative layouts.
Applications consume `org.openjfx` modules through Maven or Gradle and package per-platform installers.
## When to use
- Java desktop applications needing native-feeling controls, CSS, and FXML across Windows, macOS, and Linux.
- Java teams integrating desktop UI through Maven/Gradle modules on modern JDKs.
## When to avoid
- Desktop apps that want to reuse an HTML/CSS/JS frontend in a WebView/Chromium shell.
- Distribution models that cannot accept GPL-2.0-only with Classpath exception terms.
## Installation and setup
Add JavaFX modules to your Maven `pom.xml` (or Gradle equivalent):

```xml
<dependency>
  <groupId>org.openjfx</groupId>
  <artifactId>javafx-controls</artifactId>
  <version>[pin a current OpenJFX version]</version>
</dependency>
```
## Configuration and usage
A minimal JavaFX application window:

```java
import javafx.application.Application;
import javafx.scene.Scene;
import javafx.scene.control.Label;
import javafx.scene.layout.StackPane;
import javafx.stage.Stage;

public class HelloApp extends Application {
    @Override
    public void start(Stage stage) {
        stage.setTitle("Hello JavaFX");
        stage.setScene(new Scene(new StackPane(new Label("Hello JavaFX")), 400, 200));
        stage.show();
    }
}
```
## Limitations and trade-offs
- Each OS needs native packaging (jpackage/installers) and per-platform testing.
- JavaFX is desktop-only in this form; mobile/web targets need other toolkits.
- FXML and CSS conventions, plus module-path setup, must be learned deliberately.
## Security and trust
- Confirm GPL-2.0-only with Classpath exception obligations before distribution.
- Patch JavaFX and the JDK promptly; treat FXML and loaded resources as trusted code.
- Licence position is recorded in ev-001 with spdx null (see Unknowns); product claims are evidenced by ev-002 (official documentation).
## Version notes
- OpenJFX releases track JDK cadence; align the JavaFX version with your JDK.
- Exact latest-stable versions are in Unknowns; pin JavaFX modules and JDK together.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The openjdk/jfx repository states OpenJFX is free software licensed under GPL v2 with the Classpath exception, like the JDK. | https://github.com/openjdk/jfx | 2026-12-11 |
| `ev-002` | The official OpenJFX site presents JavaFX (OpenJFX) as free software under the GPL with the classpath exception and describes developing JavaFX desktop apps. | https://openjfx.io/ | 2026-12-11 |

**Unknowns:** Exact latest stable JavaFX/OpenJFX version was not verified in this revision; check the official OpenJFX releases. SPDX is intentionally null: GPL-2.0-only with the Classpath exception was not encoded as an spdx string in this revision; confirm exception terms in the OpenJFX licence files.
