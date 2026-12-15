---
schema_version: "2.0.0"
id: "tech:swoole"
record_revision: 2
kind: "framework"
name: "Swoole"
aliases: []
summary: "PHP coroutine-based async server and framework extension for building high-performance HTTP, WebSocket, and RPC services with long-lived worker processes."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "http-framework", "api-first", "performance", "runtime"]
maintainer: {name: "Swoole contributors", type: "community", url: "https://www.swoole.com"}
external_ids: {github_repo: "swoole/swoole-src"}
links: {official_site: "https://www.swoole.com", documentation: "https://wiki.swoole.com", repository: "https://github.com/swoole/swoole-src", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source PHP extension from swoole/swoole-src."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "cloud"]
languages: ["PHP"]
software_status:
  state: "active"
  replaced_by: null
  note: "Swoole keeps PHP workers resident; pin the extension and PHP versions together and test for state leakage between requests."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "6.3.1"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2017-01-09'
    - major: '2'
      status: eol
      released_at: '2016-12-02'
      snapshot_path: "knowledge/versions/tech-swoole/2.md"
      migration_url: "https://api.github.com/repos/swoole/swoole-src/releases?per_page=100&page=1"
    - major: '4'
      status: eol
      released_at: '2018-06-14'
      snapshot_path: "knowledge/versions/tech-swoole/4.md"
      migration_url: "https://api.github.com/repos/swoole/swoole-src/releases?per_page=100&page=1"
    - major: '5'
      status: unknown
      released_at: '2022-08-01'
    - major: '6'
      status: current
      released_at: '2024-12-16'
fit:
  use_when:
    - {statement: "You build high-concurrency PHP HTTP or WebSocket services and want resident coroutine workers.", evidence_ids: ["ev-002"]}
    - {statement: "Your PHP team needs connection pools, task workers, and async clients in one extension.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You run plain PHP-FPM request-per-process hosting and cannot operate long-lived servers.", evidence_ids: ["ev-002"]}
    - {statement: "Your team does not write PHP; Swoole applications and extensions are PHP.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Swoole removes per-request process startup in PHP, traded against long-lived-process state discipline and extension operations.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:php", relation: "requires", status: "verified", conditions: "Swoole is a PHP extension; applications using it are written in PHP.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:redis", relation: "works_with", status: "conditional", conditions: "Swoole apps commonly use coroutine-aware Redis clients and connection pools for shared state.", evidence_ids: ["ev-002"]}
  - target_id: "tech:nginx"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both serve HTTP requests; Swoole is a resident PHP coroutine application server while nginx is a general HTTP and reverse-proxy server commonly paired with PHP-FPM."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_listen", "persistent_storage"]
  trust_notes: "Swoole servers are network services: keep secrets in environment config, bound coroutine and connection-pool sizes, and never leak request state between coroutines."
