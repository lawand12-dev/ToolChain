---
schema_version: "2.0.0"
id: "tech:requests"
record_revision: 1
kind: "library"
name: "Requests (Python)"
aliases: ["Requests", "requests", "python-requests"]
summary: "Python HTTP library for humans providing a simple API with sessions, connection pooling, streaming, and authentication helpers."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source", "python", "api-client"]
maintainer: {name: "PSF Requests contributors", type: "community", url: "https://github.com/psf/requests"}
external_ids: {context7_id: "/psf/requests", pypi_package: "requests", purl: "pkg:pypi/requests", github_repo: "psf/requests"}
links: {official_site: "https://requests.readthedocs.io/en/stable/", documentation: "https://requests.readthedocs.io/", repository: "https://github.com/psf/requests", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0-licensed open-source project."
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
  latest_stable: "2.34.2"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2011-02-14"
    - major: '1'
      status: unknown
      released_at: "2012-12-17"
    - major: '2'
      status: current
      released_at: "2013-09-24"
fit:
  use_when:
    - {statement: "You write synchronous Python scripts or services needing a simple HTTP API with sessions, pooling, and streaming.", evidence_ids: ["ev-002"]}
    - {statement: "You want automatic connection pooling, cookie persistence, and redirect handling without hand-rolling urllib code.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need async HTTP in Python; use HTTPX async APIs instead of blocking Requests calls.", evidence_ids: ["ev-002"]}
    - {statement: "You need HTTP/2 support; Requests is HTTP/1.1 only.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Requests trades async and HTTP/2 support for a famously simple synchronous API that beginners and scripts adopt quickly.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:python", relation: "works_with", status: "conditional", conditions: "Requests is a Python library installed from PyPI and imported in Python code.", evidence_ids: ["ev-002"]}
  - target_id: tech:urllib3
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:chardet
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["outbound_network"]
  trust_notes: "Requests performs outbound HTTP; always set timeouts, verify TLS by default, and validate JSON responses before use."
evidence:
  - {id: "ev-001", claim: "Requests is distributed under the Apache License 2.0 in the psf/requests repository on GitHub.", source_url: "https://github.com/psf/requests/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Requests documentation describes Requests as an elegant, simple HTTP library for Python with sessions, pooling, streaming, and auth support.", source_url: "https://requests.readthedocs.io/en/stable/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms requests latest stable version 2.34.2 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/requests/json","source_tier":"tier2_registry_advisory","version_scope":"2.34.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:requests: links.documentation (source: https://pypi.org/pypi/requests/json).'
    source_url: https://pypi.org/pypi/requests/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:urllib3 for tech:requests: PyPI requires_dist of requests@2.34.2: urllib3<3,>=1.26 (source: https://pypi.org/pypi/requests/json).'
    source_url: https://pypi.org/pypi/requests/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:chardet for tech:requests: PyPI requires_dist of requests@2.34.2: chardet<8,>=3.0.2; extra == "use-chardet-on-py3" (source: https://pypi.org/pypi/requests/json).'
    source_url: https://pypi.org/pypi/requests/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Requests releases."
  - "Minimum supported Python versions per Requests release were not pinned in this revision."
spec:
  package_ecosystem: "pypi"
  package_name: "requests"
  install_command: "pip install requests"
  module_formats: ["wheel", "sdist"]
  typescript_types: "none"
---

# Requests (Python)

## Overview
Requests is an elegant and simple HTTP library for Python, built for human beings. It handles HTTP/1.1 requests with connection pooling, persistent sessions, streaming uploads and downloads, cookies, redirects, and authentication through a concise API.

## When to use
- Synchronous Python scripts, CLIs, and services calling HTTP APIs.
- Workflows benefiting from `Session` connection pooling and cookie persistence.

## When to avoid
- Async Python services, where blocking calls stall the event loop (use HTTPX).
- HTTP/2 endpoints requiring protocol support beyond HTTP/1.1.

## Installation and setup
```bash
pip install requests
```

## Configuration and usage
```python
import requests

session = requests.Session()
response = session.get(
    "https://api.example.com/users",
    params={"page": 2},
    timeout=10,
)
response.raise_for_status()
users = response.json()
```

Always pass an explicit `timeout`; Requests warns only when it is missing.

## Limitations and trade-offs
- Requests trades async and HTTP/2 support for a famously simple synchronous API that beginners and scripts adopt quickly.
- Without a timeout, a stalled connection can hang a worker indefinitely.
- Sync-only design makes it unsuitable inside asyncio applications without thread offloading.

## Security and trust
- Requests performs outbound HTTP; always set timeouts, verify TLS by default, and validate JSON responses before use.
- Keep credentials in headers or environment-backed auth objects, never hard-coded in source.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Requests 2.x is the current long-lived line; pin a version and follow urllib3 dependency updates.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Requests is distributed under the Apache License 2.0 in the psf/requests repository on GitHub. | https://github.com/psf/requests/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Requests documentation describes Requests as an elegant, simple HTTP library for Python with sessions, pooling, streaming, and auth support. | https://requests.readthedocs.io/en/stable/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Requests releases. Minimum supported Python versions per Requests release were not pinned in this revision.
