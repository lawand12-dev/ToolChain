---
schema_version: "2.0.0"
id: "tech:inertia"
record_revision: 1
kind: "library"
name: "Inertia.js"
aliases: ["Inertia"]
summary: "Library for building single-page apps from server-driven monoliths by serving page props and components over Inertia requests without REST APIs."
primary_category: "application-engineering"
subcategory: "fullstack-frameworks"
tags: ["open-source", "frontend", "fullstack", "javascript", "typescript", "routing"]
maintainer: {name: "Inertia.js Contributors", type: "community", url: "https://inertiajs.com"}
external_ids: {github_repo: "inertiajs/inertiajs"}
links: {official_site: "https://inertiajs.com", documentation: "https://inertiajs.com/docs", repository: "https://github.com/inertiajs/inertiajs", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source client and server adapters; hosting costs are separate."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud", "browser"]
languages: ["JavaScript", "TypeScript", "PHP"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 3.11.0
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2023-01-14"
    - major: '2'
      status: unknown
      released_at: "2024-12-13"
    - major: '3'
      status: current
      released_at: "2026-03-25"
fit:
  use_when:
    - {statement: "Your Laravel (or other supported backend) monolith wants an SPA frontend without building and versioning a separate REST API.", evidence_ids: ["ev-002"]}
    - {statement: "Controllers should return page components with props over Inertia visits, preserving server routing and redirects.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Multiple independent clients (mobile, third parties) need a public API contract separate from page rendering.", evidence_ids: ["ev-002"]}
    - {statement: "Your backend framework has no maintained Inertia server adapter or your frontend is not React, Vue, or Svelte.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Inertia removes API-layer duplication, but ties page payloads to Inertia protocol versions across server and client adapters.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:laravel", relation: "works_with", status: "conditional", conditions: "Inertia maintains an official Laravel server adapter used in most Inertia examples.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:react", relation: "works_with", status: "conditional", conditions: "The official React client adapter renders Inertia pages as React components.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:vue", relation: "works_with", status: "conditional", conditions: "The official Vue client adapter renders Inertia pages as Vue components.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["network_socket", "browser_dom_access"]
  trust_notes: "Inertia page props are server-rendered data: authorize and shape props server-side, keep CSRF protection on posts, and patch client adapters."
evidence:
  - {id: "ev-001", claim: "Inertia.js client libraries are distributed under the MIT License in the inertiajs/inertiajs repository on GitHub.", source_url: "https://github.com/inertiajs/inertiajs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Inertia documentation covers server adapters, client apps for React/Vue/Svelte, visits, props, forms, and versioning.", source_url: "https://inertiajs.com/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:inertia: versions.latest_stable (source: https://registry.npmjs.org/%40inertiajs%2Freact).'
    source_url: https://registry.npmjs.org/%40inertiajs%2Freact
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable Inertia major and patch were not verified in this revision; check the official Inertia releases."
  - "Community server-adapter maturity per backend framework was not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "@inertiajs/react"
  install_command: "npm install @inertiajs/react"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# Inertia.js

## Overview
Inertia.js lets developers build single-page applications from server-driven monoliths. Controllers return Inertia responses naming a page component and its props; the client adapter swaps components over Inertia visits without a separate REST API layer, while routing and redirects stay server-side.

## When to use
- Laravel or other supported-backend monoliths wanting an SPA frontend.
- Apps that prefer controller-returned page props over REST endpoint versioning.

## When to avoid
- Public or multi-client APIs needing a stable independent contract.
- Backends without a maintained Inertia server adapter.

## Installation and setup
Install a server adapter (Laravel shown) and a client adapter (React shown):

```bash
composer require inertiajs/inertia-laravel
npm install @inertiajs/react
```

## Configuration and usage
Return an Inertia page from a Laravel controller:

```php
<?php
namespace App\Http\Controllers;
use Inertia\Inertia;
class UsersController
{
    public function index()
    {
        return Inertia::render('Users', ['users' => User::query()->active()->orderBy('name')->get(['id', 'name', 'email'])]);
    }
}
```

Boot the React client with `createInertiaApp`, resolving page components by name from `./Pages/${name}.tsx` and rendering via `createRoot(el)`.

## Limitations and trade-offs
- Page props couple frontend and backend release cycles to Inertia protocol versions.
- Independent mobile or third-party clients still need a separate API.
- Server adapters vary in maturity outside the official Laravel path.

## Security and trust
- Inertia page props are server-rendered data: authorize and shape props server-side, keep CSRF protection on posts, and patch client adapters.
- Never include secrets or other tenants' records in page props.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Inertia client and server adapters version together per major; pin adapter pairs, follow upgrade guides, and see Unknowns for exact patches.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Inertia.js client libraries are distributed under the MIT License in the inertiajs/inertiajs repository on GitHub. | https://github.com/inertiajs/inertiajs | 2026-12-11 |
| `ev-002` | Official Inertia documentation covers server adapters, client apps for React/Vue/Svelte, visits, props, forms, and versioning. | https://inertiajs.com/docs | 2026-12-11 |

**Unknowns:** Exact latest stable Inertia major and patch were not verified in this revision; check the official Inertia releases. Community server-adapter maturity per backend framework was not pinned in this revision.
