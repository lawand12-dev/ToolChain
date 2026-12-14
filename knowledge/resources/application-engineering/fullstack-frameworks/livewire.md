---
schema_version: "2.0.0"
id: "tech:livewire"
record_revision: 1
kind: "library"
name: "Livewire (Laravel)"
aliases: ["Laravel Livewire"]
summary: "Full-stack Laravel library for building reactive interfaces with PHP components that update the DOM over AJAX without writing JavaScript."
primary_category: "application-engineering"
subcategory: "fullstack-frameworks"
tags: ["open-source", "fullstack", "frontend", "components", "ssr"]
maintainer: {name: "Livewire Contributors", type: "community", url: "https://livewire.laravel.com"}
external_ids: {github_repo: "livewire/livewire"}
links: {official_site: "https://livewire.laravel.com", documentation: "https://livewire.laravel.com/docs", repository: "https://github.com/livewire/livewire", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source library."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud", "browser"]
languages: ["PHP"]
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
  latest_stable: "4.4.12"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2019-04-15'
    - major: '1'
      status: eol
      released_at: '2020-02-26'
      snapshot_path: "knowledge/versions/tech-livewire/1.md"
      migration_url: "https://endoflife.date/api/v1/products/livewire/releases/1"
      eol_at: '2020-09-08'
    - major: '2'
      status: eol
      released_at: '2020-09-07'
      snapshot_path: "knowledge/versions/tech-livewire/2.md"
      migration_url: "https://endoflife.date/api/v1/products/livewire/releases/1"
      eol_at: '2023-08-20'
    - major: '3'
      status: supported
      released_at: '2023-08-24'
    - major: '4'
      status: current
      released_at: '2026-01-14'
fit:
  use_when:
    - {statement: "Your Laravel app needs reactive, searchable, or paginated interfaces driven from PHP components without a separate JavaScript build.", evidence_ids: ["ev-002"]}
    - {statement: "You want server-side state and validation in Livewire components rendered through Blade templates.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your frontend is a separate React/Vue SPA or you need fine-grained client-side interaction patterns Livewire does not target.", evidence_ids: ["ev-002"]}
    - {statement: "Your stack is not Laravel/PHP, where introducing Livewire would require adopting that runtime.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Livewire keeps interactivity in PHP and Blade, but each interaction is a server round-trip with Livewire request overhead.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:laravel", relation: "requires", status: "verified", conditions: "Livewire components run inside a Laravel application and use its routing, Blade, and session services.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:react", relation: "alternative_to", status: "conditional", conditions: "React builds client-side component UIs in JavaScript; Livewire drives reactive UIs from server-side PHP components.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "Packagist"
  openssf_scorecard: null
  permissions_required: ["network_socket", "browser_dom_access"]
  trust_notes: "Livewire component methods are server endpoints: authorize actions, validate properties with reset rules, and keep Laravel/Livewire patched."
evidence:
  - {id: "ev-001", claim: "Livewire is distributed under the MIT License in the livewire/livewire repository on GitHub.", source_url: "https://github.com/livewire/livewire", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Livewire documentation covers installation, components, wire:model bindings, actions, lifecycle hooks, and testing.", source_url: "https://livewire.laravel.com/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms livewire/livewire latest stable version 4.4.12 (accessed 2026-12-12).","source_url":"https://github.com/livewire/livewire/releases/tag/v4.4.12","source_tier":"tier2_registry_advisory","version_scope":"4.4.12","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:livewire: versions.tracked_majors (source: https://packagist.org/packages/livewire/livewire.json).'
    source_url: https://packagist.org/packages/livewire/livewire.json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://endoflife.date/api/v1/products/livewire/releases/1). endoflife.date product ''livewire'' (https://endoflife.date/api/v1/products/livewire), latest cycle ''4'', observed…'
    source_url: https://endoflife.date/api/v1/products/livewire/releases/1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://repo.packagist.org/p2/livewire/livewire.json). packagist versions: major 0 last published 2020-02-10; major 3 first published 2023-07-20; zero publishes since'
    source_url: https://repo.packagist.org/p2/livewire/livewire.json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable Livewire major and patch were not verified in this revision; check the official Livewire releases."
  - "Alpine.js integration specifics and version compatibility were not pinned in this revision."
spec:
  package_ecosystem: "Packagist"
  package_name: "livewire/livewire"
  install_command: "composer require livewire/livewire"
  module_formats: ["php", "blade"]
---

# Livewire (Laravel)

## Overview
Livewire is a full-stack framework library for Laravel that builds reactive interfaces from PHP components. Component state lives on the server, Blade views render the UI, and user interactions trigger Livewire requests that re-render targeted DOM without a bespoke JavaScript application.

## When to use
- Laravel admin panels, dashboards, forms, and tables needing interactivity.
- Teams that want reactive UI behaviour written in PHP and Blade.

## When to avoid
- Separate JavaScript SPA architectures with client-owned state.
- Non-Laravel stacks or highly client-side animation/interaction workloads.

## Installation and setup
Require Livewire in a Laravel application and publish assets:

```bash
composer require livewire/livewire
php artisan livewire:publish --assets
```

## Configuration and usage
A minimal stateful counter component (`app/Livewire/Counter.php`):

```php
<?php

namespace App\Livewire;

use Livewire\Component;

class Counter extends Component
{
    public int $count = 0;
    public function increment(): void { $this->count++; }
    public function render() { return view('livewire.counter'); }
}
```

The Blade view `livewire.counter` shows `{{ $count }}` and a `<button wire:click="increment">+</button>`.

## Limitations and trade-offs
- Every interaction is a server round-trip; chatty UIs need deliberate component design.
- Large component state can grow request payloads and re-render cost.
- JavaScript-first teams may find the PHP component model unfamiliar.

## Security and trust
- Livewire component methods are server endpoints: authorize actions, validate properties with reset rules, and keep Laravel/Livewire patched.
- Apply Laravel auth/policies inside components and never trust client-supplied property values.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Livewire majors track Laravel compatibility; pin both versions together, review upgrade guides, and see Unknowns for exact patches.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Livewire is distributed under the MIT License in the livewire/livewire repository on GitHub. | https://github.com/livewire/livewire | 2026-12-11 |
| `ev-002` | Official Livewire documentation covers installation, components, wire:model bindings, actions, lifecycle hooks, and testing. | https://livewire.laravel.com/docs | 2026-12-11 |

**Unknowns:** Exact latest stable Livewire major and patch were not verified in this revision; check the official Livewire releases. Alpine.js integration specifics and version compatibility were not pinned in this revision.
