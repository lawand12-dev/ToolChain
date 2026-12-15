---
schema_version: "2.0.0"
id: "tech:mongoose-c"
record_revision: 2
kind: "library"
name: "Mongoose (C embedded web server)"
aliases: ["Mongoose C", "Cesanta Mongoose"]
summary: "C/C++ embedded networking library (mongoose.c/mongoose.h) providing an in-process HTTP/WebSocket server and client, TLS, MQTT, and TCP/IP for devices — distinct from the JavaScript Mongoose MongoDB ODM."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["embedded", "systems-programming", "cross-platform", "http-framework"]
maintainer: {name: "Cesanta", type: "company", url: "https://mongoose.ws/"}
external_ids: {github_repo: "cesanta/mongoose"}
links: {official_site: "https://mongoose.ws/", documentation: "https://mongoose.ws/docs/", repository: "https://github.com/cesanta/mongoose", changelog: null, pricing: "https://mongoose.ws/licensing/", security_advisories: null}
license:
  spdx: "GPL-2.0-only"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Dual-licensed: GPLv2 for evaluation, prototypes, and open-source products; commercial license for closed-source firmware. SPDX left null because a single identifier does not cover both tiers."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: One Product
      price_usd_month: null
      summary: Permanent, royalty-free, one-off license covering a single SKU; maintenance is optional. Pricing is bespoke.
    - name: Product Family
      price_usd_month: null
      summary: Permanent, royalty-free, one-off license covering multiple related SKUs; maintenance is optional. Pricing is bespoke.
    - name: Custom Field
      price_usd_month: null
      summary: Custom license with coverage and terms tailored to the project. Pricing is bespoke.
    - name: Company-Wide
      price_usd_month: null
      summary: Permanent, royalty-free, one-off license covering all products; maintenance is mandatory. Unlimited products within the same legal entity and unlimited production volume. Pricing is bespoke.
