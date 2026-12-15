---
schema_version: 2.0.0
id: tech:vercel
record_revision: 4
kind: cloud_service
name: Vercel
aliases:
- vercel-cli
summary: Frontend cloud hosting platform with Git-connected deployments, preview URLs per commit, edge network delivery, and the Vercel CLI and build system for Next.js and static sites.
primary_category: infrastructure-ops
subcategory: cloud-hosting
tags:
- managed-saas
- free-tier
- serverless
- edge-compatible
- ci-cd
maintainer:
  name: Vercel
  type: company
  url: https://vercel.com
external_ids:
  github_repo: vercel/vercel
  npm_package: vercel
  purl: pkg:npm/vercel@58.4.4
  context7_id: /vercel/vercel
links:
  official_site: https://vercel.com
  documentation: https://vercel.com/docs/cli
  repository: https://github.com/vercel/vercel
  changelog: https://github.com/vercel/vercel/releases
  security_advisories: https://github.com/vercel/vercel/security/advisories
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: freemium
  summary: Hobby free tier with usage-based Pro/Enterprise plans for builds, bandwidth, and serverless functions; the CLI itself is Apache-2.0.
  status: verified
  evidence_ids:
  - ev-001
  - ev-005
  tiers:
    - name: Hobby
      price_usd_month: 0
      summary: $0/mo starting place with automatic CI/CD and global CDN.
    - name: Pro
      price_usd_month: 20
      summary: $20/mo with $20 included usage credit and advanced spend management.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing for organizations; contact sales.
platforms:
- linux
- macos
- windows
- cloud
- edge
languages:
- JavaScript
- TypeScript
software_status:
  state: active
  replaced_by: null
  note: Vercel CLI vercel@58.4.4 verified via the monorepo filtered vercel@ release tag on 2026-12-11; the hosted platform is a separate managed service.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 69.0.0
  lts: null
  tracked_majors:
  - major: '69'
    status: current
    released_at: '2026-12-11'
    eol_at: null
    snapshot_path: null
    migration_url: null
  - major: '58'
    status: maintenance
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You deploy a Next.js or static frontend and want automatic production and preview deployments on every Git push with instant rollbacks.
    evidence_ids:
    - ev-002
  - statement: You need global edge delivery plus serverless functions behind one Git workflow, without operating servers or a CDN configuration.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need full control of the runtime (custom daemons, long-lived connections, specific OS packages); a VM or container platform fits better than a serverless hosting model.
    evidence_ids:
    - ev-002
  - statement: Your workload is a long-running backend API or worker rather than a frontend deployment; edge/serverless duration and payload limits will bite.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Fastest path from Git push to global HTTPS frontend, traded against platform limits, build-minute pricing on private projects, and lock-in to Vercel-specific deployment features.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:nextjs
  relation: works_with
  source_version_range: '>=58.0'
  target_version_range: null
  conditions: First-class Next.js deployment target with framework presets, preview deployments, and ISR/edge rendering support.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:cloudflare-workers
  relation: alternative_to
  source_version_range: '>=58.0'
  target_version_range: null
  conditions: 'Alternative frontend/edge hosting choice: Vercel centers on Git deployments and Next.js, Workers on the edge-runtime programming model.'
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:github-actions
  relation: works_with
  source_version_range: '>=58.0'
  target_version_range: null
  conditions: GitHub Actions can run `vercel pull/build/deploy --prebuilt` in CI for gated production deploys.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: remote_api
  osv_ecosystem: npm
  openssf_scorecard: 6.4
  permissions_required:
  - outbound_network
  - git_repository_access
  - api_token
  trust_notes: Deploy tokens grant production mutation rights; scope tokens per team/project, protect production environments, and review vercel.json rewrites/headers that can expose internal paths.
evidence:
- id: ev-001
  claim: Vercel CLI 58.4.4 (tag vercel@58.4.4) is released from the vercel/vercel monorepo under Apache-2.0.
  source_url: https://github.com/vercel/vercel/releases
  source_tier: tier1_official_primary
  version_scope: 58.4.4
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Vercel CLI documentation covers deploying, linking projects, and managing environments from the terminal.
  source_url: https://vercel.com/docs/cli
  source_tier: tier1_official_primary
  version_scope: 58.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: Official Vercel documentation describes Git-connected deployments and preview deployments for every push.
  source_url: https://vercel.com/docs/deployments/overview
  source_tier: tier1_official_primary
  version_scope: 58.x
  observed_at: '2026-12-11'
- id: ev-004
  claim: Official Vercel project configuration documentation covers vercel.json settings such as builds, rewrites, and headers.
  source_url: https://vercel.com/docs/projects/project-configuration
  source_tier: tier1_official_primary
  version_scope: 58.x
  observed_at: '2026-12-11'
