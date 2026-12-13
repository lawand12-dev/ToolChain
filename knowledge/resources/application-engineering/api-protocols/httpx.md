---
schema_version: "2.0.0"
id: "tech:httpx"
record_revision: 1
kind: "library"
name: "HTTPX"
aliases: ["HTTPX", "httpx", "python-httpx"]
summary: "Fully featured Python HTTP client providing sync and async APIs over HTTP/1.1 and HTTP/2, with proxy, cookie, and transport support."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source", "python", "api-client"]
maintainer: {name: "Encode OSS", type: "community", url: "https://www.python-httpx.org"}
external_ids: {context7_id: "/encode/httpx", pypi_package: "httpx", purl: "pkg:pypi/httpx", github_repo: "encode/httpx"}
links: {official_site: "https://www.python-httpx.org", documentation: "https://www.python-httpx.org/quickstart/", repository: "https://github.com/encode/httpx", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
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
  latest_stable: "0.29.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2019-07-19"
fit:
  use_when:
    - {statement: "You need a Python HTTP client with both sync and async APIs, HTTP/2 support, and Requests-compatible ergonomics.", evidence_ids: ["ev-002"]}
    - {statement: "You need proxy configuration, cookie persistence, streaming, or custom transports for testing in Python services.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You only need simple synchronous scripting and prefer the smaller Requests API surface.", evidence_ids: ["ev-002"]}
    - {statement: "You actually want the ProjectDiscovery Go probing CLI named httpx; that is tech:httpx-toolkit, not this Python library.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "HTTPX adds async, HTTP/2, and transport extensibility over Requests, at the cost of a larger API and optional-extra dependencies.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:python", relation: "works_with", status: "conditional", conditions: "HTTPX is a Python library installed from PyPI and imported in Python code.", evidence_ids: ["ev-002"]}
  - target_id: tech:anyio
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:httpcore
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:brotli
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pygments
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:rich
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:h2
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:zstandard
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["outbound_network"]
  trust_notes: "HTTPX performs outbound HTTP in sync or async code; set timeouts, verify TLS by default, and validate responses before use."
evidence:
  - {id: "ev-001", claim: "HTTPX is distributed under the BSD 3-Clause License in the encode/httpx repository on GitHub.", source_url: "https://github.com/encode/httpx/blob/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official HTTPX documentation describes a fully featured Python HTTP client with sync and async APIs and HTTP/1.1 and HTTP/2 support.", source_url: "https://www.python-httpx.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms httpx latest stable version 0.29.0 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/httpx/json","source_tier":"tier2_registry_advisory","version_scope":"0.29.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:httpx: versions.tracked_majors (source: https://pypi.org/pypi/httpx/json).'
    source_url: https://pypi.org/pypi/httpx/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:anyio for tech:httpx: PyPI requires_dist of httpx@0.29.0: anyio (source: https://pypi.org/pypi/httpx/json).'
    source_url: https://pypi.org/pypi/httpx/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:httpcore for tech:httpx: PyPI requires_dist of httpx@0.29.0: httpcore==1.* (source: https://pypi.org/pypi/httpx/json).'
    source_url: https://pypi.org/pypi/httpx/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:brotli for tech:httpx: PyPI requires_dist of httpx@0.29.0: brotli; platform_python_implementation == "CPython" and extra == "brotli" (source: https://pypi.org/pypi/httpx/json).'
    source_url: https://pypi.org/pypi/httpx/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:click for tech:httpx: PyPI requires_dist of httpx@0.29.0: click==8.*; extra == "cli" (source: https://pypi.org/pypi/httpx/json).'
    source_url: https://pypi.org/pypi/httpx/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pygments for tech:httpx: PyPI requires_dist of httpx@0.29.0: pygments==2.*; extra == "cli" (source: https://pypi.org/pypi/httpx/json).'
    source_url: https://pypi.org/pypi/httpx/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:rich for tech:httpx: PyPI requires_dist of httpx@0.29.0: rich<15,>=10; extra == "cli" (source: https://pypi.org/pypi/httpx/json).'
    source_url: https://pypi.org/pypi/httpx/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:h2 for tech:httpx: PyPI requires_dist of httpx@0.29.0: h2<5,>=3; extra == "http2" (source: https://pypi.org/pypi/httpx/json).'
    source_url: https://pypi.org/pypi/httpx/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:zstandard for tech:httpx: PyPI requires_dist of httpx@0.29.0: zstandard>=0.18.0; extra == "zstd" (source: https://pypi.org/pypi/httpx/json).'
    source_url: https://pypi.org/pypi/httpx/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Distinct from tech:httpx-toolkit (the ProjectDiscovery Go httpx probing CLI at projectdiscovery/httpx); this record is the Python HTTPX client library (encode/httpx) and must not be conflated with that pentest tool."
  - "Exact latest stable patch version was not verified in this revision; check the official HTTPX releases."
spec:
  package_ecosystem: "pypi"
  package_name: "httpx"
  install_command: "pip install httpx"
  module_formats: ["wheel", "sdist"]
  typescript_types: "none"
---

# HTTPX

## Overview
HTTPX is a fully featured HTTP client library for Python 3, providing both sync and async APIs with support for HTTP/1.1 and HTTP/2. It offers a Requests-compatible style API plus transports, proxies, cookies, and streaming for production clients and tests.

## When to use
- Python services needing async HTTP calls or HTTP/2.
- Clients needing custom transports, proxies, or MockTransport-based testing.

## When to avoid
- Simple sync-only scripts where Requests is enough.
- Host probing or fingerprinting workflows; the similarly named ProjectDiscovery httpx is a separate Go CLI (tech:httpx-toolkit), not this library.

## Installation and setup
```bash
pip install httpx
# Optional extras enable HTTP/2, SOCKS proxies, CLI, or compression support:
# pip install "httpx[http2,socks,brotli,zstd]"
```

## Configuration and usage
```python
import httpx

with httpx.Client(base_url="https://api.example.com", timeout=10.0) as client:
    response = client.get("/users", params={"page": 2})
    response.raise_for_status()
    users = response.json()
```

For async code use `httpx.AsyncClient` with `await` inside an async client context.

## Limitations and trade-offs
- HTTPX adds async, HTTP/2, and transport extensibility over Requests, at the cost of a larger API and optional-extra dependencies.
- HTTP/2, SOCKS, and compression decoders are opt-in extras that must be installed explicitly.
- Async misuse (blocking calls inside async code) does not become safe by importing HTTPX.

## Security and trust
- HTTPX performs outbound HTTP in sync or async code; set timeouts, verify TLS by default, and validate responses before use.
- Scope proxies and custom transports to trusted configuration; never log credentials or tokens.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- HTTPX 0.x is the current line with a stable API surface for most clients; pin a version and check release notes for transport changes.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | HTTPX is distributed under the BSD 3-Clause License in the encode/httpx repository on GitHub. | https://github.com/encode/httpx/blob/HEAD/LICENSE.md | 2026-12-11 |
| `ev-002` | Official HTTPX documentation describes a fully featured Python HTTP client with sync and async APIs and HTTP/1.1 and HTTP/2 support. | https://www.python-httpx.org/ | 2026-12-11 |

**Unknowns:** Distinct from tech:httpx-toolkit (the ProjectDiscovery Go httpx probing CLI at projectdiscovery/httpx); this record is the Python HTTPX client library (encode/httpx) and must not be conflated with that pentest tool. Exact latest stable patch version was not verified in this revision; check the official HTTPX releases.
