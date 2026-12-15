---
schema_version: "2.0.0"
id: "tech:charles"
record_revision: 2
kind: "developer_tool"
name: "Charles Proxy"
aliases: ["Charles Web Debugging Proxy", "Charles"]
summary: "HTTP and HTTPS proxy and web debugging tool for inspecting requests, responses, and SSL traffic, with throttling, rewriting, and breakpoints."
primary_category: "developer-tools"
subcategory: "api-dev-clients"
tags: ["debugging", "desktop", "observability", "security"]
maintainer:
  name: "XK72"
  type: "company"
  url: "https://www.charlesproxy.com/"
external_ids: {}
links:
  official_site: "https://www.charlesproxy.com/"
  documentation: "https://www.charlesproxy.com/documentation/"
  repository: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "paid"
  summary: "Commercial licence with a trial period; exact current pricing was not pinned here."
  status: "unknown"
  tiers:
    - name: 1-4 User Licenses
      price_usd_month: null
      summary: USD $50 per license; one-time license purchase.
    - name: 5+ User Licenses
      price_usd_month: null
      summary: USD $40 per license (20% discount); one-time license purchase.
    - name: 10+ User Licenses
      price_usd_month: null
      summary: USD $30 per license (40% discount); one-time license purchase.
    - name: Site License
      price_usd_month: null
      summary: USD $400; one-time license purchase for use by members of an organisation at one site.
    - name: Multi-Site License
      price_usd_month: null
      summary: USD $700; one-time license purchase for use at multiple sites.
platforms: ["linux", "macos", "windows"]
languages: ["Java"]
software_status:
  state: "active"
  replaced_by: null
  note: "Long-established GUI web debugging proxy for HTTP/HTTPS inspection on desktop operating systems."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "5.2.3"
  tracked_majors: [{"major": "5", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You debug web or mobile HTTP/HTTPS traffic and need request/response inspection, rewriting, and breakpoints.", evidence_ids: ["ev-002"]}
    - {statement: "You need to throttle connections or inspect SSL proxying while developing against APIs.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want a scriptable, open-source proxy you can automate headlessly; mitmproxy fits terminal and CI workflows.", evidence_ids: ["ev-002"]}
    - {statement: "You need packet-level capture rather than HTTP semantics; Wireshark analyses traffic Charles does not decode.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Polished GUI proxy debugging with rewriting and throttling, traded against proprietary licensing and desktop-only operation.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:mitmproxy", relation: "alternative_to", conditions: "Both intercept HTTP/HTTPS traffic for inspection; mitmproxy is open-source and scriptable in the terminal, Charles is a commercial GUI proxy.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:wireshark", relation: "alternative_to", conditions: "Both inspect network traffic; Charles works at decoded HTTP/HTTPS request level, Wireshark dissects raw packets across protocols.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:owasp-zap", relation: "alternative_to", status: "conditional", conditions: "Charles and OWASP ZAP both intercept HTTP traffic for inspection; Charles is a commercial GUI proxy while ZAP is open source.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "local_process", "outbound_network"]
  trust_notes: "Charles installs a CA certificate for SSL proxying and sees intercepted traffic; only enable it on devices and networks you control and remove the CA when finished."
evidence:
  - {id: "ev-001", claim: "The official Charles Proxy site describes Charles as an HTTP proxy and web debugging tool for inspecting web and mobile traffic.", source_url: "https://www.charlesproxy.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Charles documentation covers SSL proxying, throttling, breakpoints, and request rewriting.", source_url: "https://www.charlesproxy.com/documentation/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 5.2.3 confirmed via Official Charles Proxy download page: 'Version 5.2.3 ... The latest version of Charles is 5.2.3'. (accessed 2026-12-12).", "source_url": "https://www.charlesproxy.com/download/", "source_tier": "tier1_official_primary", "version_scope": "5.2.3", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official Charles Proxy licensing page presents options for purchasing Charles Proxy licenses."
    source_url: "https://www.charlesproxy.com/buy/purchase-charles-licenses/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check the official site before citing one."
  - "No SPDX identifier applies to this proprietary product; no public repository is linked here."
spec:
  interface: "gui"
  install_methods: ["installer"]
  primary_workflows: ["http_proxy_inspection", "https_ssl_proxying", "request_rewriting", "network_throttling_simulation"]
  config_files: []
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Charles Proxy

## Overview
Charles Proxy is a web debugging proxy that sits between applications and servers, decoding and displaying HTTP and HTTPS requests and responses. It supports SSL proxying with a locally installed CA certificate, bandwidth throttling simulation, request/response rewriting, breakpoints, and repeat requests. It is a long-established commercial desktop tool for macOS, Windows, and Linux workflows.

## When to use
- You debug web or mobile HTTP/HTTPS traffic and need request/response inspection, rewriting, and breakpoints.
- You need to throttle connections or inspect SSL proxying while developing against APIs.

## When to avoid
- You want a scriptable, open-source proxy you can automate headlessly; mitmproxy fits terminal and CI workflows.
- You need packet-level capture rather than HTTP semantics; Wireshark analyses traffic Charles does not decode.

## Installation and setup
Install Charles from charlesproxy.com for your OS, then launch and configure the proxy port:
```bash
# macOS/Windows/Linux: install from charlesproxy.com, then launch Charles
```

## Configuration and usage
Proxy settings, throttling presets, and SSL roots are configured in the GUI; point your client at the local proxy:
```bash
# Client proxy example (environment):
HTTPS_PROXY=http://127.0.0.1:8888 curl -I https://example.com
```

## Limitations and trade-offs
- Desktop GUI tool; headless CI traffic debugging belongs to mitmproxy-class tools.
- SSL proxying requires trusting Charles's CA on the client, with real security implications if left installed.
- Commercial licensing versus free inspection proxies.

## Security and trust
- Charles sees decrypted traffic by design; never proxy production credentials through untrusted setups.
- Remove the Charles CA certificate from devices when debugging ends.

## Version notes
- Exact latest stable release was not pinned for this record; check the official site or repository releases.
- No SPDX identifier is pinned for this proprietary product; check charlesproxy.com for current licensing.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The official Charles Proxy site describes Charles as an HTTP proxy and web debugging tool  | www.charlesproxy.com | 2026-12-11 |
| `ev-002` | Official Charles documentation covers SSL proxying, throttling, breakpoints, and request r | www.charlesproxy.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check the official site before citing one. No SPDX identifier applies to this proprietary product; no public repository is linked here.
