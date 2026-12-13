---
schema_version: "2.0.0"
id: "tech:msw"
record_revision: 1
kind: "library"
name: "MSW"
aliases: ["mock service worker"]
summary: "API mocking library that intercepts requests at the network layer in browsers and Node, giving frontend and integration tests deterministic mocked APIs."
primary_category: "developer-tools"
subcategory: "api-dev-clients"
tags: ["open-source", "testing", "api-client", "typescript", "javascript"]
maintainer:
  name: "mswjs contributors"
  type: "community"
  url: "https://mswjs.io"
external_ids:
  context7_id: "/mswjs/msw"
  github_repo: "mswjs/msw"
links:
  official_site: "https://mswjs.io"
  documentation: "https://mswjs.io/docs/"
  repository: "https://github.com/mswjs/msw"
  changelog: "https://github.com/mswjs/msw/releases"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source testing library."
  status: "verified"
platforms: ["browser", "linux", "macos", "windows"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  note: "Intercepts via Service Worker (browser) or request interception (Node) so app code keeps calling real URLs."
verification:
  status: "verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.0.10"
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2018-11-18"
    - major: '1'
      status: unknown
      released_at: "2023-01-25"
    - major: '2'
      status: unknown
      released_at: "2023-10-23"
    - major: '3'
      status: current
      released_at: "2026-09-28"
fit:
  use_when:
    - {statement: "You unit/integration-test frontend code against deterministic mocked HTTP/GraphQL endpoints without a backend.", evidence_ids: ["ev-002"]}
    - {statement: "You develop UI against agreed API contracts before the backend exists, sharing handlers across dev and tests.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need to test the real backend's behaviour, persistence, or third-party webhooks end-to-end (use Bruno/Postman against a real server).", evidence_ids: ["ev-002"]}
    - {statement: "Your stack cannot run a Service Worker or Node interception (some non-web targets need other mocks).", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Mocks at the real network boundary your code already calls, traded against handler maintenance that must track API contracts.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:bruno", relation: "alternative_to", conditions: "Both test APIs from the developer side; MSW mocks endpoints inside app tests, Bruno sends real requests from a collection client.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: tech:cookie
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:tough-cookie
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:type-fest
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:yargs
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security:
  execution_model: "local_code"
  permissions_required: ["test_process_code", "network_interception_local"]
  trust_notes: "Mock handlers run inside your app/test processes; keep the service worker scoped to dev/test origins and never ship handlers with secrets to production."
evidence:
  - {id: "ev-001", claim: "The official mswjs/msw repository publishes MSW under the MIT licence.", source_url: "https://github.com/mswjs/msw", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official MSW documentation covers request handlers, browser/Node setup (`msw init`), and testing integration.", source_url: "https://mswjs.io/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms mswjs/msw latest stable version 3.0.10 (accessed 2026-12-12).","source_url":"https://github.com/mswjs/msw/releases/tag/v3.0.10","source_tier":"tier2_registry_advisory","version_scope":"3.0.10","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:msw: versions.tracked_majors (source: https://registry.npmjs.org/msw).'
    source_url: https://registry.npmjs.org/msw
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:cookie for tech:msw: npm registry dependencies of msw@3.0.10: ^2.0.2 (source: https://registry.npmjs.org/msw).'
    source_url: https://registry.npmjs.org/msw
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:tough-cookie for tech:msw: npm registry dependencies of msw@3.0.10: ^6.1.0 (source: https://registry.npmjs.org/msw).'
    source_url: https://registry.npmjs.org/msw
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:type-fest for tech:msw: npm registry dependencies of msw@3.0.10: ^5.5.0 (source: https://registry.npmjs.org/msw).'
    source_url: https://registry.npmjs.org/msw
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:yargs for tech:msw: npm registry dependencies of msw@3.0.10: ^18.2.0 (source: https://registry.npmjs.org/msw).'
    source_url: https://registry.npmjs.org/msw
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
  - "Exact handler API surface differs across MSW majors; pin the major your handlers were written against."
spec:
  package_ecosystem: "npm"
  package_name: "msw"
  install_command: "npm install -D msw"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# MSW

## Overview

MSW (Mock Service Worker) mocks APIs at the network layer: in browsers via a Service Worker, in Node via request interception. Application code keeps using real URLs and fetch/XHR; MSW handlers return deterministic responses. The same handlers serve local development and test suites (Vitest/Jest/Playwright).

## When to use

- You unit/integration-test frontend code against deterministic mocked HTTP/GraphQL endpoints without a backend.
- You develop UI against agreed API contracts before the backend exists, sharing handlers across dev and tests.

## When to avoid

- You need to test the real backend's behaviour, persistence, or third-party webhooks end-to-end (use Bruno/Postman against a real server).
- Your stack cannot run a Service Worker or Node interception (some non-web targets need other mocks).

## Installation and setup

Install MSW and generate the browser worker:

```bash
npm install -D msw
npx msw init public/
```

## Configuration and usage

Define handlers once and share them between dev and tests:

```typescript
import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';

export const handlers = [
  http.get('https://api.example.com/users', () =>
    HttpResponse.json([{ id: 1, name: 'Ada' }])),
];
export const server = setupServer(...handlers);
```

In tests: `server.listen()` in setup, `server.resetHandlers()` after each test, `server.close()` in teardown.

## Limitations and trade-offs

- Mocks can drift from the real API; contract tests against a real server remain necessary.
- Service Worker scope and HTTPS requirements shape browser setup (localhost is exempt).
- WebSocket and non-HTTP protocols need separate handling outside MSW's HTTP focus.

## Security and trust

- Never deploy mock workers/handlers to production with permissive responses; gate them by environment.
- Handlers are code: review shared handler packages like any test dependency and pin versions.

## Version notes

- Exact latest stable release was not pinned for this record; releases are published on GitHub (MIT).
- MSW v2 changed the handler API from `rest` to `http`; pin your major deliberately.

## Sources and unknowns

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MSW repository and MIT licence | github.com | 2026-12-11 |
| `ev-002` | Official MSW documentation | mswjs.io | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one. Exact handler API surface differs across MSW majors; pin the major your handlers were written against.
