---
schema_version: "2.0.0"
id: "tech:polly"
record_revision: 2
kind: "library"
name: "Polly"
aliases: []
summary: ".NET resilience library expressing retry, circuit breaker, timeout, bulkhead, and fallback policies around transient-fault-prone operations."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "distributed-systems"]
maintainer:
  name: "App vNext"
  type: "community"
  url: "https://github.com/App-vNext/Polly"
external_ids:
  github_repo: "App-vNext/Polly"
  purl: "pkg:nuget/Polly"
links:
  official_site: "https://www.pollydocs.org/"
  documentation: "https://www.pollydocs.org/strategies/index.html"
  repository: "https://github.com/App-vNext/Polly"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/App-vNext/Polly/security/advisories"
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause open-source .NET library; the downstream services it protects are operated and billed separately."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["C#"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "8.9.1"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: null
    - major: '2'
      status: unknown
      released_at: null
    - major: '3'
      status: unknown
      released_at: null
    - major: '4'
      status: unknown
      released_at: null
    - major: '5'
      status: unknown
      released_at: null
    - major: '6'
      status: unknown
      released_at: null
    - major: '7'
      status: unknown
      released_at: null
    - major: '8'
      status: current
      released_at: null
fit:
  use_when:
    - {statement: "A .NET service calls transient-fault-prone dependencies and needs composable retry, circuit breaker, timeout, or fallback policies.", evidence_ids: ["ev-002"]}
    - {statement: "You want one resilience pipeline API shared by HTTP clients, queues, and other external calls in a .NET process.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "The operation is non-idempotent or retries would duplicate side effects without deduplication or idempotency keys.", evidence_ids: ["ev-002"]}
    - {statement: "Failures are deterministic (bad input, auth) rather than transient; fix the cause instead of retrying.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Unified resilience pipelines standardise transient-fault handling, at the cost of tuning budgets, jitter, and failure classification per dependency.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:dotnet-runtime", relation: "requires", conditions: "Polly is a .NET library distributed via NuGet and referenced from .NET applications.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:aspnet-core", relation: "works_with", conditions: "Polly pipelines commonly wrap outbound HTTP and service calls made from ASP.NET Core applications.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:nuget", relation: "works_with", conditions: "Polly is distributed as a NuGet package for .NET applications.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "NuGet"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Polly executes retry/circuit logic in-process around caller code; bound total retry time, classify non-transient failures, and never retry non-idempotent writes blindly."
lock_in:
  level: "low"
  notes: "BSD-3-Clause library; policy composition is portable in concept, while pipeline wiring is .NET-specific."
evidence:
  - {id: "ev-001", claim: "The App-vNext/Polly repository LICENSE file publishes Polly under the BSD 3-Clause License.", source_url: "https://github.com/App-vNext/Polly", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Polly documentation describes the .NET resilience library and policies such as retry, circuit breaker, timeout, bulkhead, and fallback.", source_url: "https://www.pollydocs.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official App-vNext/Polly release 8.9.1 confirms latest stable version 8.9.1.","source_url":"https://github.com/App-vNext/Polly/releases/tag/8.9.1","source_tier":"tier1_official_primary","version_scope":"8.9.1","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official App-vNext/Polly releases page publishes the 8.x release history used for tracked majors.'
    source_url: https://github.com/App-vNext/Polly/releases
    source_tier: tier1_official_primary
    version_scope: 8.x
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Polly version was not verified in this revision; versions.latest_stable is intentionally null."
  - "Migration differences between Polly major versions and Microsoft.Extensions.Http.Resilience integration guidance were not verified in this record."
spec:
  package_ecosystem: "NuGet"
  package_name: "Polly"
  install_command: "dotnet add package Polly"
  module_formats: ["nuget package"]
  runtime_requirements: ".NET runtime"
  tree_shakeable: null
  typescript_types: null
  zero_dependencies: false
---

# Polly

## Overview
Polly is a .NET resilience and transient-fault-handling library. Developers compose policies such as retry, circuit breaker, timeout, bulkhead isolation, and fallback around operations that call remote services or otherwise fail transiently.

## When to use
- .NET services calling external APIs, queues, or stores that fail transiently under load or network faults.
- Teams wanting one composable resilience pipeline reused across outbound calls.

## When to avoid
- Non-idempotent operations without deduplication, where a retry can duplicate charges, orders, or messages.
- Deterministic failures (validation, auth) that retries cannot fix.

## Installation and setup
```bash
dotnet add package Polly
```

## Configuration and usage
Compose a retry pipeline with jittered backoff:

```csharp
var pipeline = new ResiliencePipelineBuilder()
    .AddRetry(new RetryStrategyOptions
    {
        MaxRetryAttempts = 3,
        BackoffType = DelayBackoffType.Exponential,
        UseJitter = true,
    })
    .Build();

await pipeline.ExecuteAsync(async ct => await CallDownstreamAsync(ct), CancellationToken.None);
```

## Limitations and trade-offs
- Retries amplify load during outages; cap attempts, total time, and concurrency per dependency.
- Misclassified failures (retrying 4xx/auth errors) hide bugs and waste budget — classify explicitly.

## Security and trust
- Polly runs in-process around caller code; it grants no credentials itself.
- Bound retry budgets and circuit-breaker thresholds so a failing downstream cannot exhaust caller resources.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin from official release notes and check major-version migration guidance before upgrading.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | BSD-3-Clause license in the official repository | https://github.com/App-vNext/Polly | 2026-12-11 |
| `ev-002` | Official docs describe resilience policies in .NET | https://www.pollydocs.org/ | 2026-12-11 |

**Unknowns:** Exact latest stable Polly version was not verified in this revision; versions.latest_stable is intentionally null. Migration differences between Polly major versions and Microsoft.Extensions.Http.Resilience integration guidance were not verified in this record.
