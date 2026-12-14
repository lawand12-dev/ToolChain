---
schema_version: "2.0.0"
id: "tech:mediasoup"
record_revision: 1
kind: "library"
name: "mediasoup"
aliases: []
summary: "Open-source Node.js SFU library for WebRTC media routing giving applications control over producers, consumers, transports, and simulcast or SVC layers."
primary_category: "application-engineering"
subcategory: "realtime-communication"
tags: ["open-source", "nodejs", "javascript", "typescript", "api-first"]
maintainer: {name: "mediasoup contributors", type: "community", url: "https://mediasoup.org"}
external_ids: {npm_package: "mediasoup", purl: "pkg:npm/mediasoup", github_repo: "versatica/mediasoup"}
links: {official_site: "https://mediasoup.org", documentation: "https://mediasoup.org/documentation/v3/", repository: "https://github.com/versatica/mediasoup", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "ISC"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "ISC-licensed open-source project; you operate the media servers."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["JavaScript", "TypeScript", "C++"]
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
  latest_stable: "3.34.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2017-02-20'
    - major: '1'
      status: eol
      released_at: '2017-04-21'
      snapshot_path: "knowledge/versions/tech-mediasoup/1.md"
      migration_url: "https://registry.npmjs.org/mediasoup"
    - major: '2'
      status: unknown
      released_at: '2017-11-06'
    - major: '3'
      status: current
      released_at: '2019-05-06'
fit:
  use_when:
    - {statement: "You build custom WebRTC multi-party apps on Node.js and want low-level SFU control over RTP parameters.", evidence_ids: ["ev-002"]}
    - {statement: "You need simulcast/SVC consumer layers and per-transport routing in your own server.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want a batteries-included hosted media platform or a standalone server binary (LiveKit/Janus territory).", evidence_ids: ["ev-002"]}
    - {statement: "Your team does not want to implement signalling, clients, and media policy themselves.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "mediasoup exposes deep WebRTC routing control, at the cost of building signalling and client logic around the library.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:nodejs", relation: "requires", status: "verified", conditions: "mediasoup is a Node.js library whose worker process handles WebRTC media routing.", evidence_ids: ["ev-002"]}
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:node-fetch
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:supports-color
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "mediasoup workers handle untrusted RTP from clients: validate signalling, use scoped worker/router resources, and patch the npm package promptly."
evidence:
  - {id: "ev-001", claim: "mediasoup is distributed under the ISC License in the versatica/mediasoup repository on GitHub.", source_url: "https://github.com/versatica/mediasoup/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official mediasoup v3 documentation describes Workers, Routers, Transports, Producers, and Consumers for Node.js WebRTC applications.", source_url: "https://mediasoup.org/documentation/v3/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim": "Official versatica/mediasoup GitHub releases page lists 3.34.1 as its first 3.x block (overall Latest badge is on rust-0.36.0, not asserted).","source_url": "https://github.com/versatica/mediasoup/releases","source_tier":"tier1_official_primary","version_scope":"3.34.1","observed_at": "2026-12-13"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:mediasoup: versions.tracked_majors (source: https://registry.npmjs.org/mediasoup).'
    source_url: https://registry.npmjs.org/mediasoup
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: "Official versatica/mediasoup package.json at tag 3.34.1 declares \"debug\": \"^4.4.3\" in dependencies."
    source_url: https://github.com/versatica/mediasoup/blob/3.34.1/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: "Official versatica/mediasoup package.json at tag 3.34.1 declares \"node-fetch\": \"^3.3.2\" in dependencies."
    source_url: https://github.com/versatica/mediasoup/blob/3.34.1/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: "Official versatica/mediasoup package.json at tag 3.34.1 declares \"supports-color\": \"^11.0.0\" in dependencies."
    source_url: https://github.com/versatica/mediasoup/blob/3.34.1/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/mediasoup). npm time: major 0 last published 2017-04-05; major 3 first published 2019-05-06; zero publishes since || npm time: major 1 last publi…'
    source_url: https://registry.npmjs.org/mediasoup
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official mediasoup releases."
  - "Client-side protoo/device library versions per deployment were not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "mediasoup"
  install_command: "npm install mediasoup"
  module_formats: ["cjs"]
---

# mediasoup

## Overview
mediasoup is a Node.js SFU library (with a C++ worker for media). Applications create Workers and Routers, establish WebRTC transports for peers, and control producers/consumers with codec, simulcast, and SVC parameters, while signalling and client logic stay in application code.

## When to use
- Custom group-call, webinar, or broadcast WebRTC backends on Node.js.
- Apps needing fine-grained control over RTP forwarding and layers.

## When to avoid
- Teams wanting a hosted SFU or turnkey server without custom signalling.
- Simple 1:1 calls where browser peer connections suffice.

## Installation and setup
Install mediasoup from npm (native worker builds happen at install time):

```bash
npm install mediasoup
```

## Configuration and usage
Create a worker and router with media codecs:

```typescript
import { Worker } from "mediasoup";

const worker = await Worker.create();
const router = worker.createRouter({
  mediaCodecs: [
    { kind: "audio", mimeType: "audio/opus", clockRate: 48000, channels: 2 },
    { kind: "video", mimeType: "video/VP8", clockRate: 90000 },
  ],
});
console.log("Router RTP capabilities ready:", router.rtpCapabilities.codecs?.length);
```

## Limitations and trade-offs
- mediasoup is a library, not a server product: signalling, auth, and clients are your code.
- Worker processes and UDP ports need production supervision and scaling design.
- Low-level RTP options demand WebRTC expertise to operate safely.

## Security and trust
- mediasoup workers handle untrusted RTP from clients: validate signalling, use scoped worker/router resources, and patch the npm package promptly.
- Authenticate and authorize every transport/Producer before accepting media.
- Isolate worker resources per tenant where needed and keep mediasoup patched via npm.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- mediasoup v3 is the documented line; pin a version because worker/protocol changes can require matching client code updates.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | mediasoup is distributed under the ISC License in the versatica/mediasoup repository on GitHub. | https://github.com/versatica/mediasoup/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official mediasoup v3 documentation describes Workers, Routers, Transports, Producers, and Consumers for Node.js WebRTC applications. | https://mediasoup.org/documentation/v3/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official mediasoup releases. Client-side protoo/device library versions per deployment were not pinned in this revision.
