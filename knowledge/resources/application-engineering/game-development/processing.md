---
schema_version: "2.0.0"
id: "tech:processing"
record_revision: 2
kind: "developer_tool"
name: "Processing"
aliases: ["Processing IDE"]
summary: "Creative-coding environment and Java-based language with an IDE for sketches involving graphics, animation, interaction, and data visualization in art and education."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source", "gpl", "cross-platform", "desktop", "editor", "java"]
maintainer: {name: "Processing Foundation", type: "foundation", url: "https://processing.org"}
external_ids: {github_repo: "processing/processing"}
links: {official_site: "https://processing.org", documentation: "https://processing.org/reference/", repository: "https://github.com/processing/processing", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "GPL-2.0-only"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-2.0-only open-source project; comply with GPL terms when distributing modified Processing code."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Java"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 4.5.8
  lts: null
  tracked_majors:
    - major: "4"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "You are teaching or learning programming through visual sketches, animation, and interaction in the Processing IDE.", evidence_ids: ["ev-002"]}
    - {statement: "You need rapid creative-coding prototypes in a Java-based language with immediate visual feedback.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a production game engine with editors, physics pipelines, and console exports.", evidence_ids: ["ev-002"]}
    - {statement: "Your team works in C++ or JavaScript and does not want a sketch-and-run IDE workflow.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Processing makes visual programming accessible, traded against limited production-engine scope beyond sketches and prototypes.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:openframeworks", relation: "alternative_to", status: "conditional", conditions: "openFrameworks targets native C++ creative applications; Processing targets accessible Java-based sketches in its IDE.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:pygame", relation: "alternative_to", status: "conditional", conditions: "Pygame builds 2D desktop games in Python; Processing builds visual sketches and interactive art in its Java-based environment.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:threejs", relation: "alternative_to", conditions: "Both support creative coding and interactive graphics; Processing uses Java sketches while Three.js renders 3D in the browser with JavaScript.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_access"]
  trust_notes: "Processing sketches are Java code run locally: run only trusted sketches and libraries, and comply with GPL-2.0-only terms when distributing modified Processing code."
evidence:
  - {id: "ev-001", claim: "Processing core is distributed under the GNU General Public License v2.0 only in the processing/processing repository on GitHub.", source_url: "https://github.com/processing/processing/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Processing reference documents the language, graphics, interaction, data, and sketch lifecycle used in the IDE.", source_url: "https://processing.org/reference/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official processing/processing4 release processing-1436-4.5.8 publishes Processing 4.5.8."
    source_url: "https://github.com/processing/processing4/releases/tag/processing-1436-4.5.8"
    source_tier: "tier1_official_primary"
    version_scope: "4.5.8"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official Processing releases."
  - "Processing library ecosystem maintenance per library was not pinned here."
spec:
  interface: "gui"
  install_methods: ["download"]
  primary_workflows: ["creative_coding_sketches", "interactive_graphics", "data_visualization", "teaching"]
  config_files: ["sketch.pde"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: true
---

# Processing

## Overview
Processing is a flexible software sketchbook and a language for learning programming in a visual context. The Processing IDE compiles sketches written in a Java-based language, giving immediate feedback for graphics, animation, interaction, sound, and data visualization.

It is a foundation of creative coding in art and education, and a prototyping tool for visual and interactive ideas rather than a production game engine.

## When to use
- Teaching programming through visual, interactive sketches.
- Art, animation, and data-visualization prototypes that need fast feedback.

## When to avoid
- Commercial game productions needing an editor-driven engine and export pipeline.
- Headless or CI-centred workflows; Processing centres on its desktop IDE.

## Installation and setup
```bash
# Download Processing for your operating system from processing.org, unpack it,
# and open a sketch folder containing a .pde file in the Processing IDE.
```

## Configuration and usage
A minimal animated sketch:

```java
void setup() {
  size(640, 480);
}

void draw() {
  background(32);
  circle(mouseX, mouseY, 48);
}
```

## Limitations and trade-offs
- Sketch-centred IDE workflow is not a full application or game production pipeline.
- Libraries beyond core vary widely in maintenance and licence terms.
- Performance-critical work needs careful sketch design or a native engine.

## Security and trust
- Run only trusted sketches and libraries; sketches execute as local Java code.
- Review contributed libraries before importing them into a sketch.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- Processing follows major releases with language and IDE changes; pin the version a sketch or course targets.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Processing core is distributed under the GNU General Public License v2.0 only in the processing/processing repository on GitHub. | https://github.com/processing/processing/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Processing reference documents the language, graphics, interaction, data, and sketch lifecycle used in the IDE. | https://processing.org/reference/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official Processing releases. Processing library ecosystem maintenance per library was not pinned here.
