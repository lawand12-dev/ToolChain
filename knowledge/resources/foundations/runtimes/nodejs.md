---
schema_version: "2.0.0"
id: "tech:nodejs"
record_revision: 3
kind: "runtime_toolchain"
name: "Node.js"
aliases:
  - "Node"
summary: "Cross-platform JavaScript runtime built on Chrome's V8 engine and libuv, providing event-driven non-blocking I/O, built-in test runner, and predictable LTS release lines."
primary_category: "foundations"
subcategory: "runtimes"
tags:
  - "open-source"
  - "runtime"
  - "javascript"
  - "typescript"
  - "cli-first"
maintainer:
  name: "OpenJS Foundation"
  type: "foundation"
  url: "https://openjsf.org"
external_ids:
  github_repo: "nodejs/node"
  wikidata_qid: "Q756100"
  context7_id: "/nodejs/node"
links:
  official_site: "https://nodejs.org"
  documentation: "https://nodejs.org/docs/latest/api/"
  repository: "https://github.com/nodejs/node"
  changelog: "https://github.com/nodejs/node/releases"
  security_advisories: "https://nodejs.org/en/about/security"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source runtime stewarded by the OpenJS Foundation."
  status: "verified"
  evidence_ids:
    - "ev-001"
platforms:
  - "linux"
  - "macos"
  - "windows"
  - "cloud"
  - "cross-platform"
languages:
  - "JavaScript"
  - "TypeScript"
  - "C++"
software_status:
  state: "active"
  replaced_by: null
  note: "Even-numbered major versions enter 30-month LTS lines; odd-numbered majors are short-lived current releases."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "26.7.0"
  lts: "24.x (Active LTS) / 22.x (Maintenance LTS)"
  tracked_majors:
    - major: "25"
      status: "eol"
      released_at: "2025-10-15"
      eol_at: null
      snapshot_path: null
      migration_url: "https://nodejs.org/en/about/releases/"
fit:
  use_when:
    - statement: "You run production backend APIs, SSR web apps, or enterprise CI pipelines requiring formal multi-year LTS security schedules and full npm native addon compatibility."
      evidence_ids:
        - "ev-002"
    - statement: "You want built-in Web Standards APIs (fetch, WebStreams, WebCrypto), native TypeScript type stripping, and the broadest third-party library support."
      evidence_ids:
        - "ev-002"
  avoid_when:
    - statement: "You require ultra-fast cold starts inside isolated edge V8 workers or single-binary native distribution without a runtime container."
      evidence_ids:
        - "ev-002"
    - statement: "Your workload is heavily CPU-bound numeric processing where V8 single-threaded event loop overhead creates bottlenecks."
      evidence_ids:
        - "ev-002"
  tradeoffs:
    - statement: "Maximizes ecosystem compatibility and LTS governance, while startup latency and out-of-the-box bundling lag specialized all-in-one runtimes such as Bun."
      evidence_ids:
        - "ev-002"
    - statement: "Historical CommonJS and ESM dual-module interoperability still surfaces subtle configuration edge cases across older npm packages."
      evidence_ids:
        - "ev-002"
relationships:
  - target_id: "tech:bun"
    relation: "alternative_to"
    source_version_range: ">=20.0"
    target_version_range: ">=1.0"
    conditions: "Node.js offers formal LTS schedules and reference N-API compatibility; Bun prioritizes startup speed and built-in bundling."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: ">=22.6"
    target_version_range: ">=5.5"
    conditions: "Modern Node.js supports erasable TypeScript syntax directly while relying on tsc for full static type checking."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:pnpm"
    relation: "works_with"
    source_version_range: ">=20.0"
    target_version_range: ">=9.0"
    conditions: "pnpm manages Node.js project dependencies and workspaces with strict node_modules isolation."
    status: "verified"
    evidence_ids:
      - "ev-003"
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: 5.9
  permissions_required:
    - "local_runtime_execution"
    - "network_socket"
  trust_notes: "Run on an active LTS line, apply monthly security releases promptly, and restrict filesystem/child-process capabilities using the Node.js Permission Model (--permission) where appropriate."
ecosystem_health:
  maintainer_bus_factor: "foundation_or_org"
  governance_model: "foundation"
  release_cadence: "monthly"
capabilities:
  - slug: "node-sqlite"
    name: "Built-in node:sqlite module (unflagged in 22.13+)"
    docs_url: "https://nodejs.org/docs/latest/api/sqlite.html"
    launched_at: "2024-07"
    can_replace:
      - "tech:better-sqlite3"
    summary: "Run synchronous SQLite queries natively in Node.js without compiling native C++ addons."
    evidence_id: "ev-002"
  - slug: "node-test"
    name: "Built-in node:test runner"
    docs_url: "https://nodejs.org/docs/latest/api/test.html"
    can_replace:
      - "tech:jest"
    summary: "Zero-dependency unit test runner built into the Node.js runtime."
    evidence_id: "ev-002"
  - slug: "typescript-stripping"
    name: "Native erasable TypeScript execution"
    docs_url: "https://nodejs.org/docs/latest/api/typescript.html"
    launched_at: "2024-07"
    summary: "Execute erasable TypeScript syntax directly without a separate transpiler step."
    evidence_id: "ev-002"
