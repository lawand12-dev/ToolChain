---
schema_version: "2.0.0"
id: "tech:oauth2-proxy"
record_revision: 2
kind: "developer_tool"
name: "OAuth2 Proxy"
aliases: []
summary: "Reverse proxy that secures web applications with OAuth 2.0 and OpenID Connect authentication, handling login flows, sessions, and identity headers for upstream apps."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source", "self-hosted", "auth", "security", "reverse-proxy"]
maintainer: {name: "OAuth2 Proxy contributors", type: "community", url: "https://oauth2-proxy.github.io/oauth2-proxy/"}
external_ids: {github_repo: "oauth2-proxy/oauth2-proxy"}
links: {official_site: "https://oauth2-proxy.github.io/oauth2-proxy/", documentation: "https://oauth2-proxy.github.io/oauth2-proxy/configuration/overview", repository: "https://github.com/oauth2-proxy/oauth2-proxy", changelog: null, pricing: null, security_advisories: "https://github.com/oauth2-proxy/oauth2-proxy/security/advisories"}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source reverse proxy."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "OAuth2 Proxy is a daemon you run in front of apps; the identity provider itself stays external."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "7.15.6"
  lts: null
  tracked_majors:
    - major: '3'
      status: eol
      released_at: '2019-01-14'
    - major: '4'
      status: eol
      released_at: '2019-08-16'
      snapshot_path: "knowledge/versions/tech-oauth2-proxy/4.md"
      migration_url: "https://api.github.com/repos/oauth2-proxy/oauth2-proxy/releases?per_page=100&page=1"
    - major: '5'
      status: unknown
      released_at: '2020-01-29'
    - major: '6'
      status: unknown
      released_at: '2020-06-27'
    - major: '7'
      status: current
      released_at: '2021-02-01'
fit:
  use_when:
    - {statement: "Your app has no auth and needs OIDC login enforced by a fronting reverse proxy.", evidence_ids: ["ev-002"]}
    - {statement: "You run many internal tools that trust identity headers injected by the proxy.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a full identity provider with user store; pair it with an IdP or pick one.", evidence_ids: ["ev-002"]}
    - {statement: "Your app already terminates sessions itself and only needs library middleware.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "OAuth2 Proxy adds authenticated access to unmodified apps, traded against trusting header injection and proxy placement.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:authentik", relation: "alternative_to", status: "conditional", conditions: "Authentik is a full self-hosted IdP; OAuth2 Proxy only adds OIDC auth in front of an app.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:keycloak", relation: "works_with", status: "conditional", conditions: "OAuth2 Proxy commonly fronts apps while Keycloak acts as the OIDC provider.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:nginx", relation: "works_with", conditions: "Nginx can delegate authentication to OAuth2 Proxy through its auth-request subrequest mechanism.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "network_service"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["network_listen", "network_socket"]
  trust_notes: "OAuth2 Proxy is a security boundary: keep client secrets server-side, validate redirect URIs, and never trust identity headers from unproxied traffic."
evidence:
  - {id: "ev-001", claim: "The oauth2-proxy/oauth2-proxy repository distributes OAuth2 Proxy under the MIT License.", source_url: "https://github.com/oauth2-proxy/oauth2-proxy", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official OAuth2 Proxy documentation describes protecting web applications with OAuth2/OIDC as a reverse proxy.", source_url: "https://oauth2-proxy.github.io/oauth2-proxy/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official oauth2-proxy/oauth2-proxy release v7.15.6 confirms OAuth2 Proxy version 7.15.6.", "source_url": "https://github.com/oauth2-proxy/oauth2-proxy/releases/tag/v7.15.6", "source_tier": "tier1_official_primary", "version_scope": "7.15.6", "observed_at": "2026-12-15"}
  - id: "ev-004"
    claim: "Official oauth2-proxy/oauth2-proxy releases page publishes the 7.x release history used for tracked majors."
    source_url: "https://github.com/oauth2-proxy/oauth2-proxy/releases"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official oauth2-proxy/oauth2-proxy releases page lists versioned OAuth2 Proxy releases."
    source_url: "https://github.com/oauth2-proxy/oauth2-proxy/releases"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable OAuth2 Proxy version was not verified in this revision; check official OAuth2 Proxy releases."
  - "Exact latest stable oauth2-proxy version was not verified in this revision; check the GitHub releases."
spec:
  interface: "daemon"
  install_methods: ["Download release binaries from GitHub", "Run the oauth2-proxy container image", "go install github.com/oauth2-proxy/oauth2-proxy/v7@latest"]
  primary_workflows: ["Front an upstream app with OIDC authentication", "Inject identity headers for trusted upstreams", "Restrict access by email or group claims"]
  config_files: ["oauth2-proxy flags", "oauth2-proxy.toml"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---
# OAuth2 Proxy
## Overview
OAuth2 Proxy is a reverse proxy for OAuth2/OIDC authentication.
It intercepts requests and redirects unauthenticated users to the provider.
After login it injects identity headers for the upstream app.
Sessions are held in cookies or cache stores.
The provider (for example Keycloak) owns user accounts.
## When to use
- Your app has no auth and needs OIDC login enforced by a fronting reverse proxy.
- You run many internal tools that trust identity headers injected by the proxy.
- See the fit evidence IDs in the frontmatter for the documented basis.
## When to avoid
- You need a full identity provider with user store; pair it with an IdP or pick one.
- Your app already terminates sessions itself and only needs library middleware.
## Installation and setup
Run the binary or container with your provider settings:
```bash
oauth2-proxy --provider=oidc --provider-display-name=IdP \
  --client-id=$CLIENT_ID --client-secret=$CLIENT_SECRET \
  --oidc-issuer-url=https://id.example.com \
  --upstream=http://localhost:8080 --http-address=0.0.0.0:4180
```
## Configuration and usage
Restrict the app to specific authenticated identities:
```bash
oauth2-proxy --provider=oidc --client-id=$CLIENT_ID --client-secret=$CLIENT_SECRET \
  --oidc-issuer-url=https://id.example.com --email-domain=example.com \
  --upstream=http://localhost:8080 --cookie-secret=$COOKIE_SECRET
```
Terminate TLS in front and only accept identity headers from this proxy.
## Limitations and trade-offs
- It is not an identity provider; users live elsewhere.
- Header trust is unsafe if the proxy can be bypassed.
- Session and cookie configuration needs care behind TLS terminators.
- Provider claim mapping differs per IdP; test group rules.
## Security and trust
- OAuth2 Proxy is a security boundary: keep client secrets server-side, validate redirect URIs, and never trust identity headers from unproxied traffic.
- License and pricing claims are evidenced by ev-001; product claims by ev-002.
## Version notes
- Pin oauth2-proxy images by version tag.
- Rotate client and cookie secrets on a schedule.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The oauth2-proxy/oauth2-proxy repository distributes OAuth2 Proxy under the MIT License. | https://github.com/oauth2-proxy/oauth2-proxy | 2026-12-11 |
| `ev-002` | Official OAuth2 Proxy documentation describes protecting web applications with OAuth2/OIDC as a reverse proxy. | https://oauth2-proxy.github.io/oauth2-proxy/ | 2026-12-11 |
**Unknowns:** Exact latest stable OAuth2 Proxy version was not verified in this revision; check official OAuth2 Proxy releases. Exact latest stable oauth2-proxy version was not verified in this revision; check the GitHub releases.