evidence:
  - {id: "ev-001", claim: "The swoole/swoole-src repository distributes Swoole under the Apache-2.0 License.", source_url: "https://github.com/swoole/swoole-src", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Swoole documentation covers coroutine HTTP and WebSocket servers, task workers, and async clients for PHP.", source_url: "https://wiki.swoole.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official swoole/swoole-src GitHub release v6.3.1 confirms latest stable version 6.3.1.", source_url: "https://github.com/swoole/swoole-src/releases/tag/v6.3.1", source_tier: "tier1_official_primary", version_scope: "6.3.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official swoole/swoole-src GitHub releases page publishes the 6.x release history used for tracked majors."
    source_url: "https://github.com/swoole/swoole-src/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official swoole/swoole-src GitHub tags page lists released Swoole version tags."
    source_url: "https://github.com/swoole/swoole-src/tags"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official nginx site describes nginx (engine x) as an HTTP web server and reverse proxy."
    source_url: "https://nginx.org/en/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Swoole version was not pinned in this revision; check official Swoole releases."
  - "Exact supported PHP version range per Swoole release was not pinned; check the release you build."
spec:
  domain: "php_async_server_framework"
  primary_languages: ["PHP"]
  rendering_or_execution_model: "Coroutine-based PHP server processes handling HTTP, WebSocket, and RPC in resident workers"
  install_command: "pecl install swoole"
  routing_model: "event_and_coroutine_dispatch"
  deployment_targets: ["linux", "macos", "cloud"]
  built_in_capabilities: ["http_server", "websocket_server", "coroutines", "task_workers", "connection_pools"]
  starter_cli: null
---
# Swoole

## Overview
Swoole is a PHP extension that turns PHP into an async server.
Workers stay resident instead of starting per request.
Coroutines handle concurrent I/O without blocking threads.
It provides HTTP, WebSocket, and RPC server modes.
Task workers and connection pools cover background jobs and clients.
It suits long-lived PHP services, not shared-hosting scripts.

For evaluation, compare Swoole against the fit, licence, and platform conditions recorded in the frontmatter.
Recorded platforms are ["linux", "macos", "cloud"], with languages ["PHP"].
The decision usually turns on fit and operating cost rather than feature lists alone.

## When to use
- High-concurrency PHP APIs and WebSocket services.
- PHP teams needing resident workers and coroutine I/O.
- Services with shared connection pools for Redis or databases.
- Long-lived gateways that must hold many open connections.
- See the fit evidence IDs in the frontmatter for the documented basis.

- Recorded licence position: spdx: "Apache-2.0" (see the licence evidence in the frontmatter).
- Platform fit: ["linux", "macos", "cloud"] environments matching the languages listed above.

## When to avoid
- Shared hosting or PHP-FPM-only deployment models.
- Teams unwilling to audit resident-process state leaks.
- Simple CRUD sites where framework FPM hosting suffices.
- Non-PHP stacks with established async ecosystems.

- Environments outside the recorded platforms need a different record or companion tooling.
- Teams that cannot accept the unknowns listed at the end of this record should verify them first.

## Installation and setup
Install the extension with PECL, then enable it in PHP:

```bash
pecl install swoole
php -d extension=swoole -m | grep -i swoole
```

Pin the exact version you deploy and record it with your lockfile or deployment manifest.
Verify downloads or packages come from the official source linked in the frontmatter.
Test the pinned build in staging before promoting it to production.
- Record the installation source and version in your project documentation.
- Keep a clean-environment reinstall in your release checklist.

## Configuration and usage
Start a minimal HTTP server:

```php
<?php
$server = new Swoole\Http\Server("127.0.0.1", 9501);
$server->on("request", function ($request, $response) {
  $response->end("Hello from Swoole");
});
$server->start();
```
Run the server under your process supervisor in production.
Keep per-request data out of globals shared across coroutines.

- Keep secrets and credentials out of examples copied into production configuration.
- Re-test the pinned version after framework or runtime upgrades.
- Document the local setup so a second operator can reproduce the build.
Keep this example aligned with the pinned major documented in Version notes.

## Limitations and trade-offs
- Resident workers leak state if request data is cached carelessly.
- Extension and PHP versions must be built and pinned together.
- Debugging coroutine stacks differs from PHP-FPM debugging.
- Operational ownership of long-lived servers is required.

- Exact latest stable Swoole version was not pinned in this revision; check official Swoole releases.
- Exact supported PHP version range per Swoole release was not pinned; check the release you build.

## Security and trust
- Swoole servers listen on the network and hold credentials in memory.
- Keep API keys in environment config, never in code committed to git.
- Bound worker, coroutine, and pool sizes to avoid exhaustion.
- License claims are evidenced by ev-001; product claims by ev-002.

- Review the evidence links in the frontmatter before trusting licence or pricing claims.
- Re-check upstream advisories for the pinned version before each release.
- Treat the unknowns below as open checks, not as confirmed negatives.

## Version notes
- Extension releases track PHP versions closely.
- Pin PHP, Swoole, and framework versions as one set.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
- Rebuild the extension after PHP upgrades before deploying.

- Review this record before the 180-day verification interval elapses.
- Major migrations should be rehearsed on a copy of real configuration first.
- Exact latest-stable versions are intentionally not invented where unverified.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Swoole is Apache-2.0 software in swoole/swoole-src. | https://github.com/swoole/swoole-src | 2026-12-11 |
| `ev-002` | Swoole provides coroutine HTTP/WebSocket servers for PHP. | https://wiki.swoole.com/ | 2026-12-11 |

**Unknowns:** Exact latest stable Swoole version was not pinned in this revision; check official Swoole releases.
Exact supported PHP version range per Swoole release was not pinned; check the release you build.