platforms: ["linux", "macos", "windows"]
languages: ["C", "C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "Full-stack embedded networking library for C/C++; amalgamated to mongoose.c and mongoose.h."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "7.24"
  lts: null
  tracked_majors:
    - major: '3'
      status: eol
      released_at: '2015-11-29'
    - major: '5'
      status: eol
      released_at: '2015-11-29'
      snapshot_path: "knowledge/versions/tech-mongoose-c/5.md"
      migration_url: "https://api.github.com/repos/cesanta/mongoose/releases?per_page=100&page=1"
    - major: '6'
      status: unknown
      released_at: '2015-09-21'
    - major: '7'
      status: current
      released_at: '2020-12-12'
fit:
  use_when:
    - {statement: "A C/C++ device or embedded Linux application needs an in-process HTTP/WebSocket server and client without a separate daemon or external dependencies.", evidence_ids: ["ev-002"]}
    - {statement: "Firmware needs TLS, MQTT, or a TCP/IP stack together with the web server in one amalgamated library.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a MongoDB ODM in JavaScript/Node.js; that product is the separate JavaScript Mongoose, not this C library.", evidence_ids: ["ev-002"]}
    - {statement: "You ship closed-source firmware and cannot take the commercial license Mongoose requires outside GPLv2 terms.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Two-file amalgamation and broad embedded protocol coverage, traded against event-loop programming and a dual GPLv2/commercial license decision.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:c", relation: "requires", status: "verified", conditions: "Mongoose is a C/C++ library compiled into the host application with a C toolchain.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:cpp", relation: "works_with", status: "conditional", conditions: "Official site presents Mongoose as a library for C and C++ applications.", evidence_ids: ["ev-002"]}
  - target_id: "tech:openssl"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Mongoose supports TLS connections for embedded web traffic, with OpenSSL used as a TLS backend option."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Network-facing in-process code: pin the version, apply vendor security fixes early, fuzz handlers, and confirm the right license tier before shipping."
evidence:
  - {id: "ev-001", claim: "Official Mongoose site licensing section states Mongoose is dual-licensed: GPLv2 and commercial; GPLv2 is for evaluation, prototypes and open-source products, commercial for closed-source firmware.", source_url: "https://mongoose.ws/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official site describes Mongoose as a full-stack embedded networking library for C and C++ in mongoose.c and mongoose.h, with TCP/IP stack, TLS 1.3, embedded HTTP/WebSocket server, MQTT, and OTA updates.", source_url: "https://mongoose.ws/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official cesanta/mongoose release 7.24 confirms latest stable version 7.24.", source_url: "https://github.com/cesanta/mongoose/releases/tag/7.24", source_tier: "tier1_official_primary", version_scope: "7.24", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official cesanta/mongoose LICENSE states Mongoose may be redistributed under GNU General Public License version 2 terms.", source_url: "https://raw.githubusercontent.com/cesanta/mongoose/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-005", "claim": "Official pricing page states: Repo Licensing section: Mongoose is dual-licensed — GPLv2 free for open source projects, or Commercial for closed-source products; no amount in highlights. (accessed 2026-12-12).", "source_url": "https://github.com/cesanta/mongoose", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-006"
    claim: "Official cesanta/mongoose releases page publishes the 7.x release history used for tracked majors."
    source_url: "https://github.com/cesanta/mongoose/releases"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: context draft applied to tech:mongoose-c: pricing.tiers (source: https://mongoose.ws/licensing/).'
    source_url: https://mongoose.ws/licensing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-008"
    claim: "Official cesanta/mongoose releases page lists versioned Mongoose releases."
    source_url: "https://github.com/cesanta/mongoose/releases"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-15"
unknowns:
  - "SPDX is null: Mongoose is dual-licensed GPLv2/commercial per ev-001, so no single SPDX identifier is claimed; confirm the tier for your use."
  - "Name collision: this C library is not the JavaScript Mongoose MongoDB ODM, and no record for that ODM is linked here."
  - "Latest stable Mongoose version is not pinned in this record; check cesanta/mongoose releases and the pinned mongoose.h API."
spec:
  package_ecosystem: "c"
  package_name: "mongoose"
  install_command: "git clone https://github.com/cesanta/mongoose.git # no C package manager: copy mongoose.c and mongoose.h into your build; confirm license tier first"
  module_formats: ["amalgamated_c_source"]
  runtime_requirements: "C/C++ toolchain; bare metal, RTOS, or embedded Linux/Windows/macOS per official supported-platforms docs"
  tree_shakeable: null
  typescript_types: "none"
  zero_dependencies: true
---

# Mongoose (C embedded web server)
## Overview
Mongoose is Cesanta's full-stack embedded networking library for C and C++, amalgamated into just mongoose.c and mongoose.h. It provides a TCP/IP stack, TLS 1.3, an embedded HTTP/WebSocket server and client, MQTT, and firmware OTA updates in-process, with no external dependencies. It is not the JavaScript Mongoose MongoDB ODM.
## When to use
- A C/C++ device or embedded app needs an in-process HTTP/WebSocket server/client without a separate daemon.
- Firmware needs TLS, MQTT, or a TCP/IP stack together with the web server in one library.
## When to avoid
- MongoDB object modelling in Node.js; that is the separate JavaScript Mongoose ODM.
- Closed-source firmware shipping without resolving the GPLv2-versus-commercial license tier.
## Installation and setup
There is no C package manager to install from: clone the repository, copy mongoose.c and mongoose.h into your build, and confirm your license tier first (ev-001):
```bash
git clone https://github.com/cesanta/mongoose.git
# copy mongoose.c and mongoose.h into your firmware/application build
```
## Configuration and usage
Event-driven shape from the official docs; confirm handler signatures and event names in the pinned mongoose.h:
```c
#include "mongoose.h"
static void fn(struct mg_connection *c, int ev, void *ev_data) {
  if (ev == MG_EV_HTTP_MSG) {
    struct mg_http_message *hm = (struct mg_http_message *) ev_data;
    (void) hm;
    mg_http_reply(c, 200, "", "Hello\n");
  }
}
int main(void) {
  struct mg_mgr mgr;
  mg_mgr_init(&mgr);
  mg_http_listen(&mgr, "http://127.0.0.1:8000", fn, NULL);
  for (;;) mg_mgr_poll(&mgr, 1000);
}
```
## Limitations and trade-offs
- One event loop drives all connections; handlers must stay non-blocking or offload work.
- Footprint features (built-in TCP/IP stack, TLS) cost flash/RAM per connection; size them for your target.
- Dual licensing is a procurement decision, not just a technical one.
## Security and trust
- Treat the library as network-facing code running in your process: pin versions, take early security fixes, and fuzz request handlers.
- Choose the license tier before shipping closed-source firmware; GPLv2 terms may not fit.
- License claims are evidenced by ev-001; product claims by ev-002 (official site).
## Version notes
- The exact latest stable version is not pinned here (null per policy); pin mongoose.c/mongoose.h and your license tier together.
- API details live in mongoose.h docstrings; re-check them for the pinned version before upgrading.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Dual-licensed GPLv2 and commercial; tier guidance | https://mongoose.ws/ | 2026-12-11 |
| `ev-002` | C/C++ embedded networking library, two files, HTTP/WS/TLS/MQTT/OTA | https://mongoose.ws/ | 2026-12-11 |

**Unknowns:** SPDX is null: Mongoose is dual-licensed GPLv2/commercial per ev-001, so no single SPDX identifier is claimed; confirm the tier for your use. Name collision: this C library is not the JavaScript Mongoose MongoDB ODM, and no record for that ODM is linked here. Latest stable Mongoose version is not pinned in this record; check cesanta/mongoose releases and the pinned mongoose.h API.