evidence:
  - id: "ev-001"
    claim: "Node.js is released under the MIT License in the official nodejs/node repository."
    source_url: "https://github.com/nodejs/node/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official Node.js API docs confirm V8/libuv architecture, ESM/CJS support, built-in fetch and test runner, permission model, and TypeScript stripping."
    source_url: "https://nodejs.org/docs/latest/api/"
    source_tier: "tier1_official_primary"
    version_scope: ">=22"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Node.js Corepack and packageManager field standards support pnpm workspace workflows."
    source_url: "https://nodejs.org/docs/latest/api/packages.html"
    source_tier: "tier1_official_primary"
    version_scope: ">=20"
    observed_at: "2026-12-01"
  - id: "ev-004"
    claim: "Official Node.js releases page documents release lines, LTS schedule, and end-of-life dates."
    source_url: "https://nodejs.org/en/about/releases"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-11"
unknowns:
  - "Exact EOL date for the 26.x release line depends on the Node.js Release Working Group LTS promotion schedule."
spec:
  role: "runtime"
  target_languages:
    - "JavaScript"
    - "TypeScript"
  install_methods:
    - "official_installer"
    - "fnm"
    - "nvm"
    - "mise"
    - "docker"
  lockfile_formats:
    - "package-lock.json"
  supported_specs:
    - "ECMAScript Modules (ESM)"
    - "CommonJS"
    - "Web Fetch API"
    - "Web Streams API"
    - "Web Crypto API"
    - "Node-API (N-API)"
  native_targets:
    - "linux-x64"
    - "linux-arm64"
    - "darwin-arm64"
    - "darwin-x64"
    - "win-x64"
---

# Node.js

## Overview
Node.js is a server-side and CLI JavaScript runtime built on Chrome's V8 engine and the `libuv` asynchronous I/O library. It serves as the reference runtime for the npm ecosystem, offering a predictable even-numbered Long-Term Support (LTS) schedule, stable native addon bindings (Node-API), and built-in Web Standards APIs.

## When to use
- Production backend APIs, BFF layers, and SSR frameworks (Next.js, Astro) that require predictable LTS security maintenance and broad cloud platform support.
- Build pipelines, MCP servers, and CLI tools depending on mature npm packages or compiled Node-API (`N-API`) native extensions.
- Enterprise environments with strict runtime compliance and CVE patching windows.

## When to avoid
- Edge-isolate deployments requiring sub-millisecond cold starts without a full OS container.
- Heavy CPU-bound scientific or video-transcoding services unless offloaded to worker threads or native services.

## Installation and setup
Manage Node.js versions per repository using `fnm`, `nvm`, or `mise`, or pin an official slim container image:

```bash
# Pin version in .nvmrc or .node-version
echo "24" > .node-version
fnm install
node --version
```

Docker production base image example:

```dockerfile
FROM node:24-slim
WORKDIR /app
ENV NODE_ENV=production
```

## Configuration and usage
Configure ESM and engine constraints in `package.json`:

```json
{
  "name": "order-api",
  "type": "module",
  "engines": {
    "node": ">=22.12.0"
  },
  "scripts": {
    "start": "node src/server.ts",
    "test": "node --test"
  }
}
```

Example HTTP server with built-in Node.js modules and explicit timeouts:

```javascript
import { createServer } from "node:http";

const server = createServer((req, res) => {
  if (req.url === "/health" && req.method === "GET") {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ status: "ok" }));
    return;
  }
  res.writeHead(404);
  res.end();
});

server.requestTimeout = 10_000;
server.headersTimeout = 5_000;
server.listen(3000);
```

## Limitations and trade-offs
- **Single-threaded event loop:** Long synchronous computations block concurrent request handling unless delegated to `node:worker_threads` or external queues.
- **No built-in bundler:** Frontend asset bundling and advanced TypeScript transformations rely on external tools such as Vite or esbuild.
- **Memory footprint:** Idle V8 heap overhead is larger than compiled Go or Rust binaries in dense microservice fleets.

## Security and trust
- Deploy even-numbered LTS release lines in production and subscribe to security announcements at `https://nodejs.org/en/about/security`.
- Audit npm lifecycle scripts (`--ignore-scripts` where possible) and lock dependency trees.
- Use `--permission` flags when running untrusted scripts to restrict filesystem reads, writes, and child process spawning.

## Version notes
- Latest verified stable release is `26.7.0` (observed 2026-12-01).
- Even-numbered releases become Active LTS after six months and remain supported for 30 months total; pin production workloads to Active or Maintenance LTS lines.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license | nodejs/node LICENSE | 2026-12-01 |
| `ev-002` | V8/libuv APIs, permission model, TS stripping | Official Node.js API docs | 2026-12-01 |
| `ev-003` | Package manager standards & workspace interop | Node.js Packages docs | 2026-12-01 |
| `ev-004` | Release lines and LTS schedule | Node.js releases page | 2026-12-11 |

**Unknowns:** Exact EOL date for the 26.x release line depends on the Node.js Release Working Group LTS promotion schedule.
