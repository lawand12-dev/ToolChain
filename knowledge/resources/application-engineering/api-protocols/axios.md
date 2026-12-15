---
schema_version: "2.0.0"
id: "tech:axios"
record_revision: 2
kind: "library"
name: "Axios"
aliases: ["axios"]
summary: "Promise-based HTTP client for browsers and Node.js providing instance defaults, interceptors, transforms, and automatic JSON handling."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source", "javascript", "typescript", "api-client"]
maintainer: {name: "Axios contributors", type: "community", url: "https://github.com/axios/axios"}
external_ids: {context7_id: "/axios/axios", npm_package: "axios", purl: "pkg:npm/axios", github_repo: "axios/axios"}
links: {official_site: null, documentation: "https://axios-http.com/", repository: "https://github.com/axios/axios", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser", "linux", "macos", "windows", "cloud"]
languages: ["JavaScript", "TypeScript"]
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
  latest_stable: "1.22.0"
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": "2022-10-04"}]
fit:
  use_when:
    - {statement: "You need a promise-based HTTP client with instances, interceptors, automatic JSON transform, and progress or cancellation hooks.", evidence_ids: ["ev-002"]}
    - {statement: "You want the same client API in browsers and Node.js services for calling REST or JSON APIs.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You prefer the platform-standard Fetch API with no added client layer (Ky or undici fetch territory).", evidence_ids: ["ev-002"]}
    - {statement: "Your runtime is a size-sensitive edge isolate where a fetch wrapper must stay minimal.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Axios adds adapters, interceptors, and transforms over fetch/XHR, at the cost of dependency and bundle weight.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:nodejs", relation: "works_with", status: "conditional", conditions: "Axios uses its Node.js HTTP adapter in Node.js and browser adapters in browsers.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:typescript", relation: "works_with", status: "verified", conditions: "Axios ships TypeScript types used by TypeScript HTTP client code.", evidence_ids: ["ev-002"]}
  - target_id: "tech:ky"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Ky README explicitly compares Ky with axios: Ky is a smaller Fetch-based HTTP client, while Axios predates the Fetch API."
    status: "verified"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["outbound_network"]
  trust_notes: "Axios performs outbound requests; validate response data, pin base URLs, and avoid leaking credentials through interceptors or logs."
evidence:
  - {id: "ev-001", claim: "Axios is distributed under the MIT License in the axios/axios repository on GitHub.", source_url: "https://github.com/axios/axios/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official axios/axios README documents a promise-based HTTP client with instances, request/response configuration, and interceptors.", source_url: "https://github.com/axios/axios#readme", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official axios/axios release v1.22.0 confirms latest stable version 1.22.0.", source_url: "https://github.com/axios/axios/releases/tag/v1.22.0", source_tier: "tier1_official_primary", version_scope: "1.22.0", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official axios/axios releases page publishes the 1.x release history used for tracked majors.", source_url: "https://github.com/axios/axios/releases", source_tier: "tier1_official_primary", version_scope: "1.x", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official axios/axios repository documents installation and usage of the promise-based HTTP client."
    source_url: "https://github.com/axios/axios"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Ky README includes a section explaining how Ky is different from axios, describing Ky as a smaller Fetch-based HTTP client."
    source_url: "https://raw.githubusercontent.com/sindresorhus/ky/main/readme.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Axios releases."
  - "Official site is the GitHub repository itself, so official_site and documentation are null to avoid duplicate link labels."
spec:
  package_ecosystem: "npm"
  package_name: "axios"
  install_command: "npm install axios"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# Axios

## Overview
Axios is a promise-based HTTP client for the browser and Node.js. It provides instances with shared defaults, request and response interceptors, automatic request/response data transformation, and support for JSON, FormData, progress events, and cancellation.

## When to use
- Calling REST or JSON APIs from browsers and Node.js with shared client configuration.
- Workflows needing interceptors for auth headers, error normalisation, or retry logic.

## When to avoid
- Apps standardised on native Fetch where a thin wrapper such as Ky suffices.
- Edge or bundle-sensitive runtimes where Axios adapters add avoidable weight.

## Installation and setup
```bash
npm install axios
```

## Configuration and usage
```typescript
import axios from "axios";

const api = axios.create({ baseURL: "https://api.example.com", timeout: 10_000 });

api.interceptors.request.use((config) => {
  config.headers.Authorization = `Bearer ${token}`;
  return config;
});

const { data } = await api.get("/users", { params: { page: 2 } });
```

## Limitations and trade-offs
- Axios adds adapters, interceptors, and transforms over fetch/XHR, at the cost of dependency and bundle weight.
- Interceptor-heavy clients can hide auth and error behaviour from callers.
- Behaviour differs subtly between browser and Node adapters (redirects, credentials, proxies).

## Security and trust
- Axios performs outbound requests; validate response data, pin base URLs, and avoid leaking credentials through interceptors or logs.
- Set explicit timeouts and validate TLS settings; do not disable certificate verification in production.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Axios 1.x is the current major line; check release notes for adapter and security behaviour changes.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Axios is distributed under the MIT License in the axios/axios repository on GitHub. | https://github.com/axios/axios/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official axios/axios README documents a promise-based HTTP client with instances, request/response configuration, and interceptors. | https://github.com/axios/axios#readme | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Axios releases. Official site is the GitHub repository itself, so official_site and documentation are null to avoid duplicate link labels.
