---
schema_version: "2.0.0"
id: "tech:hermes"
record_revision: 2
kind: "runtime_toolchain"
name: "Hermes"
aliases: []
summary: "Optimised JavaScript engine from Meta designed to run React Native applications with fast startup, small memory footprint, and ahead-of-time bytecode."
primary_category: "foundations"
subcategory: "runtimes"
tags: ["open-source", "javascript", "runtime", "mobile", "performance", "cross-platform"]
maintainer: {"name": "Meta", "type": "company", "url": "https://www.meta.com"}
external_ids: {"github_repo": "facebook/hermes"}
links:
  official_site: "https://hermes-engine.facebook.com/"
  documentation: "https://facebook.github.io/hermes/docs/"
  repository: "https://github.com/facebook/hermes"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT-licensed open-source engine.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "android", "ios", "cross-platform"]
languages: ["JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Default JS engine in React Native; compiles JavaScript to bytecode ahead of time for mobile CPUs."
verification: {"status": "partially_verified", "last_verified_at": '2026-12-15', "review_interval_days": 180}
versions: {"scheme": "semver", "latest_stable": "0.13.0", "lts": null, "tracked_majors": [{major: "0", status: "current", released_at: "2019-07-06"}]}
fit:
  use_when:
    - statement: "You ship React Native apps and want faster startup and lower memory on mid-range Android devices than a JIT engine provides."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You run server-side Node workloads needing JIT peaks, full Node APIs, or V8-specific tooling that Hermes deliberately does not target."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Mobile startup/memory efficiency versus lower peak throughput than V8 JIT and a React-Native-focused feature surface."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:react-native", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Hermes is the JavaScript engine bundled with React Native for Android and iOS applications.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:nodejs", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both execute JavaScript, but Node uses V8 with a JIT for servers while Hermes precompiles for mobile React Native.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:cmake"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Building Hermes from source uses CMake (with Ninja, or a Visual Studio generator on Windows)."
    status: "verified"
    evidence_ids: ["ev-005"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Hermes executes app JavaScript locally; keep React Native/Hermes patched and audit bundled JS dependencies like any runtime."}
evidence:
  - {"id": "ev-001", "claim": "The facebook/hermes repository LICENSE states Hermes is distributed under the MIT License.", "source_url": "https://github.com/facebook/hermes/blob/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Hermes documentation describes Hermes as a JavaScript engine optimised for React Native startup time and memory footprint.", "source_url": "https://facebook.github.io/hermes/docs/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official meta/hermes release v0.13.0 publishes version 0.13.0 (canonical org is meta; facebook/hermes redirects there)."
    source_url: "https://github.com/meta/hermes/releases/tag/v0.13.0"
    source_tier: "tier1_official_primary"
    version_scope: "0.13.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official meta/hermes releases page publishes the 0.x release history (canonical org meta; facebook/hermes redirects there)."
    source_url: "https://github.com/meta/hermes/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Hermes README states building Hermes assumes cmake and Ninja support and shows cmake -S hermes -B build commands."
    source_url: "https://github.com/meta/hermes/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable Hermes release was not recorded; check facebook.github.io/hermes/releases before pinning an engine version."
spec:
  role: "runtime"
  target_languages: ["JavaScript"]
  install_methods: ["build_from_source", "react_native_bundled"]
  supported_specs: ["ECMAScript (Hermes subset)", "Hermes bytecode"]
  native_targets: ["android-arm64", "ios-arm64", "linux-x64", "darwin-arm64"]
---

# Hermes

## Overview
Hermes is Meta's JavaScript engine built specifically for React Native. Instead of JIT-compiling on device, it compiles JavaScript to compact bytecode ahead of time, cutting app startup time and memory use on low-powered Android phones. It is the default engine in modern React Native and implements a growing ECMAScript subset tuned for mobile app code.

## When to use
- You ship React Native apps and want faster startup and lower memory on mid-range Android devices than a JIT engine provides.
- React Native Android/iOS apps, especially on mid-range devices where JIT warm-up hurts startup.

## When to avoid
- You run server-side Node workloads needing JIT peaks, full Node APIs, or V8-specific tooling that Hermes deliberately does not target.
- Server or desktop JavaScript where V8/SpiderMonkey JIT throughput and ecosystem fit better.

## Installation and setup
Build Hermes from source (or use the React Native bundled engine):
```bash
git clone https://github.com/facebook/hermes.git
cmake -S hermes -B hermes/build -DCMAKE_BUILD_TYPE=Release
cmake --build hermes/build -j
```

## Configuration and usage
Run a script with the built `hermes` binary:
```javascript
print("Hello from Hermes");
```

## Limitations and trade-offs
- Hermes optimises startup and memory, not peak JIT throughput, so compute-heavy JS can lag V8.
- ECMAScript feature coverage trails V8; some syntax/APIs need transpilation even for React Native targets.
- Mobile startup/memory efficiency versus lower peak throughput than V8 JIT and a React-Native-focused feature surface.

## Security and trust
- Hermes runs application JavaScript with app privileges; audit bundled JS and keep the engine updated with React Native releases.
- Disable remote debugging endpoints in production builds; Hermes inspector exposure is a common mobile footgun.

## Version notes
- Hermes releases track React Native versions; the exact latest stable engine release was not recorded (see unknowns).
- Upgrade Hermes via React Native upgrades rather than pinning standalone engine builds for mobile apps.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The facebook/hermes repository LICENSE states Hermes is distributed under the MIT License. | github.com/facebook/hermes/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official Hermes documentation describes Hermes as a JavaScript engine optimised for React Native startup time and memory footprint. | facebook.github.io/hermes/docs/ | 2026-12-11 |

**Unknowns:** The exact latest stable Hermes release was not recorded; check facebook.github.io/hermes/releases before pinning an engine version.
