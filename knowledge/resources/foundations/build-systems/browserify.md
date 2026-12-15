---
schema_version: "2.0.0"
id: "tech:browserify"
record_revision: 2
kind: "runtime_toolchain"
name: "Browserify"
aliases: []
summary: "Node tool bundling CommonJS modules for the browser, exposing npm packages to browser code through a readable require() graph."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["bundler", "javascript", "cli-first", "frontend", "open-source"]
maintainer: {"name": "Browserify community", "type": "community", "url": "https://browserify.org/"}
external_ids: {"github_repo": "browserify/browserify"}
links:
  official_site: "https://browserify.org/"
  documentation: "https://github.com/browserify/browserify/blob/HEAD/readme.markdown"
  repository: "https://github.com/browserify/browserify"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT-licensed open-source bundling tool.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["JavaScript"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Browserify is a mature, widely cached tool; development is slow as webpack/esbuild dominate new builds."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"17.0.1","lts":null,"tracked_majors":[{"major":"13","status":"eol","released_at":"2016-05-06"},{"major":"15","status":"eol","released_at":"2018-01-11","snapshot_path":"knowledge/versions/tech-browserify/15.md","migration_url":"https://api.github.com/repos/browserify/browserify/releases?per_page=100&page=1"},{"major":"16","status":"unknown","released_at":"2018-04-11"},{"major":"17","status":"current","released_at":"2020-10-10"}]}
fit:
  use_when:
    - statement: "You maintain a legacy browser bundle built on Browserify transforms and the CommonJS require graph."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You start a new bundle needing tree-shaking, ESM, or fast dev servers; webpack, Vite, or esbuild fit better."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Simple CommonJS-to-browser bundling versus an aging transform ecosystem and no modern module graph."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:webpack", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Webpack bundles ESM and CommonJS with a large plugin ecosystem; Browserify wraps Node-style require for browsers.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:esbuild", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both bundle JavaScript for the browser; Browserify uses the CommonJS require graph while esbuild targets ESM and speed.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Browserify reuses the Node.js CommonJS module conventions and many npm packages unchanged.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Browserify transforms execute build-time Node code from local packages; pin versions and review any custom transforms."}
evidence:
  - {"id": "ev-001", "claim": "The browserify/browserify repository LICENSE states Browserify is distributed under the MIT license.", "source_url": "https://github.com/browserify/browserify", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Browserify presents itself as letting you require modules in the browser by bundling Node-style packages for browser use.", "source_url": "https://browserify.org/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 17.0.1 confirmed via Official browserify/browserify GitHub latest release tag v17.0.1; npm browserify latest 17.0.1 agrees. (accessed 2026-12-12).", "source_url": "https://github.com/browserify/browserify/releases/tag/v17.0.1", "source_tier": "tier1_official_primary", "version_scope": "17.0.1", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official browserify/browserify releases page publishes the Browserify release history used for tracked majors."
    source_url: "https://github.com/browserify/browserify/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official browserify/browserify releases page lists versioned Browserify releases across maintained majors."
    source_url: "https://github.com/browserify/browserify/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable Browserify release was not recorded; check browserify.org before pinning transforms."
  - "Which Browserify transforms your legacy bundle depends on was not recorded."
spec:
  role: "bundler"
  target_languages: ["JavaScript"]
  install_methods: ["npm"]
  supported_specs: ["CommonJS modules", "Browserify transforms"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64"]
---

# Browserify

## Overview
Browserify lets browser code use the Node.js `require()` style: it walks the CommonJS dependency graph from an entry file, applies optional transforms, and emits one browser bundle. It made npm packages usable in browsers before webpack and esbuild existed. Modern projects usually choose webpack, Vite, or esbuild, but Browserify remains in countless legacy pipelines and cached build environments.

## When to use
- You maintain a legacy browser bundle built on Browserify transforms and the CommonJS require graph.
- Legacy browser bundles already built with Browserify transforms and CommonJS entry points.

## When to avoid
- You start a new bundle needing tree-shaking, ESM, or fast dev servers; webpack, Vite, or esbuild fit better.
- New front ends needing ESM, tree-shaking, code splitting, or fast incremental dev servers.

## Installation and setup
Install Browserify locally with npm and bundle an entry file:
```bash
npm install --save-dev browserify
npx browserify app/main.js -o bundle.js
```

## Configuration and usage
Use CommonJS requires in the entry file (`app/main.js`):
```javascript
var shout = require('./shout');

document.body.textContent = shout('Hello from Browserify');
```

## Limitations and trade-offs
- Transforms are the ecosystem: without the right transform, modern syntax and assets will not bundle.
- No native ESM or tree-shaking; bundles typically ship more code than webpack or esbuild outputs.
- Simple CommonJS-to-browser bundling versus an aging transform ecosystem and no modern module graph.

## Security and trust
- Transforms run Node code at build time; only use transforms from pinned, reviewed packages.
- Ship minified production bundles and pin the whole dependency lockfile for reproducible builds.

## Version notes
- Browserify releases are mature 16.x/17.x lines; exact latest release was not recorded.
- Treat Browserify as legacy infrastructure: freeze versions rather than chasing new releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The browserify/browserify repository LICENSE states Browserify is distributed under the MIT license. | github.com/browserify/browserify | 2026-12-11 |
| `ev-002` | Browserify presents itself as letting you require modules in the browser by bundling Node-style packages for browser use. | browserify.org/ | 2026-12-11 |

**Unknowns:** The exact latest stable Browserify release was not recorded; check browserify.org before pinning transforms. Which Browserify transforms your legacy bundle depends on was not recorded.
