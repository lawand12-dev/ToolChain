---
schema_version: "2.0.0"
id: "tech:toxiproxy"
record_revision: 2
kind: "developer_tool"
name: "Toxiproxy"
aliases: ["shopify-toxiproxy"]
summary: "Toxiproxy is Shopify's tool for simulating network conditions and failures by proxying TCP connections and applying toxins such as latency, jitter, timeouts, and packet loss."
primary_category: "quality-security"
subcategory: "chaos-engineering"
tags: ["open-source", "go", "testing", "cli-first", "local-first", "distributed-systems", "observability"]
maintainer:
  name: "Shopify"
  type: "company"
  url: "https://github.com/Shopify/toxiproxy"
external_ids:
  github_repo: "Shopify/toxiproxy"
links:
  official_site: null
  documentation: https://github.com/shopify/toxiproxy
  repository: "https://github.com/Shopify/toxiproxy"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/Shopify/toxiproxy/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source network-fault proxy tool."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "toxiproxy-server + CLI/API manage proxies/toxins; client libraries integrate tests (Go/Ruby/Python ecosystem)."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.13.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2015-01-07"
    - major: '2'
      status: current
      released_at: "2016-04-25"
fit:
  use_when:
    - statement: "A service team wants local/CI simulation of latency, timeouts, and broken connections between test client and upstream dependencies."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Kubernetes-wide fault programmes (Chaos Mesh/Litmus) or authorised-use-external chaos; Toxiproxy simulates your own test traffic only."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Simple, precise TCP-level fault injection in dev/CI, balanced against proxy hop and single-host scope limits."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:chaos-mesh"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Toxiproxy local TCP toxins with Chaos Mesh cluster-wide network faults."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:go"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Toxiproxy server/client libraries are implemented in Go (with ports in other languages)."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:gremlin"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Toxiproxy's local proxy latency/jitter/timeout toxins with Gremlin's managed multi-environment fault injection."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["local_network_proxy", "outbound_network"]
  trust_notes: "AUTHORIZED/STAGING ONLY: Toxiproxy alters traffic between your test client and upstreams; run only against staging/local services you control, never to degrade third-party/production traffic."
evidence:
  - id: "ev-001"
    claim: "Toxiproxy is released on GitHub under the MIT license."
    source_url: "https://github.com/Shopify/toxiproxy"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "The Toxiproxy README/documentation describes proxies, toxins (latency/jitter/timeout), server and CLI usage."
    source_url: "https://github.com/Shopify/toxiproxy#readme"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms Shopify/toxiproxy latest stable version 2.13.0 (accessed 2026-12-12)."
    source_url: https://github.com/Shopify/toxiproxy/releases/tag/v2.13.0
    source_tier: tier2_registry_advisory
    version_scope: "2.13.0"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:toxiproxy: links.documentation (source: https://github.com/Shopify/toxiproxy).'
    source_url: https://github.com/Shopify/toxiproxy
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:toxiproxy: versions.tracked_majors (source: https://github.com/Shopify/toxiproxy/releases).'
    source_url: https://github.com/Shopify/toxiproxy/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable Toxiproxy version was not pinned in this entry; check GitHub releases before pinning."
  - "Client library maturity varies by language; verify the client you import."
spec:
  interface: "cli"
  install_methods: ["binary_release", "docker", "go_install"]
  primary_workflows: ["network_fault_simulation", "resilience_testing"]
  config_files: ["toxiproxy-cli commands", "API proxy definitions"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Toxiproxy

## Overview
Toxiproxy is a toolkit for simulating network conditions and failures. It sits between a test client and an upstream service as a TCP proxy; operators add "toxins" such as latency, jitter, bandwidth limits, timeouts, and connection resets to specific proxies via CLI/API, letting tests verify timeouts, retries, and degradation behaviour locally and in CI.

## When to use
- Integration tests asserting client timeouts/retries under injected latency or dropped connections.
- Local development against flaky dependencies without touching real networks.

## When to avoid
- Cluster-wide Kubernetes fault campaigns; Chaos Mesh/LitmusChaos target that scope.
- Pointing Toxiproxy at third-party or production traffic you do not control.

## Installation and setup
Install the server and CLI (or run Docker):

```bash
go install github.com/Shopify/toxiproxy/v2/cmd/toxiproxy-server@latest
toxiproxy-server -h
```

## Configuration and usage
Create a proxy and add a latency toxin via CLI:

```
toxiproxy-cli create api-proxy -l 127.0.0.1:26379 -u 127.0.0.1:6379
toxiproxy-cli tox add -n latency -t latency -a latency=1000 api-proxy
# point tests at 127.0.0.1:26379; remove toxin when done
```

Toggle toxins in test setup/teardown so suites always restore a healthy path.

## Limitations and trade-offs
- Adds a proxy hop: timing results include Toxiproxy overhead and single-host networking only.
- Toxins act on TCP streams; application-level faults need app/test doubles too.

## Security and trust
- AUTHORIZED/STAGING ONLY: only proxy traffic to services you own/control in test environments.
- Do not leave toxins enabled after tests; a forgotten latency toxin looks like a real outage.

## Version notes
- Toxiproxy releases are infrequent relative to client libraries; pin server+client versions together.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Toxiproxy is released on GitHub under the MIT license. | https://github.com/Shopify/toxiproxy | 2026-12-11 |
| `ev-002` | The Toxiproxy README/documentation describes proxies, toxins (latency/jitter/timeout), server and CLI usage. | https://github.com/Shopify/toxiproxy#readme | 2026-12-11 |

**Unknowns:** Exact latest stable Toxiproxy version was not pinned in this entry; check GitHub releases before pinning. Client library maturity varies by language; verify the client you import.
