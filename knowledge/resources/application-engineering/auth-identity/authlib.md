---
schema_version: "2.0.0"
id: "tech:authlib"
record_revision: 1
kind: "library"
name: "Authlib"
aliases: []
summary: "Python library for OAuth 1.0/2.0 and OpenID Connect clients and providers, JOSE signing and verification, and framework integrations for web applications."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["python", "auth", "security", "open-source", "api-first"]
maintainer: {name: "Authlib contributors", type: "community", url: "https://authlib.org"}
external_ids: {pypi_package: "authlib", purl: "pkg:pypi/authlib", github_repo: "lepture/authlib"}
links: {official_site: "https://authlib.org", documentation: "https://docs.authlib.org/", repository: "https://github.com/lepture/authlib", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause open-source Python library."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Pin Authlib with your framework integration (Flask, Django, FastAPI, or Starlette) per release."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.9.11"
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": "2022-03-15"}]
fit:
  use_when:
    - {statement: "Your Python app needs OAuth or OpenID Connect login against providers such as Google.", evidence_ids: ["ev-002"]}
    - {statement: "Your service must act as an OAuth provider or handle JOSE signing and verification.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want a hosted identity service with user storage and UI; a managed IdP fits better.", evidence_ids: ["ev-002"]}
    - {statement: "Your app is not Python; Authlib integrations target Python web frameworks.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Authlib implements the OAuth/OIDC/JOSE surface in Python, traded against wiring provider and framework config yourself.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:python", relation: "requires", status: "verified", conditions: "Authlib is a Python library installed with pip.", evidence_ids: ["ev-002"]}
  - {target_id: "resource:oauth-2-specification", relation: "works_with", status: "conditional", conditions: "Authlib implements OAuth 2.0 client and provider flows defined by the OAuth specifications.", evidence_ids: ["ev-002"]}
  - target_id: tech:cryptography
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:joserfc
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Authlib runs in your Python app: keep client secrets server-side, validate issuer discovery metadata, and pin authlib with your framework integration."
evidence:
  - {id: "ev-001", claim: "The lepture/authlib repository distributes Authlib under the BSD-3-Clause License.", source_url: "https://github.com/lepture/authlib", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Authlib documentation covers OAuth 1.0/2.0, OpenID Connect, JOSE, and framework integrations.", source_url: "https://docs.authlib.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms authlib latest stable version 1.9.11 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/authlib/json","source_tier":"tier2_registry_advisory","version_scope":"1.9.11","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (1) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/authlib/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:cryptography for tech:authlib: PyPI requires_dist of authlib@1.9.11: cryptography>=45.0.1 (source: https://pypi.org/pypi/authlib/json).'
    source_url: https://pypi.org/pypi/authlib/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:joserfc for tech:authlib: PyPI requires_dist of authlib@1.9.11: joserfc>=1.6.8 (source: https://pypi.org/pypi/authlib/json).'
    source_url: https://pypi.org/pypi/authlib/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable authlib version was not pinned in this revision; check official Authlib releases."
  - "Exact integration package per framework was not pinned; check the framework guide you follow."
spec:
  package_ecosystem: "pypi"
  package_name: "authlib"
  install_command: "pip install authlib"
  module_formats: ["wheel"]
  runtime_requirements: "Python application; framework integration installed separately"
  typescript_types: "none"
---
# Authlib

## Overview
Authlib is a Python OAuth and OpenID Connect library.
It provides clients for third-party providers.
It can also act as an OAuth provider server.
JOSE support signs and verifies JWTs and JWE payloads.
Integrations cover Flask, Django, FastAPI, and Starlette.
Provider configuration remains your application's job.

For evaluation, compare Authlib against the fit, licence, and platform conditions recorded in the frontmatter.
Recorded platforms are ["linux", "macos", "windows", "cloud"], with languages ["Python"].
The decision usually turns on fit and operating cost rather than feature lists alone.

## When to use
- Python apps adding Google or other OIDC login.
- Services issuing OAuth tokens to third-party clients.
- Flask, Django, or FastAPI apps needing OAuth clients.
- Teams needing JOSE signing inside Python services.
- See the fit evidence IDs in the frontmatter for the documented basis.

- Recorded licence position: spdx: "BSD-3-Clause" (see the licence evidence in the frontmatter).
- Platform fit: ["linux", "macos", "windows", "cloud"] environments matching the languages listed above.

## When to avoid
- Hosted identity needs with managed users and UI.
- Non-Python applications implementing auth flows.
- Teams unwilling to configure providers and redirect URIs.
- Client-side browser auth with no Python backend.

- Environments outside the recorded platforms need a different record or companion tooling.
- Teams that cannot accept the unknowns listed at the end of this record should verify them first.

## Installation and setup
Install Authlib with pip:

```bash
pip install authlib
```

Pin the exact version you deploy and record it with your lockfile or deployment manifest.
Verify downloads or packages come from the official source linked in the frontmatter.
Test the pinned build in staging before promoting it to production.
- Record the installation source and version in your project documentation.
- Keep a clean-environment reinstall in your release checklist.

## Configuration and usage
Register an OpenID Connect client in Flask:

```python
from authlib.integrations.flask_client import OAuth

oauth = OAuth(app)
google = oauth.register(
    name="google",
    client_id=GOOGLE_CLIENT_ID,
    client_secret=GOOGLE_CLIENT_SECRET,
    server_metadata_url="https://accounts.google.com/.well-known/openid-configuration",
    client_kwargs={"scope": "openid profile email"},
)
```
Keep client secrets in server environment config.
Handle callbacks and token expiry in your own routes.

- Keep secrets and credentials out of examples copied into production configuration.
- Re-test the pinned version after framework or runtime upgrades.
- Document the local setup so a second operator can reproduce the build.
Keep this example aligned with the pinned major documented in Version notes.

## Limitations and trade-offs
- Provider metadata and redirect URIs need careful setup.
- Framework integrations version separately from the core.
- You still own user storage and session policy.
- OAuth provider mode adds token endpoint duties.

- Exact latest stable authlib version was not pinned in this revision; check official Authlib releases.
- Exact integration package per framework was not pinned; check the framework guide you follow.

## Security and trust
- Authlib executes inside your Python server process.
- Never expose client secrets to browsers or mobile bundles.
- Validate issuer, audience, and expiry on ID tokens.
- License claims are evidenced by ev-001; product claims by ev-002.

- Review the evidence links in the frontmatter before trusting licence or pricing claims.
- Re-check upstream advisories for the pinned version before each release.
- Treat the unknowns below as open checks, not as confirmed negatives.

## Version notes
- Pin `authlib` with your framework and Python versions.
- Check provider-migration notes between Authlib majors.
- Exact latest versions are not pinned where unverified; see Unknowns.
- Rotate client secrets with providers on exposure.

- Review this record before the 180-day verification interval elapses.
- Major migrations should be rehearsed on a copy of real configuration first.
- Exact latest-stable versions are intentionally not invented where unverified.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Authlib is BSD-3-Clause Python software in lepture/authlib. | https://github.com/lepture/authlib | 2026-12-11 |
| `ev-002` | Authlib covers OAuth, OpenID Connect, and JOSE for Python. | https://docs.authlib.org/ | 2026-12-11 |

**Unknowns:** Exact latest stable authlib version was not pinned in this revision; check official Authlib releases.
Exact integration package per framework was not pinned; check the framework guide you follow.
