---
schema_version: "2.0.0"
id: "tech:turbopack"
record_revision: 2
kind: "runtime_toolchain"
name: Turbopack
aliases: []
summary: Rust-based incremental bundler integrated with Next.js, optimised for development-server compile speed in large applications.
primary_category: "foundations"
subcategory: "build-systems"
tags: [open-source, bundler, javascript, typescript, rust, performance, cli-first]
maintainer: {name: Vercel, type: company, url: 'https://vercel.com'}
links:
  official_site: https://turbopack.com
  documentation: https://nextjs.org/docs/app/api-reference/turbopack
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: MIT, status: verified, evidence_ids: [ev-001]}
pricing: {model: open_source_free, summary: MIT-licensed as part of the Next.js monorepo., status: verified, evidence_ids: [ev-001]}
platforms: [linux, macos, windows, cross-platform]
languages: [JavaScript, TypeScript, Rust]
software_status:
  state: "active"
  replaced_by: null
  note: Developed inside the vercel/next.js monorepo; enabled per-project in Next.js.
verification: {status: partially_verified, last_verified_at: '2026-12-16', review_interval_days: 180}
versions: {scheme: semver, latest_stable: null, lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: You build a Next.js application and want its bundler optimised for incremental dev-server compile speed.
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: You need a standalone bundler for non-Next.js apps or a fully stable, frozen configuration surface.
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: Rust incremental speed inside Next.js versus pre-stable churn and Next.js coupling.
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: 'tech:nextjs', relation: works_with, source_version_range: null, target_version_range: null, conditions: 'Turbopack is the bundler integrated into Next.js, enabled via next dev flags/configuration.', status: verified, evidence_ids: [ev-002]}
  - {target_id: 'tech:webpack', relation: alternative_to, source_version_range: null, target_version_range: null, conditions: Turbopack is Vercel's Rust-based successor path to webpack inside Next.js development builds., status: verified, evidence_ids: [ev-002]}
security: {execution_model: local_code, osv_ecosystem: npm, openssf_scorecard: null, permissions_required: [filesystem_read_write, network_outbound], trust_notes: Turbopack runs as part of your local Next.js dev server; keep next and its loaders pinned and audited.}
evidence:
  - {id: ev-001, claim: 'Turbopack is developed in the vercel/next.js monorepo, whose LICENSE states the project is distributed under the MIT License.', source_url: 'https://github.com/vercel/next.js/blob/main/LICENSE', source_tier: tier1_official_primary, version_scope: all, observed_at: '2026-12-11'}
  - {id: ev-002, claim: 'Next.js documentation describes Turbopack as an incremental bundler written in Rust, optimised for Next.js development and production builds.', source_url: 'https://nextjs.org/docs/app/api-reference/turbopack', source_tier: tier1_official_primary, version_scope: current, observed_at: '2026-12-11'}
  - {id: ev-003, claim: 'The Turbopack crate README in vercel/next.js (canary branch) is headed "Turbopack" and carries a "MADE BY Vercel" badge.', source_url: 'https://github.com/vercel/next.js/blob/canary/turbopack/crates/turbopack/README.md', source_tier: tier1_official_primary, version_scope: current, observed_at: '2026-12-16'}
  - {id: ev-004, claim: 'The turbopack crate directory listing in vercel/next.js shows Cargo.toml, README.md, an examples directory, and a src directory.', source_url: 'https://github.com/vercel/next.js/tree/canary/turbopack/crates/turbopack', source_tier: tier1_official_primary, version_scope: current, observed_at: '2026-12-16'}
unknowns:
  - Turbopack is developed inside the Next.js monorepo, so its repository link is null; the exact latest stable minor was not recorded.
spec:
  role: bundler
  target_languages: [JavaScript, TypeScript]
  install_methods: [nextjs]
  supported_specs: [Next.js integration, ES modules, Incremental builds]
  native_targets: [linux-x64, darwin-arm64, windows-x64]
---

# Turbopack

## Overview
Turbopack is Vercel's Rust-based bundler, developed inside the Next.js monorepo and optimised for incremental correctness and speed. It integrates with Next.js development servers (and production builds) rather than being primarily a standalone CLI. Its architecture targets very large apps where webpack dev builds become the bottleneck.

## When to use
- You build a Next.js application and want its bundler optimised for incremental dev-server compile speed.
- Next.js applications of meaningful size where dev-server compile latency dominates the inner loop.

## When to avoid
- You need a standalone bundler for non-Next.js apps or a fully stable, frozen configuration surface.
- Non-Next.js projects or teams needing a frozen, standalone bundler API with maximum stability.

## Installation and setup
Create/use a Next.js app and run its dev server with Turbopack enabled:
```bash
npx create-next-app@latest my-app
cd my-app
npx next dev --turbopack
```

## Configuration and usage
Enable Turbopack in the dev script:
```json
{
  "scripts": {
    "dev": "next dev --turbopack",
    "build": "next build --turbopack"
  }
}
```

## Limitations and trade-offs
- Tied to Next.js versions; upgrades move the bundler whether you plan it or not.
- Configuration surfaces and loader parity can shift between Next.js releases.
- Rust incremental speed inside Next.js versus pre-stable churn and Next.js coupling.

## Security and trust
- Turbopack executes as part of `next dev` locally; audit npm dependencies and loaders as usual.
- Keep Next.js and plugins pinned in the lockfile; run `npm audit` in CI.

## Version notes
- Turbopack versions track Next.js releases; no standalone latest_stable is recorded.
- Read Next.js release notes for bundler changes between minors.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Turbopack is developed in the vercel/next.js monorepo, whose LICENSE states the project is distributed under the MIT License. | github.com/vercel/next.js/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Next.js documentation describes Turbopack as an incremental bundler written in Rust, optimised for Next.js development and production builds. | nextjs.org/docs/app/api-reference/turbopack | 2026-12-11 |

**Unknowns:** Turbopack is developed inside the Next.js monorepo, so its repository link is null; the exact latest stable minor was not recorded.
