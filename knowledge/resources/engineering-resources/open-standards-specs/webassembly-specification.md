---
schema_version: "2.0.0"
id: "resource:webassembly-specification"
record_revision: 2
kind: "engineering_resource"
name: "WebAssembly specification"
aliases: ["WebAssembly", "Wasm spec", "WebAssembly spec"]
summary: "Formal specification of the WebAssembly core instruction set, binary and text formats, validation, and execution semantics, with a reference interpreter and test suite."
primary_category: "engineering-resources"
subcategory: "open-standards-specs"
tags: ["open-standard", "webassembly", "reference", "compiler"]
maintainer:
  name: "WebAssembly contributors"
  type: "community"
  url: "https://github.com/WebAssembly"
external_ids:
  github_repo: "WebAssembly/spec"
links:
  official_site: "https://webassembly.github.io/spec/"
  documentation: "https://webassembly.github.io/spec/core/"
  repository: "https://github.com/WebAssembly/spec"
  changelog: null
license:
  spdx: LicenseRef-W3C-Software-and-Document-License
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 licensed specification; official site publishes browser and PDF versions of the WebAssembly specification free to read."
  status: "unknown"
  evidence_ids: ["ev-004"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Apache-2.0 specification source with free browser and PDF editions.
platforms: ["wasm", "cross-platform", "browser"]
software_status:
  state: "active"
  note: "Core WebAssembly specification with reference interpreter and official test suite, published in formatted form online."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.0"
  tracked_majors:
    - major: "3"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "You implement or embed a WebAssembly engine, compiler target, or validator and must match validation and execution semantics.", evidence_ids: ["ev-001"]}
    - {statement: "You run conformance tests against the official WebAssembly test suite for a runtime or toolchain.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You need a host environment API (browser JS, WASI, or embedding calls); the core specification defines the ISA layer and embedding documents complement it.", evidence_ids: ["ev-002"]}
    - {statement: "You only consume compiled Wasm modules from a stable engine; implement against engine documentation and target a declared spec version instead.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Portable, formally specified bytecode with conformance tests, traded against host-interface gaps that embedding specifications must fill.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:wasmtime", relation: "works_with", conditions: "Wasmtime is a runtime that executes WebAssembly modules; module producers/validators target the core specification semantics.", status: "conditional", evidence_ids: ["ev-001"]}
  - {target_id: "tech:nodejs", relation: "integrates_with", conditions: "Node.js embeds a WebAssembly engine that executes modules conforming to the core specification.", status: "conditional", evidence_ids: ["ev-001"]}
  - {target_id: "tech:wasmer", relation: "works_with", conditions: "Wasmer is a WebAssembly runtime that executes modules targeting the core specification semantics.", status: "conditional", evidence_ids: ["ev-001"]}
security:
  execution_model: "static_reference"
  permissions_required: []
  trust_notes: "The core spec's memory model does not make unsafe-language modules safe inside their own linear memory; validate untrusted modules and impose resource limits in hosts."
evidence:
  - {id: "ev-001", claim: "The official WebAssembly/spec repository holds sources for the WebAssembly specification, a reference interpreter, and the official test suite.", source_url: "https://github.com/WebAssembly/spec", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The formatted core specification defines structure, types, instructions, validation, execution, and binary/text formats for WebAssembly.", source_url: "https://webassembly.github.io/spec/core/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 3.0 confirmed via Official WebAssembly core specification page header: 'WebAssembly 3.0 (2026-12-11)' / 'Release 3.0'; repo tag wg-3.0. (accessed 2026-12-12).", "source_url": "https://webassembly.github.io/spec/core/", "source_tier": "tier1_official_primary", "version_scope": "3.0", "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://github.com/WebAssembly/spec). WebAssembly/spec LICENSE fetched via GitHub MCP is the Apache License, and the official spec site offers browser and PDF…","source_url":"https://github.com/WebAssembly/spec","source_tier":"tier1_official_primary","version_scope":null,"observed_at":"2026-12-14"}
  - id: "ev-005"
    claim: "Official LICENSE file in WebAssembly/spec directs readers to per-directory licence files, including the W3C Software and Document Notice and License for document/ and specification/."
    source_url: "https://raw.githubusercontent.com/WebAssembly/spec/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact licence expression for specification text, reference interpreter, and tests was not pinned for this record on 2026-12-11; confirm in the repository before redistributing spec text."
  - "Latest stable specification version was not pinned for this record; declare the WebAssembly version your producers and runtimes target."
spec:
  resource_subtype: "open_standard"
  format: "Core specification (structure, types, instructions, validation, execution, binary/text formats) with reference interpreter and conformance test suite"
  intended_audience: "Runtime/engine implementers, compiler and language-tooling engineers, host embedders"
  standard_body: "WebAssembly Community Group"
  spec_version: null
  last_major_update: null
---

# WebAssembly specification
## Overview
The WebAssembly specification defines a portable binary instruction set for a stack-based virtual machine, covering the core instruction set, binary encoding, validation, execution semantics, and a textual representation. The official repository holds the specification sources, a reference interpreter, and the official test suite, with a formatted version published online. The core document concerns the ISA layer of WebAssembly; embedding environments such as the web use complementary API specifications.

## When to use
- You implement or embed a WebAssembly engine, compiler target, or validator and must match validation and execution semantics.
- You run conformance tests against the official WebAssembly test suite for a runtime or toolchain.

## When to avoid
- You need a host environment API (browser JS, WASI, or embedding calls); the core specification defines the ISA layer and embedding documents complement it.
- You only consume compiled Wasm modules from a stable engine; implement against engine documentation and target a declared spec version instead.

## Installation and setup
Nothing to install for the specification itself; read the formatted spec online, or clone the repository for the reference interpreter and test suite:

```bash
git clone https://github.com/WebAssembly/spec.git
cd spec
ls
```

Confirm build/run instructions for the reference interpreter in the repository for your pinned revision.

## Configuration and usage
Target a declared spec version from producers, validators, and runtimes. A minimal module in the textual format shows the core model — typed functions over linear-memory values:

```wat
(module
  (func (export "add") (param i32 i32) (result i32)
    local.get 0
    local.get 1
    i32.add))
```

Validation must reject ill-typed modules before execution; hosts then supply imports/resources according to the embedding layer they implement.

## Limitations and trade-offs
- Core semantics say nothing about host interaction: imports, capabilities, and system access come from embedding specifications/APIs, not the core ISA.
- Conformance requires more than running examples: validation, numerics edge cases, and resource exhaustion behaviour need the full test suite.
- Spec evolution means producers and runtimes must declare target versions rather than assuming one universal WebAssembly.

## Security and trust
- Treat Wasm modules as untrusted code: validate before execution and enforce fuel/memory/time limits in the host.
- Remember the sandbox protects the host, not a module from itself — unsafe languages can corrupt their own linear memory.
- Grant host imports/capabilities least-privilege per module; never expose host APIs by default.

## Version notes
- No numbered latest_stable spec version is recorded; declare the WebAssembly version your producers and runtimes target.
- Licence expression was not pinned in this record; verify against the repository notices before redistributing spec text or tests.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official WebAssembly spec repository, interpreter, and tests | github.com | 2026-12-11 |
| `ev-002` | Formatted core WebAssembly specification | webassembly.github.io | 2026-12-11 |

**Unknowns:** Exact licence expression for specification text, reference interpreter, and tests was not pinned for this record on 2026-12-11; confirm in the repository before redistributing spec text. Latest stable specification version was not pinned for this record; declare the WebAssembly version your producers and runtimes target.
