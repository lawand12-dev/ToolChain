---
schema_version: "2.0.0"
id: "tech:chakracore"
record_revision: 2
kind: "runtime_toolchain"
name: "ChakraCore"
aliases: []
summary: "Archived Microsoft JavaScript engine from EdgeHTML that embedded in applications via a C API before development ceased."
primary_category: "foundations"
subcategory: "runtimes"
tags: [javascript, runtime, embedded, cross-platform, open-source]
maintainer: {"name": "Microsoft", "type": "company", "url": "https://github.com/chakra-core/ChakraCore"}
external_ids: {"github_repo": "chakra-core/ChakraCore"}
links:
  official_site: null
  documentation: "https://github.com/chakra-core/ChakraCore/blob/HEAD/README.md"
  repository: "https://github.com/chakra-core/ChakraCore"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT-licensed open-source engine; upstream development has ceased.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: [linux, macos, windows, cross-platform]
languages: ["JavaScript"]
software_status:
  state: "archived"
  replaced_by: null
  note: "Upstream project archived after Microsoft ended development; do not start new embeddings without a maintenance plan."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: semver, latest_stable: "1.11.24", lts: null, tracked_majors: [{major: "1", status: "current", released_at: "2016-08-24"}]}
fit:
  use_when:
    - statement: "You maintain a legacy product already embedding ChakraCore and must keep its frozen engine building and patched locally."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You start anything new: use maintained engines such as V8, SpiderMonkey, or JavaScriptCore instead."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "A once-modern JIT engine with C API versus unmaintained upstream with no security fixes guaranteed."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:v8", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "V8 is the maintained high-performance engine used by Chrome and Node.js.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:spidermonkey", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "SpiderMonkey is Mozilla maintained embeddable engine alternative to the archived ChakraCore.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:javascriptcore", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "JavaScriptCore is the maintained WebKit embeddable engine alternative to the archived ChakraCore.", "status": "conditional", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Archived engine has no guaranteed upstream fixes; isolate embedded scripts and plan migration to a maintained engine."}
evidence:
  - {"id": "ev-001", "claim": "The chakra-core/ChakraCore repository states its code is licensed under the MIT License.", "source_url": "https://github.com/chakra-core/ChakraCore", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The ChakraCore repository describes a JavaScript engine with a C API compilable for x64 on Linux, macOS, and Windows.", "source_url": "https://github.com/chakra-core/ChakraCore", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Official chakra-core/ChakraCore release v1.11.24 publishes ChakraCore version 1.11.24.", "source_url": "https://github.com/chakra-core/ChakraCore/releases/tag/v1.11.24", "source_tier": "tier1_official_primary", "version_scope": "1.11.24", "observed_at": "2026-12-15"}
  - id: "ev-004"
    claim: "Official chakra-core/ChakraCore releases page publishes the ChakraCore release history used for tracked majors."
    source_url: "https://github.com/chakra-core/ChakraCore/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest ChakraCore release was not recorded; check the repository before pinning."
  - "No upstream security maintenance is guaranteed since development ceased; backport status was not recorded."
spec:
  role: "runtime"
  target_languages: ["JavaScript"]
  install_methods: ["source_build", "embedded_via_c_api"]
  supported_specs: ["ECMAScript (ES6 era)"]
  native_targets: ["linux-x64", "darwin-x64", "windows-x64"]
---

# ChakraCore

## Overview
ChakraCore was Microsoft open-sourcing the JavaScript engine from EdgeHTML, with a C embedding API for adding JavaScript to C/C++ projects on Linux, macOS, and Windows. Its JIT pipeline once powered Edge and embedded hosts. Microsoft ended development and archived the project, so the code survives only as a frozen base that existing embedders must carry themselves.

## When to use
- You maintain a legacy product already embedding ChakraCore and must keep its frozen engine building and patched locally.
- Maintaining an existing embedding that already depends on ChakraCore APIs and behaviours.

## When to avoid
- You start anything new: use maintained engines such as V8, SpiderMonkey, or JavaScriptCore instead.
- Any new embedding or product where security fixes, modern ECMAScript, and community support matter.

## Installation and setup
Build the frozen source tree locally (upstream is archived, so pin the exact commit):
```bash
git clone https://github.com/chakra-core/ChakraCore
cd ChakraCore
./build.sh
./out/Release/ch --version || true
```

## Configuration and usage
Run a script with the bundled `ch` shell:
```javascript
print("Hello from ChakraCore");
```

## Limitations and trade-offs
- No upstream maintenance: engine bugs and security issues are yours to patch.
- Modern ECMAScript and platform support stopped at the archived snapshot.
- A once-modern JIT engine with C API versus unmaintained upstream with no security fixes guaranteed.

## Security and trust
- Unpatched archived engines accumulate known vulnerabilities; isolate embedded scripts from untrusted input.
- Fork and pin the exact commit you audit; do not track an unmaintained trunk.

## Version notes
- ChakraCore is frozen at its archived snapshot; no latest_stable is recorded.
- Plan migration to V8, SpiderMonkey, or JavaScriptCore rather than extending the fork indefinitely.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The chakra-core/ChakraCore repository states its code is licensed under the MIT License. | github.com/chakra-core/ChakraCore | 2026-12-11 |
| `ev-002` | The ChakraCore repository describes a JavaScript engine with a C API compilable for x64 on Linux, macOS, and Windows. | github.com/chakra-core/ChakraCore | 2026-12-11 |

**Unknowns:** The exact latest ChakraCore release was not recorded; check the repository before pinning. No upstream security maintenance is guaranteed since development ceased; backport status was not recorded.
