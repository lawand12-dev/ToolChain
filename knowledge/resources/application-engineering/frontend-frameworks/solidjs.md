---
schema_version: 2.0.0
id: tech:solidjs
record_revision: 1
kind: framework
name: SolidJS
aliases:
- solid-js
- solid
summary: Fine-grained reactive UI framework compiling JSX to direct DOM updates with signals and no virtual DOM, aimed at predictable high performance.
primary_category: application-engineering
subcategory: frontend-frameworks
tags:
- open-source
- javascript
- typescript
- frontend
- state-management
- compiler
maintainer:
  name: SolidJS Community
  type: community
  url: https://solidjs.com
external_ids:
  npm_package: solid-js
  purl: pkg:npm/solid-js
  github_repo: solidjs/solid
  context7_id: /solidjs/solid
links:
  official_site: https://solidjs.com
  documentation: https://www.solidjs.com/tutorial
  repository: https://github.com/solidjs/solid
  changelog: https://github.com/solidjs/solid/releases
  security_advisories: https://github.com/solidjs/solid/security/advisories
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT open-source framework with no paid edition.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- windows
- browser
languages:
- TypeScript
- JavaScript
software_status:
  state: active
  replaced_by: null
  note: Actively maintained in the open with the 2.0 line; solid-js 2.0.5 verified on 2026-12-11.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 2.0.5
  lts: null
  tracked_majors:
  - major: '2'
    status: current
    released_at: '2026-12-06'
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You need predictable, near-native UI update performance for data-heavy interfaces and dislike virtual-DOM overhead.
    evidence_ids:
    - ev-002
  - statement: You want React-like JSX ergonomics with fine-grained signals instead of component re-renders.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need a large hiring pool and mature meta-framework ecosystem today; React and Vue have far deeper tooling and SSR options.
    evidence_ids:
    - ev-002
  - statement: Your app relies on features that only exist as React-specific libraries with no Solid port.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Excellent runtime performance and small mental model for reactivity, traded against a smaller ecosystem and fewer production meta-frameworks.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:typescript
  relation: works_with
  source_version_range: '>=2.0'
  target_version_range: null
  conditions: Solid JSX templates are type-checked through TypeScript support in solid-js and the Vite plugin.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:vite
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: The official Solid Vite tooling compiles Solid JSX during development and production builds.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:react
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: React is the mainstream alternative when ecosystem depth matters more than fine-grained reactivity.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required:
  - browser_process
  - workspace_read_write
  trust_notes: Compiled output runs in the browser at runtime; pin solid-js and any compiler plugins, and audit third-party packages loaded from npm.
evidence:
- id: ev-001
  claim: SolidJS solid-js v2.0.5 is published on GitHub in the solidjs/solid repository under the MIT License.
  source_url: https://github.com/solidjs/solid/releases/tag/solid-js@2.0.5
  source_tier: tier1_official_primary
  version_scope: 2.0.5
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Solid tutorials describe fine-grained reactivity with signals, effects, and JSX components without a virtual DOM.
  source_url: https://www.solidjs.com/tutorial
  source_tier: tier1_official_primary
  version_scope: 2.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: The LICENSE file in the solidjs/solid repository is the MIT License text.
  source_url: https://github.com/solidjs/solid/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: 2.0.5
  observed_at: '2026-12-11'
unknowns:
- Which 1.x-to-2.0 migration breaks were introduced for community plugins should be checked in the 2.0.5 release notes before upgrading large apps.
spec:
  domain: frontend_ui_framework
  primary_languages:
  - TypeScript
  - JavaScript
  rendering_or_execution_model: Compile-time JSX to fine-grained DOM updates driven by signals; no virtual DOM diffing
  install_command: npm install solid-js@2.0.5
  routing_model: null
  deployment_targets:
  - browser
  - static_cdn
  built_in_capabilities:
  - signals_reactivity
  - fine_grained_dom_updates
  - jsx_components
  - control_flow_primitives
  - no_virtual_dom
  starter_cli: npx degit solidjs/templates/ts my-app
---


# SolidJS

## Overview
SolidJS is an MIT-licensed UI framework that compiles JSX components to direct, fine-grained DOM updates driven by signals. There is no virtual DOM: when a signal changes, only the DOM nodes subscribed to it update. The 2.0 line keeps the signals-first programming model that Solid is known for.

## When to use
- Performance-sensitive interfaces (editors, dashboards, real-time tables) where re-render overhead is measurable.
- Teams that want JSX and component structure without virtual-DOM diffing semantics.
- Embedding reactive islands into otherwise server-rendered or static pages.

## When to avoid
- Products that need a mature full-stack meta-framework with SSR, file routing, and server actions today.
- Teams whose component library of choice is React-only with no Solid equivalent.

## Installation and setup
Install the pinned framework package and scaffold with the official Vite template:

```bash
npm install solid-js@2.0.5
npm create vite@latest my-app -- --template solid-ts
cd my-app && npm install && npm run dev
```

## Configuration and usage
Create a signal and read it in JSX; effects re-run only when the signals they read change:

```tsx
import { createSignal, createEffect } from 'solid-js';

function Counter() {
  const [count, setCount] = createSignal(0);
  createEffect(() => console.log('count is', count()));
  return <button onClick={() => setCount(count() + 1)}>Count: {count()}</button>;
}
```
Render lists with the `For` control-flow primitive instead of mapping to a plain array:
```tsx
import { For } from 'solid-js';

const items = () => ['alpha', 'beta', 'gamma'];

<ul>
  <For each={items()}>{(item) => <li>{item}</li>}</For>
</ul>
```

## Limitations and trade-offs
- The ecosystem is much smaller than React's: component libraries, devtools, and docs are thinner, and some ports lag upstream.
- Fine-grained updates assume you read signals inside JSX/tracking scopes; reading them outside silently loses reactivity.
- Solid 2.0 is a new major line, so verify plugin and library compatibility against 2.0.5 before migrating a 1.x app.

## Security and trust
- Solid code executes in the browser; treat any third-party Solid package like other npm dependencies and pin versions in the lockfile.
- Avoid evaluating untrusted strings as JSX/templates at runtime; Solid's compile-time model means templates should be built, not fetched.

## Version notes
- `solid-js@2.0.5` is the latest verified stable framework release as of 2026-12-11 (monorepo release train published 2026-12-06).
- Pin `solid-js` together with `vite-plugin-solid`; compiler and runtime versions must move together.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | SolidJS solid-js v2.0.5 is published on GitHub in the solidjs/solid repository under the MIT License. | https://github.com/solidjs/solid/releases/tag/solid-js@2.0.5 | 2026-12-11 |
| `ev-002` | Official Solid tutorials describe fine-grained reactivity with signals, effects, and JSX components without a virtual DOM. | https://www.solidjs.com/tutorial | 2026-12-11 |
| `ev-003` | The LICENSE file in the solidjs/solid repository is the MIT License text. | https://github.com/solidjs/solid/blob/main/LICENSE | 2026-12-11 |

**Unknowns:** Which 1.x-to-2.0 migration breaks were introduced for community plugins should be checked in the 2.0.5 release notes before upgrading large apps.
