---
schema_version: "2.0.0"
id: "tech:pact"
record_revision: 1
kind: "library"
name: "Pact (contract testing)"
aliases: ["Pact"]
summary: "Contract testing framework verifying that consumers and providers honour HTTP and message agreements, preventing breaking API changes from reaching production."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source", "testing", "api-first", "javascript"]
maintainer: {name: "Pact Foundation", type: "community", url: "https://docs.pact.io"}
external_ids: {npm_package: "@pact-foundation/pact", purl: "pkg:npm/%40pact-foundation/pact", github_repo: "pact-foundation/pact-js"}
links: {official_site: "https://docs.pact.io", documentation: "https://docs.pact.io/implementation_guides/javascript/", repository: "https://github.com/pact-foundation/pact-js", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project (Pact JS)."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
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
  latest_stable: "17.1.4"
  lts: null
  tracked_majors:
    - major: '5'
      status: eol
      released_at: '2017-12-08'
    - major: '6'
      status: eol
      released_at: '2018-08-19'
      snapshot_path: "knowledge/versions/tech-pact/6.md"
      migration_url: "https://registry.npmjs.org/%40pact-foundation%2Fpact"
    - major: '7'
      status: eol
      released_at: '2018-10-09'
      snapshot_path: "knowledge/versions/tech-pact/7.md"
      migration_url: "https://registry.npmjs.org/%40pact-foundation%2Fpact"
    - major: '8'
      status: eol
      released_at: '2019-02-23'
      snapshot_path: "knowledge/versions/tech-pact/8.md"
      migration_url: "https://registry.npmjs.org/%40pact-foundation%2Fpact"
    - major: '9'
      status: eol
      released_at: '2019-07-16'
      snapshot_path: "knowledge/versions/tech-pact/9.md"
      migration_url: "https://registry.npmjs.org/%40pact-foundation%2Fpact"
    - major: '10'
      status: eol
      released_at: '2022-07-28'
      snapshot_path: "knowledge/versions/tech-pact/10.md"
      migration_url: "https://registry.npmjs.org/%40pact-foundation%2Fpact"
    - major: '11'
      status: eol
      released_at: '2023-03-02'
      snapshot_path: "knowledge/versions/tech-pact/11.md"
      migration_url: "https://registry.npmjs.org/%40pact-foundation%2Fpact"
    - major: '12'
      status: unknown
      released_at: '2023-07-10'
    - major: '13'
      status: unknown
      released_at: '2024-06-17'
    - major: '14'
      status: unknown
      released_at: '2025-02-17'
    - major: '15'
      status: unknown
      released_at: '2025-03-24'
    - major: '16'
      status: unknown
      released_at: '2025-10-07'
    - major: '17'
      status: current
      released_at: '2026-06-25'
fit:
  use_when:
    - {statement: "Your microservices must prove consumer expectations still hold before providers deploy breaking changes.", evidence_ids: ["ev-002"]}
    - {statement: "You want generated contract tests that fail CI when a provider drifts from agreed request and response shapes.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You have a single monolith with no service boundaries to contract-test.", evidence_ids: ["ev-002"]}
    - {statement: "You need contract testing for a language with no Pact implementation in your stack.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Pact catches breaking changes in CI, traded against maintaining consumer contracts and a pact broker workflow.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:jest", relation: "works_with", status: "conditional", conditions: "Pact JS consumer tests commonly run inside Jest or Vitest suites, with provider verification as a separate CI job.", evidence_ids: ["ev-002"]}
  - target_id: tech:axios
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:body-parser
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:chalk
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:express
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:graphql-tag
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:http-proxy
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:lodash
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:ramda
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["network_socket", "filesystem_read"]
  trust_notes: "Pact tests run in CI with filesystem and broker access: publish contracts only to trusted brokers, pin pact packages, and treat provider pact files as untrusted input."
evidence:
  - {id: "ev-001", claim: "Pact JS is distributed under the MIT License in the pact-foundation/pact-js repository.", source_url: "https://github.com/pact-foundation/pact-js", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Pact documentation describes consumer-driven contract testing with pacts between consumers and providers, verification, and broker workflows.", source_url: "https://docs.pact.io", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms @pact-foundation/pact latest stable version 17.1.4 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/@pact-foundation%2fpact","source_tier":"tier2_registry_advisory","version_scope":"17.1.4","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:pact: versions.tracked_majors (source: https://registry.npmjs.org/%40pact-foundation%2Fpact).'
    source_url: https://registry.npmjs.org/%40pact-foundation%2Fpact
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:axios for tech:pact: npm registry dependencies of @pact-foundation/pact@17.1.4: ^1.12.2 (source: https://registry.npmjs.org/%40pact-foundation%2Fpact).'
    source_url: https://registry.npmjs.org/%40pact-foundation%2Fpact
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:body-parser for tech:pact: npm registry dependencies of @pact-foundation/pact@17.1.4: ^2.2.0 (source: https://registry.npmjs.org/%40pact-foundation%2Fpact).'
    source_url: https://registry.npmjs.org/%40pact-foundation%2Fpact
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:chalk for tech:pact: npm registry dependencies of @pact-foundation/pact@17.1.4: 4.1.2 (source: https://registry.npmjs.org/%40pact-foundation%2Fpact).'
    source_url: https://registry.npmjs.org/%40pact-foundation%2Fpact
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:express for tech:pact: npm registry dependencies of @pact-foundation/pact@17.1.4: ^5.1.0 (source: https://registry.npmjs.org/%40pact-foundation%2Fpact).'
    source_url: https://registry.npmjs.org/%40pact-foundation%2Fpact
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:graphql-tag for tech:pact: npm registry dependencies of @pact-foundation/pact@17.1.4: ^2.12.6 (source: https://registry.npmjs.org/%40pact-foundation%2Fpact).'
    source_url: https://registry.npmjs.org/%40pact-foundation%2Fpact
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:http-proxy for tech:pact: npm registry dependencies of @pact-foundation/pact@17.1.4: ^1.18.1 (source: https://registry.npmjs.org/%40pact-foundation%2Fpact).'
    source_url: https://registry.npmjs.org/%40pact-foundation%2Fpact
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:lodash for tech:pact: npm registry dependencies of @pact-foundation/pact@17.1.4: ^4.17.21 (source: https://registry.npmjs.org/%40pact-foundation%2Fpact).'
    source_url: https://registry.npmjs.org/%40pact-foundation%2Fpact
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:ramda for tech:pact: npm registry dependencies of @pact-foundation/pact@17.1.4: ^0.32.0 (source: https://registry.npmjs.org/%40pact-foundation%2Fpact).'
    source_url: https://registry.npmjs.org/%40pact-foundation%2Fpact
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40pact-foundation%2Fpact). npm time: major 5 last published 2018-05-10; major 9 first published 2019-07-16; zero publishes since || npm time: ma…'
    source_url: https://registry.npmjs.org/%40pact-foundation%2Fpact
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official Pact JS releases."
  - "Language-specific Pact implementations carry separate licences and release lines not pinned here."
spec:
  package_ecosystem: "npm"
  package_name: "@pact-foundation/pact"
  install_command: "npm install --save-dev @pact-foundation/pact"
  module_formats: ["cjs", "esm"]
  runtime_requirements: "Node.js test runner and a Pact Broker or local pact files"
  typescript_types: "bundled"
---

# Pact (contract testing)

## Overview
Pact is a consumer-driven contract testing tool for HTTP and message APIs. Consumers define the requests they make and responses they require; Pact generates a mock provider for consumer tests and verifies providers against the resulting contracts.

Consumer and provider builds share pacts through files or a Pact Broker, so integration breakage fails in CI before deployment.

## When to use
- Your microservices must prove consumer expectations still hold before providers deploy breaking changes.
- You want generated contract tests that fail CI when a provider drifts from agreed request and response shapes.

## When to avoid
- You have a single monolith with no service boundaries to contract-test.
- You need contract testing for a language with no Pact implementation in your stack.

## Installation and setup
```bash
npm install --save-dev @pact-foundation/pact
```

## Configuration and usage
Declare a Pact consumer-provider agreement and an expected interaction:

```javascript
const { Pact } = require("@pact-foundation/pact");

const provider = new Pact({
  consumer: "OrdersClient",
  provider: "OrdersApi",
});

provider.addInteraction({
  state: "an order exists",
  uponReceiving: "a request for the order",
  withRequest: { method: "GET", path: "/orders/42" },
  willRespondWith: { status: 200 },
});
```

## Limitations and trade-offs
- Contracts, broker hygiene, and provider verification jobs are ongoing CI responsibilities.
- Pact proves contract conformance, not full end-to-end behaviour or performance.
- Each language implementation versions separately; pin the JS packages you use.

## Security and trust
- Pact tests run in CI with filesystem and broker access: publish contracts only to trusted brokers, pin pact packages, and treat provider pact files as untrusted input.
- Verify provider pact files before execution in CI and restrict broker publishing credentials.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- Pact JS versions semantically on the 15.x line; pin the packages and align consumer and provider verification versions.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Pact JS is distributed under the MIT License in the pact-foundation/pact-js repository. | https://github.com/pact-foundation/pact-js | 2026-12-11 |
| `ev-002` | Official Pact documentation describes consumer-driven contract testing with pacts between consumers and providers, verification, and broker workflows. | https://docs.pact.io | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official Pact JS releases. Language-specific Pact implementations carry separate licences and release lines not pinned here.
