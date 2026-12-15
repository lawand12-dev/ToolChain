---
schema_version: "2.0.0"
id: "tech:wiremock"
record_revision: 2
kind: "developer_tool"
name: "WireMock"
aliases: ["wiremock"]
summary: "HTTP mock server that stubs endpoints by URL, headers, and body matching, runs as a standalone daemon or Java library, and verifies interactions."
primary_category: "developer-tools"
subcategory: "api-dev-clients"
tags: ["open-source", "api-client", "testing", "java"]
maintainer:
  name: "Rod H/higham contributors (WireMock community)"
  type: "community"
  url: "https://wiremock.org"
external_ids:
  github_repo: "wiremock/wiremock"
links:
  official_site: "https://wiremock.org"
  documentation: "https://wiremock.org/docs/"
  repository: "https://github.com/wiremock/wiremock"
  changelog: "https://github.com/wiremock/wiremock/releases"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0-licensed open-source mock server and Java library."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["Java"]
software_status:
  state: "active"
  note: "Standalone server (JAR or Docker) plus Java test library; stubs are JSON mapping files or fluent Java DSL."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.13.2"
  tracked_majors:
    - major: '2'
      status: unknown
      released_at: "2021-12-02"
    - major: '3'
      status: current
      released_at: "2023-08-30"
fit:
  use_when:
    - {statement: "You integration-test services that call third-party HTTP APIs which are slow, costly, or unavailable in CI.", evidence_ids: ["ev-002"]}
    - {statement: "You need request verification (journal assertions), fault injection, or recorded stub playback for consumers.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your tests run in-browser/frontend code, where MSW intercepts closer to the app without a separate server process.", evidence_ids: ["ev-002"]}
    - {statement: "You need a GUI API client for manual exploration; Bruno/Postman fit that workflow better.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Programmable, verifiable HTTP stubs as a real server process, traded against operating an extra daemon in test environments.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:bruno", relation: "works_with", conditions: "Bruno collections can target WireMock stubs so API-client smoke tests run deterministically without external services.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:mockoon"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both mock HTTP APIs for testing; WireMock is a stubbing and verification server in the Java ecosystem while Mockoon is a local-first mock API builder with desktop and CLI apps."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "WireMock publishes an official Docker image documented for standalone container and Docker Compose use."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "network_service"
  permissions_required: ["network_listener", "filesystem_read_write"]
  trust_notes: "Bind WireMock to localhost in tests; stub/response files from untrusted repos are served content and should be reviewed."
evidence:
  - {id: "ev-001", claim: "The official wiremock/wiremock repository publishes WireMock under the Apache-2.0 licence.", source_url: "https://github.com/wiremock/wiremock", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official WireMock documentation covers stub mappings, matching, verification, standalone server, and Docker usage.", source_url: "https://wiremock.org/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official wiremock/wiremock release 3.13.2 confirms latest stable version 3.13.2.", source_url: "https://github.com/wiremock/wiremock/releases/tag/3.13.2", source_tier: "tier1_official_primary", version_scope: "3.13.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official wiremock/wiremock releases page publishes the 3.x release history used for tracked majors."
    source_url: "https://github.com/wiremock/wiremock/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Mockoon site describes Mockoon as a tool to create mock APIs locally, simulating real-world conditions and running headless mocks in CI/CD pipelines."
    source_url: "https://mockoon.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official WireMock documentation describes running WireMock in Docker, including the official wiremock/wiremock Docker image and Docker Compose usage."
    source_url: "https://wiremock.org/docs/docker/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
  - "WireMock 2.x (Java) and 3.x lines differ in packaging; confirm which line your pins use."
spec:
  interface: "daemon"
  install_methods: ["docker", "java_jar", "homebrew", "maven_dependency"]
  primary_workflows: ["http_stubbing", "request_verification", "fault_injection", "contract_testing"]
  config_files: ["mappings/*.json", "__files/"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# WireMock

## Overview

WireMock is an HTTP mock server: it listens on a port and returns stubbed responses matched by method, URL, headers, query, and body. Stubs can be JSON mapping files loaded by the standalone server (JAR or Docker image) or fluent Java code in tests. It also records a request journal for verification and supports delays and fault injection for resilience tests.

## When to use

- You integration-test services that call third-party HTTP APIs which are slow, costly, or unavailable in CI.
- You need request verification (journal assertions), fault injection, or recorded stub playback for consumers.

## When to avoid

- Your tests run in-browser/frontend code, where MSW intercepts closer to the app without a separate server process.
- You need a GUI API client for manual exploration; Bruno/Postman fit that workflow better.

## Installation and setup

Run the standalone server via Docker (or download the JAR):

```bash
docker run -it --rm -p 8080:8080 wiremock/wiremock:latest
curl http://localhost:8080/__admin/mappings
```

## Configuration and usage

Place a stub mapping in `mappings/users.json` (loaded with `--root-dir` or volume-mounted):

```json
{
  "request": { "method": "GET", "url": "/users/1" },
  "response": {
    "status": 200,
    "jsonBody": { "id": 1, "name": "Ada" },
    "headers": { "Content-Type": "application/json" }
  }
}
```

Point the service under test at `http://localhost:8080`; assert interactions via `GET /__admin/requests` or the Java verification API.

## Limitations and trade-offs

- A separate daemon process to run in CI (fine via Docker/testcontainers, friction in bare scripts).
- Stubs drift from provider APIs like any mock; pair with contract tests against the real provider.
- JSON mapping maintenance grows with endpoint count; generate stubs from specs where possible.

## Security and trust

- Bind to localhost by default; an exposed WireMock admin API lets anyone rewrite stubs on that host.
- Response bodies in `__files/` are served verbatim — never store real credentials or captured production payloads in stubs.

## Version notes

- Exact latest stable release was not pinned for this record; releases are published on GitHub (Apache-2.0).
- Check whether your pin is 2.x or 3.x: packaging and some APIs changed between lines.

## Sources and unknowns

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | WireMock repository and Apache-2.0 licence | github.com | 2026-12-11 |
| `ev-002` | Official WireMock documentation | wiremock.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one. WireMock 2.x (Java) and 3.x lines differ in packaging; confirm which line your pins use.
