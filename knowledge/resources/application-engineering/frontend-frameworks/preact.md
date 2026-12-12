---
schema_version: "2.0.0"
id: "tech:preact"
record_revision: 1
kind: "library"
name: "Preact"
aliases: ["Preact.js"]
summary: "Fast 3 kB alternative to React with the same component model and hooks, using a small virtual DOM core compatible with most React tooling."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source", "javascript", "typescript", "frontend", "performance"]
maintainer:
  name: "Preact Team"
  type: "community"
  url: "https://preactjs.com"
external_ids:
  context7_id: "/preactjs/preact"
  npm_package: "preact"
  purl: "pkg:npm/preact"
  github_repo: "preactjs/preact"
links:
  official_site: "https://preactjs.com"
  documentation: "https://preactjs.com/guide/v10/getting-started"
  repository: "https://github.com/preactjs/preact"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "11.3.0"
  tracked_majors: [{"major": "11", "status": "current", "released_at": "2026-09-30"}]
  lts: null
  tracked_majors: [{"major": "11", "status": "current", "released_at": "2026-09-30"}]
fit:
  use_when:
    - {statement: "You need React-like components and hooks in a size-sensitive widget or embedded app where a smaller runtime matters.", evidence_ids: ["ev-002"]}
    - {statement: "You want to reuse React-oriented tooling through compatibility aliases while shipping less JavaScript.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You depend on React-only features such as React Server Components or concurrent rendering internals.", evidence_ids: ["ev-002"]}
    - {statement: "Your team needs the largest first-party React ecosystem without compatibility-layer risk.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "The smaller core omits some React APIs, so libraries must target Preact compatibility explicitly.", evidence_ids: ["ev-002"]}
    - {statement: "Compatibility aliases can hide subtle behavioural differences between Preact and React.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "alternative_to", status: "verified", conditions: "Drop-in sized alternative for teams wanting React-like components with a smaller runtime.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Preact escapes interpolated text by default; sanitize HTML before using any innerHTML-style rendering path."
evidence:
  - {id: "ev-001", claim: "Preact is distributed under the MIT License in the preactjs/preact repository on GitHub.", source_url: "https://github.com/preactjs/preact/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official documentation for Preact describes its purpose, installation, and core APIs at the official site.", source_url: "https://preactjs.com/guide/v10/getting-started", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms preact latest stable version 11.3.0 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/preact","source_tier":"tier2_registry_advisory","version_scope":"11.3.0","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (11) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/preact", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Tracked majors (11) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/preact", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
unknowns:
  - "Latest stable exact patch version was not pinned in this record: Exact latest stable patch version at review time."
spec:
  package_ecosystem: "npm"
  package_name: "preact"
  install_command: "npm install preact"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# Preact

## Overview
Preact is a fast, lightweight virtual DOM library offering a React-like component and hooks model with a much smaller core. It targets browsers directly and can render to DOM, strings, or custom renderers through its extendable architecture.

## When to use
- You need React-like components and hooks in a size-sensitive widget or embedded app where a smaller runtime matters.
- You want to reuse React-oriented tooling through compatibility aliases while shipping less JavaScript.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- You depend on React-only features such as React Server Components or concurrent rendering internals.
- Your team needs the largest first-party React ecosystem without compatibility-layer risk.

## Installation and setup
```bash
npm install preact
```

## Configuration and usage
```tsx
import { render } from "preact";

function Hello() {
  return <p>Hello from Preact</p>;
}

render(<Hello />, document.body);
```

## Limitations and trade-offs
- The smaller core omits some React APIs, so libraries must target Preact compatibility explicitly.
- Compatibility aliases can hide subtle behavioural differences between Preact and React.
- Some React ecosystem packages assume React internals and fail or need aliasing workarounds under Preact.
- Server Components and React-specific concurrent features are outside Preact's core scope.

## Security and trust
- Preact escapes interpolated text by default; sanitize HTML before using any innerHTML-style rendering path.
- Keep preact and any React compatibility aliases patched via the official GitHub Security Advisories.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Latest stable patch was not pinned in this record; Preact follows semantic versioning on the 10.x line documented at preactjs.com.
- Exact latest-stable patch versions are not pinned in this record where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | MIT license in official repository | preactjs/preact LICENSE | 2026-12-11 |
| `ev-002` | Official documentation and core API description | https://preactjs.com/guide/v10/getting-started | 2026-12-11 |

**Unknowns:** Latest stable exact patch version was not pinned in this record: Exact latest stable patch version at review time.
