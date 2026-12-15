---
schema_version: "2.0.0"
id: "tech:gdscript"
record_revision: 2
kind: "language"
name: "GDScript"
aliases: []
summary: "Gradually typed, indentation-based scripting language built into Godot Engine for writing game logic, scenes, and editor tooling."
primary_category: "foundations"
subcategory: "languages"
tags: ["open-source", "typed", "cross-platform", "runtime"]
maintainer: {name: "Godot Engine community", type: "community", url: "https://godotengine.org/"}
links:
  official_site: "https://godotengine.org/"
  documentation: "https://docs.godotengine.org/en/stable/tutorials/scripting/gdscript/gdscript_basics.html"
  repository: "https://github.com/godotengine/godot"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT-licensed as part of Godot Engine.", status: "verified", evidence_ids: ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["GDScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Built into Godot Engine; the language ships with the engine rather than as a standalone runtime."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "unversioned", latest_stable: null, lts: null, tracked_majors: [{major: "0", status: "current", released_at: null}]}
fit:
  use_when:
    - statement: "You write gameplay, UI, and tooling scripts inside Godot Engine and want tight scene-tree integration."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a general-purpose language outside Godot, or a language with a large non-game ecosystem; Python or C# fit better there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Deep Godot scene and signal integration versus a language usable only inside one engine."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:godot", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "GDScript is the built-in scripting language of Godot Engine, tightly integrated with its scene tree.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:python", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "GDScript uses Python-like indentation and syntax but is independent from Python and tied to Godot.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:lua"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are embeddable scripting languages; GDScript is built into Godot scenes and editor tooling while Lua is embedded host-side for extensibility."
    status: "conditional"
    evidence_ids: ["ev-003"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Scripts run with engine privileges inside the editor and exported game; only run project code you trust."}
evidence:
  - {"id": "ev-001", "claim": "The godotengine/godot repository LICENSE states Godot Engine, including GDScript, is distributed under the MIT license.", "source_url": "https://github.com/godotengine/godot/blob/master/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Godot documentation describes GDScript as a high-level, gradually typed language built for Godot with indentation-based syntax.", "source_url": "https://docs.godotengine.org/en/stable/tutorials/scripting/gdscript/gdscript_basics.html", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official Lua site describes Lua as a powerful, efficient, lightweight, embeddable scripting language.", source_url: "https://www.lua.org/about.html", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
unknowns:
  - "The exact latest Godot Engine version paired with GDScript was not recorded; check the Godot documentation for your release."
  - "Whether your project relies on static GDScript typing features beyond dynamically typed Variants was not recorded."
spec:
  paradigms: ["object-oriented", "imperative"]
  typing_discipline: "gradual"
  memory_model: "Reference-counted Variant data and engine-managed Objects"
  execution_modes: ["compiled", "interpreted"]
  standard_body: null
  package_ecosystems: []
  interop_targets: ["C++ via GDExtension"]
  edition_or_spec: null
---

# GDScript

## Overview
GDScript is a high-level, object-oriented, imperative and gradually typed language designed specifically for Godot Engine. Files are classes attached to nodes in the scene tree, and language features such as signals, typed arrays, and exported properties are wired directly into the editor. It is independent from Python despite a similar indentation-based syntax.

## When to use
- You write gameplay, UI, and tooling scripts inside Godot Engine and want tight scene-tree integration.

## When to avoid
- You need a general-purpose language outside Godot, or a language with a large non-game ecosystem; Python or C# fit better there.

## Installation and setup
GDScript ships with Godot Engine; install Godot from godotengine.org or your distribution and verify the editor runs:
```bash
godot --version
# create a project, then add a .gd script to a node
```

## Configuration and usage
A minimal GDScript node script with a typed variable and a signal handler:
```gdscript
extends Node

@export var speed: float = 120.0

func _ready() -> void:
	print("Hello from GDScript")

func _process(delta: float) -> void:
	position.x += speed * delta
```

## Limitations and trade-offs
- GDScript runs only inside Godot Engine, so logic cannot be reused in non-Godot applications without a rewrite.
- Static typing is gradual: untyped Variants lose the compile-time optimisation that typed code receives.
- Deep Godot scene and signal integration versus a language usable only inside one engine.

## Security and trust
- Scripts run with engine privileges inside the editor and exported game; only run project code you trust.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- GDScript is versioned by the Godot Engine release you use; pin the engine version for a project.
- Features such as typed arrays and @export annotations arrived in Godot 4.x; check the docs for your engine branch.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The godotengine/godot repository LICENSE states Godot Engine, including GDScript, is distributed under the MIT license. | github.com/godotengine/godot/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | Godot documentation describes GDScript as a high-level, gradually typed language built for Godot with indentation-based syntax. | docs.godotengine.org/en/stable/tutorials/scripting/gdscript/gdscript_basics.html | 2026-12-11 |

**Unknowns:** The exact latest Godot Engine version paired with GDScript was not recorded; check the Godot documentation for your release. Whether your project relies on static GDScript typing features beyond dynamically typed Variants was not recorded.