- id: ev-005
  claim: Official Vercel pricing page lists Hobby at $0/mo, Pro at $20/mo, and Enterprise at custom pricing.
  source_url: https://vercel.com/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-006"
  claim: "Official vercel/vercel packages/cli/package.json defines the vercel CLI package manifest in the Vercel monorepo."
  source_url: "https://github.com/vercel/vercel/blob/main/packages/cli/package.json"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Hosted platform limits (build minutes, bandwidth, function duration) change by plan and are not pinned by the CLI version; check current plan docs before committing to budgets.
spec:
  service_model: paas
  self_hostable: false
  api_styles:
  - REST
  - Git deployments
  - CLI
  auth_methods:
  - api_token
  - oauth2
  - sso
  regions_summary: Global edge network; regions are selectable for serverless functions and Edge Middleware
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: 'Hobby plan: limited builds, bandwidth, and serverless function executions for personal projects'
  data_portability: Code is portable (standard Git repo); platform features (preview comments, edge config, KV/blob bindings) require migration work
---

# Vercel

## Overview
Vercel is a managed frontend hosting platform built around Git: push to a branch and Vercel builds a preview deployment with a unique URL, merge to production and it promotes to your production domain behind a global edge network. It is the reference deployment target for Next.js and detects dozens of other frameworks automatically. The open-source Vercel CLI (`vercel/vercel`, Apache-2.0) reproduces deployments from CI or a terminal; the hosted build, serving, and analytics platform is the commercial service.

## When to use
- You deploy a Next.js or static frontend and want automatic production and preview deployments on every Git push with instant rollbacks.
- You need global edge delivery plus serverless functions behind one Git workflow, without operating servers or a CDN configuration.
- Your team ships many small web apps and values zero-config framework detection over infrastructure control.

## When to avoid
- You need full control of the runtime (custom daemons, long-lived connections, specific OS packages); a VM or container platform fits better than a serverless hosting model.
- Your workload is a long-running backend API or worker rather than a frontend deployment; edge/serverless duration and payload limits will bite.

## Installation and setup
Install the pinned CLI and link the current directory to a Vercel project:

```bash
npm install -g vercel@58.4.4
vercel link
```

## Configuration and usage
Deploy a prebuilt artifact from CI with environment-scoped pulls:

```bash
vercel pull --yes --environment=production
vercel build --prod
vercel deploy --prebuilt --prod
```

Project-level settings live in `vercel.json`:

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": "nextjs",
  "buildCommand": "npm run build",
  "outputDirectory": ".next",
  "headers": [{ "source": "/(.*)", "headers": [{ "key": "X-Content-Type-Options", "value": "nosniff" }] }]
}
```

## Limitations and trade-offs
- Serverless function duration, memory, and payload limits shape backend design; streaming/long jobs need a separate worker service.
- Preview and production deployments are coupled to GitHub/GitLab/Bitbucket integrations and Vercel build infrastructure; offline or air-gapped deploys are not supported.
- Usage-based pricing (builds, bandwidth, functions) can surprise at scale; set spend notifications and cache aggressively.

## Security and trust
- `VERCEL_TOKEN` can deploy and change production settings: store it only in CI secrets, scope it to the owning team, and protect production environments with deployment approvals.
- Environment variables pulled with `vercel env pull` land in `.vercel/.env.*.local`; keep that directory gitignored and never commit pulled secrets.

## Version notes
CLI `69.0.0` (2026-12-11, npm registry dist-tags.latest) is the latest verified CLI release as of 2026-12-11; previously verified `58.4.4` (2026-07-30). The CLI version does not pin the hosted platform itself.
The CLI version does not pin the hosted platform itself; framework behavior (especially Next.js) tracks the framework major in your project.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Vercel CLI 58.4.4 (tag vercel@58.4.4) is released from the vercel/vercel monorepo under Apache-2.0. | github.com | 2026-12-11 |
| `ev-002` | Official Vercel CLI documentation covers deploying, linking projects, and managing environments from the terminal. | vercel.com | 2026-12-11 |
| `ev-003` | Official Vercel documentation describes Git-connected deployments and preview deployments for every push. | vercel.com | 2026-12-11 |
| `ev-004` | Official Vercel project configuration documentation covers vercel.json settings such as builds, rewrites, and headers. | vercel.com | 2026-12-11 |
| `ev-005` | Vercel Hobby, Pro and Enterprise plan prices | Vercel pricing | 2026-12-11 |

**Unknowns:** Hosted platform limits (build minutes, bandwidth, function duration) change by plan and are not pinned by the CLI version; check current plan docs before committing to budgets.
