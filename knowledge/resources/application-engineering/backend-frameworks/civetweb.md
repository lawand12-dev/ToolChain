---
schema_version: "2.0.0"
id: "tech:civetweb"
record_revision: 1
kind: "library"
name: "CivetWeb"
aliases: ["CivetWeb embedded web server"]
summary: "Embeddable C/C++ web server library for adding HTTP serving in-process to native applications, with optional CGI, SSL, and Lua support and no separate server daemon to operate."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["embedded", "open-source", "systems-programming", "cross-platform"]
maintainer: {name: "CivetWeb contributors", type: "community", url: "https://github.com/civetweb"}
external_ids: {github_repo: "civetweb/civetweb"}
links: {official_site: null, documentation: "https://github.com/civetweb/civetweb/blob/master/docs/README.md", repository: "https://github.com/civetweb/civetweb", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project per the repository; CivetWeb has an MIT license so it can be used in applications, including proprietary ones."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["C", "C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "Embeddable C/C++ web server library; optional CGI, SSL, and Lua support are build options."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.16"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2014-06-27"
fit:
  use_when:
    - {statement: "A native C/C++ application needs an embedded web server in-process to serve HTTP content, admin UIs, or APIs without running a separate daemon.", evidence_ids: ["ev-001", "ev-002"]}
    - {statement: "You want optional CGI, SSL, or Lua support compiled into the same embeddable library.", evidence_ids: ["ev-001", "ev-002"]}
  avoid_when:
    - {statement: "You need a standalone general-purpose web server operated independently of your application; use a server daemon instead.", evidence_ids: ["ev-002"]}
    - {statement: "Your stack is not C/C++ and embedding a native library would add a language/build boundary to maintain.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "In-process embedding removes a daemon, traded against the host application owning server lifecycle, threading, and patching.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:c", relation: "requires", status: "verified", conditions: "CivetWeb is a C/C++ library compiled into the host application.", evidence_ids: ["ev-001"]}
  - {target_id: "tech:cpp", relation: "works_with", status: "conditional", conditions: "The repository presents CivetWeb as a C (C/C++) embeddable web server.", evidence_ids: ["ev-001"]}
  - {target_id: "tech:nginx", relation: "alternative_to", status: "conditional", conditions: "nginx is a standalone server daemon; CivetWeb embeds HTTP serving inside a native application instead.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "filesystem_read"]
  trust_notes: "Requests are handled by code linked into your process: validate inputs, sandbox CGI/Lua handlers, enable SSL correctly, and keep CivetWeb patched."
evidence:
  - {id: "ev-001", claim: "CivetWeb GitHub repository states its mission is an easy-to-use C (C/C++) embeddable web server with optional CGI, SSL and Lua support, and that CivetWeb has an MIT license.", source_url: "https://github.com/civetweb/civetweb", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "CivetWeb repository documentation describes using CivetWeb as a library to add web server capability to applications, with optional CGI, SSL, and Lua support.", source_url: "https://github.com/civetweb/civetweb/blob/master/docs/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms civetweb/civetweb latest stable version 1.16 (accessed 2026-12-12).","source_url":"https://github.com/civetweb/civetweb/releases/tag/v1.16","source_tier":"tier2_registry_advisory","version_scope":"1.16","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:civetweb: versions.tracked_majors (source: https://github.com/civetweb/civetweb/releases).'
    source_url: https://github.com/civetweb/civetweb/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Latest stable CivetWeb version is not pinned in this record; check civetweb/civetweb releases before adopting a line."
  - "Which optional features (SSL, Lua, CGI) are enabled in a given build was not verified; confirm build flags for the pinned version."
spec:
  package_ecosystem: "c"
  package_name: "civetweb"
  install_command: "git clone https://github.com/civetweb/civetweb.git # no C package manager: compile civetweb.c into your application, or build per the README"
  module_formats: ["c_source_library"]
  runtime_requirements: "C/C++ toolchain and host application; optional SSL/Lua/CGI support per chosen build flags"
  tree_shakeable: null
  typescript_types: "none"
  zero_dependencies: null
---

# CivetWeb
## Overview
CivetWeb is an embeddable C/C++ web server library: developers link it into an application to add HTTP serving in-process, rather than operating a separate server daemon. Optional CGI, SSL, and Lua support are part of the same library, and the project is MIT-licensed.
## When to use
- A native C/C++ app needs embedded HTTP serving for content, admin UIs, or APIs in-process.
- You want optional CGI, SSL, or Lua support compiled into the embeddable library.
## When to avoid
- A standalone general-purpose web server operated independently of your app; use a daemon.
- Non-C/C++ stacks where embedding a native library adds a build boundary.
## Installation and setup
No C package manager is involved: clone the repository and compile civetweb.c into your application, or build the standalone executable using the build steps in the README for your platform:
```bash
git clone https://github.com/civetweb/civetweb.git
# library use: compile civetweb.c into your app; standalone: follow the README build steps
```
## Configuration and usage
Embedding shape; confirm the mg_start options signature for your pinned version in the docs:
```c
#include "civetweb.h"
#include <unistd.h>
int main(void) {
  const char *options[] = {"listening_ports", "8080", NULL};
  struct mg_context *ctx = mg_start(NULL, NULL, options);
  if (ctx == NULL) return 1;
  sleep(3600); /* serve; replace with your application lifecycle */
  mg_stop(ctx);
  return 0;
}
```
## Limitations and trade-offs
- Embedding puts request handling inside your process: crashes and backpressure become application problems.
- Optional SSL/Lua/CGI features depend on build flags and linked dependencies.
## Security and trust
- Validate every request and confine document roots; sandbox CGI/Lua handlers and never run them privileged.
- Enable SSL deliberately, keep CivetWeb patched, and review advisories for the pinned release.
- License claim is evidenced by ev-001; library-use claims by ev-002 (repository docs).
## Version notes
- The exact latest stable version is not pinned here (null per policy); pin CivetWeb plus SSL/Lua dependencies together.
- Re-check the embedding API for the pinned version before upgrading.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Embeddable C/C++ web server, optional CGI/SSL/Lua; MIT license | https://github.com/civetweb/civetweb | 2026-12-11 |
| `ev-002` | Use as a library to add web serving to applications | https://github.com/civetweb/civetweb/blob/master/docs/README.md | 2026-12-11 |

**Unknowns:** Latest stable CivetWeb version is not pinned in this record; check civetweb/civetweb releases before adopting a line. Which optional features (SSL, Lua, CGI) are enabled in a given build was not verified; confirm build flags for the pinned version.
