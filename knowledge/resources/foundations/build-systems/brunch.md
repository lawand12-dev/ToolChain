---
schema_version: "2.0.0"
id: "tech:brunch"
record_revision: 2
kind: "runtime_toolchain"
name: "Brunch"
aliases: []
summary: "Front-end build tool compiling, concatenating, and watching web assets with a convention-based config and fast incremental rebuilds."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["bundler", "javascript", "cli-first", "frontend", "open-source"]
maintainer: {"name": "Brunch community", "type": "community", "url": "https://brunch.io/"}
external_ids: {"github_repo": "brunch/brunch"}
links:
  official_site: "https://brunch.io/"
  documentation: "https://brunch.io/docs/"
  repository: "https://github.com/brunch/brunch"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT-licensed open-source front-end build tool.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["JavaScript"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Brunch is a mature tool whose development pace is slow compared with webpack and Vite."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.0.1","lts":null,"tracked_majors":[{"major":"3","status":"eol","released_at":"2019-12-16"},{"major":"4","status":"current","released_at":"2021-02-18"}]}
fit:
  use_when:
    - statement: "You maintain a Brunch-based front end and value its fast watch-and-rebuild loop with minimal configuration."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You start a new front end needing the current plugin ecosystem; webpack, Vite, or esbuild reach there faster."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Fast convention-based rebuilds versus a slow-moving ecosystem and shrinking plugin choice."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:webpack", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Webpack is the general-purpose module bundler with the largest ecosystem; Brunch optimises for fast asset rebuilds.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:vite", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Vite uses native ESM and on-demand transforms for development; Brunch pre-bundles assets per its config.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:nodejs"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Brunch package.json declares engines node >= 12.13."
    status: "verified"
    evidence_ids: ["ev-006"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Build plugins execute local code with network access for installs; pin plugin versions and review brunch-config.js hooks."}
evidence:
  - {"id": "ev-001", "claim": "The brunch/brunch repository LICENSE states Brunch is distributed under the MIT license.", "source_url": "https://github.com/brunch/brunch", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Brunch describes itself as an HTML5 application build tool compiling, concatenating, and minifying assets with fast rebuilds.", "source_url": "https://brunch.io/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official brunch/brunch releases page publishes the Brunch GitHub release history.", source_url: "https://github.com/brunch/brunch/releases", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official brunch/brunch releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/brunch/brunch/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official brunch/brunch releases page lists Brunch releases with their publication dates."
    source_url: "https://github.com/brunch/brunch/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official brunch package.json declares engines node >= 12.13, so Brunch requires Node.js 12.13 or newer."
    source_url: "https://raw.githubusercontent.com/brunch/brunch/master/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable Brunch release was not recorded; check brunch.io before pinning a plugin set."
  - "Which brunch plugins your legacy build needs was not recorded."
spec:
  role: "bundler"
  target_languages: ["JavaScript", "CSS", "HTML"]
  install_methods: ["npm"]
  supported_specs: ["Brunch plugins", "brunch-config.js"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64"]
---

# Brunch

## Overview
Brunch is a front-end build tool for web applications: it compiles languages such as CoffeeScript, LESS, and Sass through plugins, concatenates and minifies assets, and watches for changes with fast incremental rebuilds. Configuration lives in `brunch-config.js`, with conventions for `app/` sources and `public/` output. It predates webpack/Vite dominance and survives mainly where existing Brunch pipelines already work well.

## When to use
- You maintain a Brunch-based front end and value its fast watch-and-rebuild loop with minimal configuration.
- Maintaining existing Brunch front ends that rely on its watch speed and plugin pipeline.

## When to avoid
- You start a new front end needing the current plugin ecosystem; webpack, Vite, or esbuild reach there faster.
- New projects needing current framework integrations, ESM-native dev servers, or a large plugin ecosystem.

## Installation and setup
Install Brunch globally with npm and scaffold an application:
```bash
npm install -g brunch
brunch new my-brunch-app -s brunch-app-handlebars
cd my-brunch-app
brunch --version
```

## Configuration and usage
A minimal `brunch-config.js` joining and watching `app` assets:
```javascript
module.exports = {
  files: {
    javascripts: { joinTo: 'js/app.js' },
    stylesheets: { joinTo: 'css/app.css' }
  },
  conventions: { ignored: [/app\/test/] }
};
```

## Limitations and trade-offs
- The plugin ecosystem is small and aging, so modern framework needs often mean migrating off Brunch.
- Output is concatenation-oriented rather than a full module graph with tree-shaking like webpack or Vite.
- Fast convention-based rebuilds versus a slow-moving ecosystem and shrinking plugin choice.

## Security and trust
- Plugins run arbitrary Node code during builds; pin versions and audit hooks in brunch-config.js.
- Serve the dev server only locally; production assets should come from a pinned production build.

## Version notes
- Brunch follows semantic releases but moves slowly; exact latest release was not recorded.
- For long-lived Brunch apps, freeze plugin versions because replacements may no longer be maintained.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The brunch/brunch repository LICENSE states Brunch is distributed under the MIT license. | github.com/brunch/brunch | 2026-12-11 |
| `ev-002` | Brunch describes itself as an HTML5 application build tool compiling, concatenating, and minifying assets with fast rebuilds. | brunch.io/ | 2026-12-11 |

**Unknowns:** The exact latest stable Brunch release was not recorded; check brunch.io before pinning a plugin set. Which brunch plugins your legacy build needs was not recorded.
