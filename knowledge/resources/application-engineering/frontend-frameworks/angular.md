---
schema_version: 2.0.0
id: tech:angular
record_revision: 1
kind: framework
name: Angular
aliases:
- '@angular/core'
summary: Google's TypeScript framework for large web applications, with component templates, signals-based reactivity, dependency injection, routing, and forms.
primary_category: application-engineering
subcategory: frontend-frameworks
tags:
- open-source
- typescript
- javascript
- frontend
- components
maintainer:
  name: Google
  type: company
  url: https://angular.dev
external_ids:
  npm_package: '@angular/core'
  purl: pkg:npm/%40angular/core
  github_repo: angular/angular
  context7_id: /angular/angular
links:
  official_site: https://angular.dev
  documentation: https://angular.dev/tutorials
  repository: https://github.com/angular/angular
  changelog: https://github.com/angular/angular/releases
  security_advisories: https://github.com/angular/angular/security/advisories
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT open-source framework; no paid edition required for the framework itself.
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
  note: Actively maintained by Google with regular major releases; v22.3.3 verified on 2026-12-11.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 22.3.3
  lts: null
  tracked_majors:
  - major: '22'
    status: current
    released_at: '2026-12-09'
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You build a large, long-lived single-page application and want opinionated structure, DI, routing, and forms instead of assembling many libraries yourself.
    evidence_ids:
    - ev-002
  - statement: Your team wants signals-based reactivity and build-time template checking in TypeScript across a big codebase.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You only need a small embeddable widget or library where a full framework runtime and build tooling are heavier than needed.
    evidence_ids:
    - ev-002
  - statement: You prefer unopinionated, composable libraries and JSX composition over a batteries-included framework.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Opinionated structure scales teams well but adds framework lock-in and a steeper learning curve than lighter alternatives.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:typescript
  relation: works_with
  source_version_range: '>=22'
  target_version_range: null
  conditions: Angular is developed in TypeScript and its templates are type-checked against TypeScript types.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:react
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: React is a composable UI library alternative when you do not want an opinionated full framework.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:vue
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Vue is a progressive-framework alternative with a gentler adoption path than Angular.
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
  trust_notes: Generated bundles run in the browser; always consume @angular/* packages from the npm registry at pinned versions and review third-party dependencies in node_modules.
evidence:
- id: ev-001
  claim: Angular v22.3.3 is published by Google on GitHub under the MIT License.
  source_url: https://github.com/angular/angular/releases/tag/v22.3.3
  source_tier: tier1_official_primary
  version_scope: 22.3.3
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Angular tutorials describe building applications with standalone components, templates, signals, and dependency injection.
  source_url: https://angular.dev/tutorials
  source_tier: tier1_official_primary
  version_scope: 22.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: The Angular LICENSE file in the angular/angular repository is the MIT License text.
  source_url: https://github.com/angular/angular/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: 22.3.3
  observed_at: '2026-12-11'
unknowns:
- The exact TypeScript version range required by Angular 22.3.3 should be confirmed in its package peer dependencies before upgrading an existing workspace.
spec:
  domain: frontend_web_framework
  primary_languages:
  - TypeScript
  - JavaScript
  rendering_or_execution_model: Component templates compiled ahead of time to efficient DOM instructions, with optional server-side rendering via Angular SSR
  install_command: npm install @angular/core@22.3.3 @angular/common@22.3.3
  routing_model: official_angular_router_package
  deployment_targets:
  - browser
  - static_cdn
  - node_ssr
  built_in_capabilities:
  - standalone_components
  - signals_reactivity
  - dependency_injection
  - reactive_forms
  - http_client
  - angular_ssr
  starter_cli: npm init @angular@22.3.3
---


# Angular

## Overview
Angular is Google's MIT-licensed TypeScript framework for building large web applications. It combines component templates compiled ahead of time, signals-based reactivity, a built-in dependency-injection container, an official router, reactive forms, and an HTTP client. Version 22 ships standalone components as the default authoring model and optional server-side rendering (SSR) for initial HTML.

## When to use
- Large single-page applications maintained for years by multiple teams that benefit from consistent structure and conventions.
- Enterprise dashboards and admin consoles needing routing, forms, guards, and typed HTTP services out of the box.
- Server-rendered or prerendered pages where Angular SSR matters more than the smallest client bundle.

## When to avoid
- Small marketing pages or embeddable widgets where Astro, plain Svelte, or Vue gives the same result with less framework.
- Teams that strongly prefer JSX-style rendering with React and its ecosystem over Angular templates.

## Installation and setup
Scaffold a new Angular 22 application with the Angular CLI, or add the pinned framework packages to an existing project:

```bash
npm install @angular/core@22.3.3 @angular/common@22.3.3 @angular/platform-browser@22.3.3
npm init @angular@22.3.3 my-app
cd my-app && npm start
```

## Configuration and usage
Bootstrap a standalone root component in `src/main.ts`; routing and HTTP are opt-in providers rather than required modules:

```typescript
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, {
  providers: [provideRouter([]), provideHttpClient()],
}).catch((err) => console.error(err));
```
Use signals for local state and templates stay declarative (standalone style):
```typescript
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  template: `<button (click)="count.update((n) => n + 1)">Count: {{ count() }}</button>`,
})
export class CounterComponent {
  protected readonly count = signal(0);
}
```

## Limitations and trade-offs
- Angular's opinionated CLI-driven structure speeds onboarding but makes unconventional layouts (microfrontends, library widgets) more work.
- Template language is a subset of TypeScript/HTML; logic that does not fit must move into the component class.
- Major versions arrive on a fast cadence, so plan periodic upgrades rather than skipping many majors.

## Security and trust
- Generation-time code (schematics, CLI) runs locally with workspace write access only in trusted repositories.
- Ship only production builds; development builds expose extra debugging surface.

## Version notes
- `v22.3.3` is the latest verified stable release as of 2026-12-11 (GitHub release published 2026-12-09).
- Keep `@angular/*` packages version-aligned; the CLI errors on mismatched framework package versions.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Angular v22.3.3 is published by Google on GitHub under the MIT License. | https://github.com/angular/angular/releases/tag/v22.3.3 | 2026-12-11 |
| `ev-002` | Official Angular tutorials describe building applications with standalone components, templates, signals, and dependency injection. | https://angular.dev/tutorials | 2026-12-11 |
| `ev-003` | The Angular LICENSE file in the angular/angular repository is the MIT License text. | https://github.com/angular/angular/blob/main/LICENSE | 2026-12-11 |

**Unknowns:** The exact TypeScript version range required by Angular 22.3.3 should be confirmed in its package peer dependencies before upgrading an existing workspace.
